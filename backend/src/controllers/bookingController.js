const { Booking, Show, Seat, Movie, Theatre, User } = require('../models');
const { Op } = require('sequelize');
const { sendBookingConfirmation } = require('../services/emailService');

const isUuid = (val) => typeof val === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);

// Master catalog of exclusive CineVerse offers tailored for different users
const OFFERS_CATALOG = [
  {
    code: 'FIRST50',
    title: 'First Booking Special',
    badge: 'NEW CINEPHILE',
    discountType: 'percent',
    discountPercent: 50,
    maxDiscount: 250,
    firstBookingOnly: true,
    description: 'Flat 50% OFF (up to ₹250) on your very first movie ticket booking with CineVerse!',
    terms: 'Valid only on your 1st ticket booking per account. Cannot be reused.',
  },
  {
    code: 'CINE20',
    title: 'CineVerse Premiere Discount',
    badge: 'ALL CINEPHILES',
    discountType: 'percent',
    discountPercent: 20,
    maxDiscount: null,
    firstBookingOnly: false,
    description: 'Instant 20% OFF on movie tickets for all cinephiles with no minimum ticket limit!',
    terms: 'Valid on all movies and showtimes.',
  },
  {
    code: 'WEEKEND25',
    title: 'Weekend Blockbuster Bonanza',
    badge: 'WEEKEND SPECIAL',
    discountType: 'percent',
    discountPercent: 25,
    maxDiscount: 300,
    minSeats: 2,
    firstBookingOnly: false,
    description: '25% OFF on weekend showtimes (Fri-Sun) or when booking 2 or more tickets!',
    terms: 'Minimum 2 seats or weekend showtime required.',
  },
  {
    code: 'STUDENT30',
    title: 'Student & Youth Cinephile Pass',
    badge: 'STUDENT SPECIAL',
    discountType: 'percent',
    discountPercent: 30,
    maxDiscount: 200,
    firstBookingOnly: false,
    description: 'Special 30% OFF discount for college students, youth & movie clubs!',
    terms: 'Valid for student cinephiles on any cinema showtime.',
  },
  {
    code: 'GROUP100',
    title: 'Squad & Family Pass',
    badge: '2+ SEATS',
    discountType: 'flat',
    discountAmount: 100,
    minSeats: 2,
    firstBookingOnly: false,
    description: 'Flat ₹100 instant cash discount when booking with friends or family (2+ seats)!',
    terms: 'Requires a minimum of 2 seats selected.',
  },
  {
    code: 'VIP50',
    title: 'Royal Recliner & VIP Luxury Pass',
    badge: 'VIP / RECLINERS',
    discountType: 'flat',
    discountAmount: 150,
    requiresVip: true,
    firstBookingOnly: false,
    description: 'Flat ₹150 OFF when upgrading to VIP Prime or Royal Recliner luxury seats!',
    terms: 'Valid when booking seats in VIP (F, G, H) or Recliner (I, J) tiers.',
  },
  {
    code: 'SNACKCOMBO',
    title: 'Popcorn & Movie Combo Saver',
    badge: 'SNACKS ADDED',
    discountType: 'percent_total',
    discountPercent: 15,
    requiresSnacks: true,
    firstBookingOnly: false,
    description: '15% OFF total bill (tickets + concessions) when adding cinema snacks!',
    terms: 'Requires at least 1 snack or drink in your order.',
  },
  {
    code: 'CINE10',
    title: 'Standard CineVerse 10% Pass',
    badge: 'SPECIAL',
    discountType: 'percent',
    discountPercent: 10,
    maxDiscount: null,
    firstBookingOnly: false,
    description: '10% OFF on movie tickets.',
    terms: 'Valid on all tickets.',
  },
];

exports.OFFERS_CATALOG = OFFERS_CATALOG;

