const { Movie, Show, Seat, Theatre } = require('../models');
const { Op } = require('sequelize');
const { REAL_2026_MOVIES } = require('../services/movieData2026');

// Helper to auto-create active shows & interactive seat maps for a movie if none exist
async function ensureShowsForMovie(movie) {
  try {
    const existingShows = await Show.count({ where: { movie_id: movie.id } });
    if (existingShows > 0) return;

    const theatres = await Theatre.findAll({ limit: 4 });
    if (!theatres || theatres.length === 0) return;

    const showTimes = [
      { start: '10:30:00', format: 'IMAX' },
      { start: '14:15:00', format: '3D' },
      { start: '18:00:00', format: 'IMAX' },
      { start: '21:30:00', format: '4DX' },
    ];

    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const dates = [today, tomorrow];

    for (const date of dates) {
      for (const theatre of theatres) {
        for (const st of showTimes) {
          const show = await Show.create({
            movie_id: movie.id,
            theatre_id: theatre.id,
            show_date: date,
            show_time: st.start,
            base_price: 250.0,
            format: st.format,
            language: (movie.language && movie.language[0]) || 'Hindi',
            available_seats: 50,
            screen_number: 1,
            is_active: true,
          });

          const rows = [
            { row: 'A', type: 'normal', mult: 1.0 },
            { row: 'B', type: 'normal', mult: 1.0 },
            { row: 'C', type: 'premium', mult: 1.4 },
            { row: 'D', type: 'vip', mult: 1.6 },
            { row: 'E', type: 'recliner', mult: 1.8 },
          ];

          const seatData = [];
          for (const r of rows) {
            for (let num = 1; num <= 10; num++) {
              seatData.push({
                show_id: show.id,
                row_label: r.row,
                seat_number: num,
                seat_type: r.type,
                price_multiplier: r.mult,
                status: 'available',
              });
            }
          }
          await Seat.bulkCreate(seatData);
        }
      }
    }
    console.log(`   🎟️ Auto-created showtimes and seat maps for "${movie.title}"`);
  } catch (err) {
    console.warn(`Could not create shows for ${movie.title}:`, err.message);
  }
}

async function syncMovies() {
  console.log('🔄 Starting PostgreSQL Movie Sync with updated posters, backdrops, and trailers...\n');

  let updatedCount = 0;
  let createdCount = 0;

  for (const movieData of REAL_2026_MOVIES) {
    try {
      const existing = await Movie.findOne({
        where: {
          title: { [Op.iLike]: movieData.title.trim() }
        }
      });

      if (existing) {
        await existing.update({
          poster_url: existing.poster_url || movieData.poster_url,
          backdrop_url: existing.backdrop_url || movieData.backdrop_url,
          banner_url: existing.banner_url || movieData.backdrop_url,
          trailer_url: existing.trailer_url || movieData.trailer_url,
          description: movieData.description,
          genre: movieData.genre,
          language: movieData.language,
          duration_min: movieData.duration_min,
          rating: movieData.rating,
          votes: movieData.votes,
          release_date: movieData.release_date,
          status: movieData.status,
          certification: movieData.certification,
          director: movieData.director,
          cast: movieData.cast,
        });

        if (existing.status === 'now_showing') {
          await ensureShowsForMovie(existing);
        }

        console.log(`✅ [UPDATED] "${existing.title}"`);
        updatedCount++;
      } else {
        const created = await Movie.create({
          ...movieData,
          banner_url: movieData.backdrop_url,
        });

        if (created.status === 'now_showing') {
          await ensureShowsForMovie(created);
        }

        console.log(`✨ [CREATED] "${created.title}"`);
        createdCount++;
      }
    } catch (err) {
      console.error(`❌ Error syncing movie "${movieData.title}":`, err.message);
    }
  }

  console.log(`\n🎉 Sync Finished! Updated: ${updatedCount}, Created: ${createdCount}, Total Catalog: ${REAL_2026_MOVIES.length}`);
}

syncMovies()
  .then(() => process.exit(0))
  .catch(err => {
    console.error('Fatal sync error:', err);
    process.exit(1);
  });