exports.createBooking = async (req, res, next) => {
  try {
    let {
      show_id,
      seat_ids,
      seats = [],
      beverages = [],
      discount_code,
      movie_id,
      theatre_id,
      total_amount,
      booking_code,
    } = req.body;

    // 1. Resolve Show
    let show = null;
    if (show_id && isUuid(show_id)) {
      show = await Show.findByPk(show_id, {
        include: [{ model: Movie, as: 'movie' }, { model: Theatre, as: 'theatre' }],
      });
    }

    // Resolve Movie
    let movie = null;
    if (movie_id && isUuid(movie_id)) {
      movie = await Movie.findByPk(movie_id);
    } else if (req.body.movie_title || movie_id) {
      const searchTitle = req.body.movie_title || movie_id;
      movie = await Movie.findOne({
        where: {
          title: { [Op.iLike]: `%${searchTitle}%` },
        },
      });
    }

    if (!movie) {
      movie = await Movie.findOne();
      if (!movie) {
        movie = await Movie.create({
          title: req.body.movie_title || 'Drishyam The Conclusion',
          description: 'A CineVerse Premiere Presentation.',
          poster_url: req.body.movie_poster || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80',
          duration_min: 150,
          genre: ['Drama', 'Thriller'],
          language: ['Hindi'],
          status: 'now_showing',
          release_date: new Date().toISOString().split('T')[0],
        });
      }
    }

    if (!show && movie) {
      // Find active show for this movie using its valid UUID
      show = await Show.findOne({
        where: { movie_id: movie.id, is_active: true },
        include: [{ model: Movie, as: 'movie' }, { model: Theatre, as: 'theatre' }],
        order: [['show_date', 'ASC'], ['show_time', 'ASC']],
      });

      // If no show found, find or create one
      if (!show) {
        let theatre = (theatre_id && isUuid(theatre_id)) ? await Theatre.findByPk(theatre_id) : await Theatre.findOne();
        if (!theatre) {
          theatre = await Theatre.create({
            name: req.body.theatre_name || 'CineVerse IMAX Palladium',
            city: 'Mumbai',
            address: 'High Street Phoenix, Lower Parel',
            total_screens: 4,
          });
        }
        let sanitizedShowDate = new Date().toISOString().split('T')[0];
        if (req.body.show_date && /^\d{4}-\d{2}-\d{2}$/.test(req.body.show_date)) {
          sanitizedShowDate = req.body.show_date;
        } else if (movie.release_date && /^\d{4}-\d{2}-\d{2}$/.test(String(movie.release_date))) {
          sanitizedShowDate = String(movie.release_date);
        }

        show = await Show.create({
          movie_id: movie.id,
          theatre_id: theatre.id,
          show_date: sanitizedShowDate,
          show_time: req.body.show_time && /^\d{2}:\d{2}/.test(req.body.show_time) ? req.body.show_time : '18:00:00',
          base_price: 250.0,
          format: 'IMAX',
          language: (movie.language && movie.language[0]) || 'Hindi',
          available_seats: 100,
          screen_number: 1,
          is_active: true,
        });
        show = await Show.findByPk(show.id, {
          include: [{ model: Movie, as: 'movie' }, { model: Theatre, as: 'theatre' }],
        });
      }
    }

    if (!show) {
      show = await Show.findOne({
        include: [{ model: Movie, as: 'movie' }, { model: Theatre, as: 'theatre' }],
      });
    }

    if (!show) {
      return res.status(404).json({ success: false, message: 'No active show available for booking' });
    }

    show_id = show.id;

    // 2. Resolve Seats
    let resolvedSeats = [];
    if (Array.isArray(seats) && seats.length > 0) {
      resolvedSeats = seats.map((s) => {
        if (typeof s === 'object') return s;
        return {
          id: s,
          row: s[0] || 'A',
          number: parseInt(s.slice(1), 10) || 1,
          tier: 'STANDARD',
          price: parseFloat(show.base_price) || 250,
        };
      });
    } else if (Array.isArray(seat_ids) && seat_ids.length > 0) {
      const dbSeatUuids = seat_ids.filter((id) => isUuid(id));
      const dbSeats = dbSeatUuids.length > 0
        ? await Seat.findAll({ where: { id: { [Op.in]: dbSeatUuids }, show_id } })
        : [];
      if (dbSeats.length > 0) {
        resolvedSeats = dbSeats.map((s) => ({
          id: s.id,
          row: s.row_label,
          number: s.seat_number,
          type: s.seat_type,
          price: parseFloat(show.base_price) * parseFloat(s.price_multiplier),
        }));
      } else {
        resolvedSeats = seat_ids.map((id) => ({
          id,
          row: String(id)[0] || 'A',
          number: 1,
          price: parseFloat(show.base_price) || 250,
        }));
      }
    }

    if (!resolvedSeats || resolvedSeats.length === 0) {
      return res.status(400).json({ success: false, message: 'Please select at least one seat to proceed with booking.' });
    }

    // 3. Resolve User first to check previous booking history for offers (e.g. FIRST50)
    let userId = req.user?.id;
    if (!userId) {
      const guestEmail = req.body.customer_email || 'guest@cineverse.com';
      const [guestUser] = await User.findOrCreate({
        where: { email: guestEmail },
        defaults: {
          name: req.body.customer_name || 'Guest Cinephile',
          email: guestEmail,
          password: 'GuestPassword123!',
          phone: req.body.phone || '9876543210',
          city: 'Mumbai',
          role: 'user',
        },
      });
      userId = guestUser.id;
    }

    // Check count of user's genuine past bookings to enforce first-time user rules
    let userBookingCount = 0;
    try {
      userBookingCount = await Booking.count({
        where: {
          user_id: userId,
          status: { [Op.ne]: 'cancelled' },
        },
      });
    } catch (countErr) {
      console.warn('Booking count check notice:', countErr.message);
    }

    // 4. Pricing & Offers Calculation
    let ticket_price = resolvedSeats.reduce((sum, s) => sum + (parseFloat(s.price) || 250), 0);
    let beverage_price = beverages.reduce((sum, b) => sum + (parseFloat(b.price) || 0) * (b.quantity || b.qty || 1), 0);
    let convenience_fee = ticket_price > 0 ? 30 : 0;
    let discount_amount = parseFloat(req.body.discount) || 0;

    if (discount_code) {
      const cleanCode = String(discount_code).trim().toUpperCase();

      if (cleanCode === 'FIRST50') {
        // Strict requirement: FIRST50 is only for the first booking
        if (userBookingCount > 0) {
          return res.status(400).json({
            success: false,
            message: 'Coupon FIRST50 is exclusively valid on your first booking with CineVerse. You already have previous bookings! Please choose from our other exciting offers like CINE20, WEEKEND25, or GROUP100.',
          });
        }
        // Check if FIRST50 was ever recorded in any previous booking for this user
        const alreadyUsedFirst50 = await Booking.findOne({
          where: { user_id: userId, discount_code: 'FIRST50' },
        });
        if (alreadyUsedFirst50) {
          return res.status(400).json({
            success: false,
            message: 'Coupon FIRST50 has already been redeemed on your first booking.',
          });
        }
        // 50% discount on tickets up to max ₹250
        discount_amount = Math.min(250, parseFloat((ticket_price * 0.50).toFixed(2)));
      } else if (cleanCode === 'CINE20') {
        discount_amount = parseFloat((ticket_price * 0.20).toFixed(2));
      } else if (cleanCode === 'WEEKEND25') {
        const isWeekend = ['Fri', 'Sat', 'Sun', 'Friday', 'Saturday', 'Sunday'].some((day) =>
          (req.body.show_date || '').includes(day)
        );
        if (resolvedSeats.length < 2 && !isWeekend) {
          return res.status(400).json({
            success: false,
            message: 'Coupon WEEKEND25 requires at least 2 seats or a weekend showtime (Fri-Sun).',
          });
        }
        discount_amount = Math.min(300, parseFloat((ticket_price * 0.25).toFixed(2)));
      } else if (cleanCode === 'STUDENT30') {
        discount_amount = Math.min(200, parseFloat((ticket_price * 0.30).toFixed(2)));
      } else if (cleanCode === 'GROUP100') {
        if (resolvedSeats.length < 2) {
          return res.status(400).json({
            success: false,
            message: 'Coupon GROUP100 requires booking at least 2 seats.',
          });
        }
        discount_amount = 100;
      } else if (cleanCode === 'VIP50') {
        const hasVip = resolvedSeats.some((s) => {
          const row = String(s.row || s.id || '').toUpperCase()[0];
          return ['F', 'G', 'H', 'I', 'J'].includes(row) || (s.tier && s.tier !== 'STANDARD');
        });
        if (!hasVip) {
          return res.status(400).json({
            success: false,
            message: 'Coupon VIP50 requires selecting VIP Prime or Royal Recliner seats (Rows F-J).',
          });
        }
        discount_amount = 150;
      } else if (cleanCode === 'SNACKCOMBO') {
        if (!beverages || beverages.length === 0) {
          return res.status(400).json({
            success: false,
            message: 'Coupon SNACKCOMBO requires adding cinema snacks or drinks to your booking.',
          });
        }
        discount_amount = parseFloat(((ticket_price + beverage_price) * 0.15).toFixed(2));
      } else if (cleanCode === 'CINE10') {
        discount_amount = parseFloat((ticket_price * 0.10).toFixed(2));
      }
    }

    discount_amount = Math.min(ticket_price + beverage_price, discount_amount);
    let calculated_total = parseFloat((ticket_price + beverage_price + convenience_fee - discount_amount).toFixed(2));
    let final_total = total_amount ? parseFloat(total_amount) : Math.max(0, calculated_total);


    // Idempotency: If booking_code is passed and already exists, return existing booking without duplicating
    if (booking_code) {
      const existing = await Booking.findOne({ where: { booking_code } });
      if (existing) {
        return res.status(200).json({
          success: true,
          message: 'Booking already confirmed',
          booking: {
            ...existing.toJSON(),
            movie_title: req.body.movie_title || show?.movie?.title,
            movie_poster: req.body.movie_poster || show?.movie?.poster_url,
            theatre_name: req.body.theatre_name || show?.theatre?.name,
            show_time: req.body.show_time || show?.show_time,
            show_date: req.body.show_date || show?.show_date,
          },
        });
      }
    }

    // Prevent duplicate accidental double-click: check if user booked same show in the last 60 seconds
    const recentDuplicate = await Booking.findOne({
      where: {
        user_id: userId,
        show_id,
        status: { [Op.ne]: 'cancelled' },
        createdAt: { [Op.gte]: new Date(Date.now() - 60 * 1000) },
      },
    });

    if (recentDuplicate) {
      const seatLabels = resolvedSeats.map((s) => s.id || `${s.row}${s.number}`).sort().join(',');
      const existingSeatLabels = (recentDuplicate.seats || [])
        .map((s) => (typeof s === 'string' ? s : s.id || `${s.row}${s.number}`))
        .sort()
        .join(',');
      if (seatLabels && seatLabels === existingSeatLabels) {
        return res.status(200).json({
          success: true,
          message: 'Booking already confirmed',
          booking: {
            ...recentDuplicate.toJSON(),
            movie_title: req.body.movie_title || show?.movie?.title,
            movie_poster: req.body.movie_poster || show?.movie?.poster_url,
            theatre_name: req.body.theatre_name || show?.theatre?.name,
            show_time: req.body.show_time || show?.show_time,
            show_date: req.body.show_date || show?.show_date,
          },
        });
      }
    }

    // 5. Create Booking
    const booking = await Booking.create({
      user_id: userId,
      show_id,
      booking_code: booking_code || ('CV-' + Math.floor(100000 + Math.random() * 900000)),
      seats: resolvedSeats,
      beverages,
      ticket_price,
      beverage_price,
      convenience_fee,
      discount_code: discount_code || req.body.promo_code || null,
      discount_amount,
      total_amount: final_total,
      status: 'confirmed',
      payment_status: 'paid',
    });

    const bookingResponse = {
      ...booking.toJSON(),
      movie_title: req.body.movie_title || show.movie?.title,
      movie_poster: req.body.movie_poster || show.movie?.poster_url,
      theatre_name: req.body.theatre_name || show.theatre?.name,
      show_time: req.body.show_time || show.show_time,
      show_date: req.body.show_date || show.show_date,
    };

    if (req.user) {
      sendBookingConfirmation(req.user, booking).catch(console.error);
    }

    res.status(201).json({
      success: true,
      message: '🎉 Booking confirmed successfully!',
      booking: bookingResponse,
    });
  } catch (err) {
    next(err);
  }
};

exports.getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.findAll({
      where: { user_id: req.user.id },
      include: [{
        model: Show,
        as: 'show',
        include: [{ model: Movie, as: 'movie' }, { model: Theatre, as: 'theatre' }],
      }],
      order: [['createdAt', 'DESC']],
    });
    res.json({ success: true, data: bookings });
  } catch (err) {
    next(err);
  }
};

exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      where: { id: req.params.id, user_id: req.user.id },
      include: [{
        model: Show,
        as: 'show',
        include: [{ model: Movie, as: 'movie' }, { model: Theatre, as: 'theatre' }],
      }],
    });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
};

exports.cancelBooking = async (req, res, next) => {
  try {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(req.params.id);
    const whereClause = { user_id: req.user.id };
    if (isUuid) {
      whereClause.id = req.params.id;
    } else {
      whereClause.booking_code = req.params.id;
    }

    const booking = await Booking.findOne({ where: whereClause });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.status === 'cancelled') return res.status(400).json({ success: false, message: 'Ticket is already cancelled' });

    // Cancellation policy: Allowed within 4 days of booking creation
    const bookingTime = new Date(booking.createdAt).getTime();
    const nowTime = Date.now();
    const diffDays = (nowTime - bookingTime) / (1000 * 60 * 60 * 24);

    if (diffDays > 4) {
      return res.status(400).json({
        success: false,
        message: 'Cancellation period expired. Tickets can only be cancelled within 4 days of booking.',
      });
    }

    // Release seats
    if (Array.isArray(booking.seats)) {
      const seatIds = booking.seats.map((s) => (typeof s === 'object' && s ? s.id : s)).filter(Boolean);
      if (seatIds.length > 0) {
        await Seat.update({ status: 'available', held_by: null, held_until: null }, { where: { id: { [Op.in]: seatIds } } });
      }
    }

    await booking.update({ status: 'cancelled', payment_status: 'refunded' });
    res.json({
      success: true,
      message: `🎉 Booking cancelled successfully. Your refund of ₹${booking.total_amount} has been initiated and will be provided to you within 1-2 days to your original payment method.`,
      booking,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Returns available offers customized for the active user (e.g. indicates if FIRST50 is available or already used)
 */
exports.getAvailableOffers = async (req, res, next) => {
  try {
    let userBookingCount = 0;
    if (req.user?.id) {
      userBookingCount = await Booking.count({
        where: { user_id: req.user.id, status: { [Op.ne]: 'cancelled' } },
      });
    }

    const offers = OFFERS_CATALOG.map((offer) => {
      const isFirstBookingCode = offer.code === 'FIRST50';
      const isEligible = !isFirstBookingCode || userBookingCount === 0;
      return {
        ...offer,
        isEligible,
        userBookingCount,
        statusMessage: isFirstBookingCode && userBookingCount > 0 ? 'Already used on your first booking' : 'Available',
      };
    });

    res.json({ success: true, offers, userBookingCount });
  } catch (err) {
    next(err);
  }
};

/**
 * Validates a coupon code against the current cart/seat selection and user history
 */
exports.validateCoupon = async (req, res, next) => {
  try {
    const {
      code,
      ticket_price = 0,
      seat_count = 1,
      seats = [],
      beverages = [],
      show_date = '',
    } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: 'Please enter a coupon code.' });
    }

    const cleanCode = String(code).trim().toUpperCase();
    const offer = OFFERS_CATALOG.find((o) => o.code === cleanCode);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: `Invalid coupon code "${cleanCode}". Try CINE20, WEEKEND25, or GROUP100!`,
      });
    }

    let userBookingCount = 0;
    if (req.user?.id) {
      userBookingCount = await Booking.count({
        where: { user_id: req.user.id, status: { [Op.ne]: 'cancelled' } },
      });
    }

    let discount_amount = 0;
    const tPrice = parseFloat(ticket_price) || 0;
    const bPrice = (Array.isArray(beverages) ? beverages : []).reduce(
      (s, b) => s + (parseFloat(b.price) || 0) * (b.quantity || b.qty || 1),
      0
    );

    if (cleanCode === 'FIRST50') {
      if (userBookingCount > 0) {
        return res.status(400).json({
          success: false,
          message: 'Coupon FIRST50 is exclusively valid on your first booking. You already have existing bookings with CineVerse! Please try CINE20, WEEKEND25, or GROUP100 instead.',
        });
      }
      discount_amount = Math.min(250, parseFloat((tPrice * 0.50).toFixed(2)));
    } else if (cleanCode === 'CINE20') {
      discount_amount = parseFloat((tPrice * 0.20).toFixed(2));
    } else if (cleanCode === 'WEEKEND25') {
      const isWeekend = ['Fri', 'Sat', 'Sun', 'Friday', 'Saturday', 'Sunday'].some((day) => (show_date || '').includes(day));
      if (seat_count < 2 && !isWeekend) {
        return res.status(400).json({
          success: false,
          message: 'Coupon WEEKEND25 requires at least 2 seats or a weekend showtime (Fri-Sun).',
        });
      }
      discount_amount = Math.min(300, parseFloat((tPrice * 0.25).toFixed(2)));
    } else if (cleanCode === 'STUDENT30') {
      discount_amount = Math.min(200, parseFloat((tPrice * 0.30).toFixed(2)));
    } else if (cleanCode === 'GROUP100') {
      if (seat_count < 2) {
        return res.status(400).json({
          success: false,
          message: 'Coupon GROUP100 requires booking at least 2 seats.',
        });
      }
      discount_amount = 100;
    } else if (cleanCode === 'VIP50') {
      const hasVip = (Array.isArray(seats) ? seats : []).some((s) => {
        const row = String(typeof s === 'object' ? s.row || s.id || '' : s).toUpperCase()[0];
        return ['F', 'G', 'H', 'I', 'J'].includes(row);
      });
      if (!hasVip) {
        return res.status(400).json({
          success: false,
          message: 'Coupon VIP50 requires selecting VIP Prime or Royal Recliner seats (Rows F-J).',
        });
      }
      discount_amount = 150;
    } else if (cleanCode === 'SNACKCOMBO') {
      if (!beverages || beverages.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Coupon SNACKCOMBO requires adding snacks or beverages to your order.',
        });
      }
      discount_amount = parseFloat(((tPrice + bPrice) * 0.15).toFixed(2));
    } else if (cleanCode === 'CINE10') {
      discount_amount = parseFloat((tPrice * 0.10).toFixed(2));
    }

    discount_amount = Math.min(tPrice + bPrice, discount_amount);

    res.json({
      success: true,
      valid: true,
      code: cleanCode,
      title: offer.title,
      description: offer.description,
      discount_amount,
      message: `🎉 Offer ${cleanCode} Applied! You saved ₹${discount_amount}!`,
    });
  } catch (err) {
    next(err);
  }
};

