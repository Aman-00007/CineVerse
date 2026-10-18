import { getPaymentQrCodeUrl } from '../services/api';

/**
 * Formats seats cleanly into a comma-separated string (e.g. "J7, J8 (ROYAL RECLINER)")
 */
export const formatSeatLabels = (seats) => {
  if (!seats) return 'Confirmed';
  if (typeof seats === 'string') {
    if (seats.includes('[object Object]')) return 'Confirmed';
    if (seats.startsWith('[') || seats.startsWith('{')) {
      try {
        seats = JSON.parse(seats);
      } catch {
        return seats;
      }
    } else {
      return seats;
    }
  }
  if (Array.isArray(seats)) {
    return seats
      .map((s) => {
        if (!s) return '';
        if (typeof s === 'string' || typeof s === 'number') return String(s);
        if (typeof s === 'object') {
          const id = s.id || (s.row && s.number ? `${s.row}${s.number}` : '') || s.label || s.seat_no || '';
          const tier = s.tier ? ` (${s.tier})` : '';
          return id ? `${id}${tier}` : '';
        }
        return '';
      })
      .filter(Boolean)
      .join(', ') || 'Confirmed';
  }
  return String(seats);
};

/**
 * Builds the complete standalone HTML for the cinema admission pass.
 * This HTML is rendered inside an isolated iframe so ONLY the ticket is printed.
 */
export const generateTicketHtml = (booking = {}, movie = {}) => {
  const movieTitle = booking.movie_title || movie?.title || 'CineVerse Presentation';
  const theatreName = booking.theatre_name || 'CineVerse IMAX Palladium';
  const showDate = booking.show_date || 'Today';
  const showTime = booking.show_time || '07:00 PM';
  const bookingCode = booking.booking_code || booking.id || 'CV-PASS';
  const seatsStr = booking.displaySeats || formatSeatLabels(booking.seats) || formatSeatLabels(booking.seat_ids) || 'A1, A2';
  const totalPaid = Number(booking.total_amount || 0).toFixed(2);
  const ticketPrice = Number(booking.ticket_price || booking.ticketSubtotal || totalPaid).toFixed(2);
  const discountAmount = Number(booking.discount_amount || booking.discount || 0).toFixed(2);
  const discountCode = booking.discount_code || booking.promo_code || null;
  const convenienceFee = Number(booking.convenience_fee || 30).toFixed(2);
  const customerName = booking.customer_name || 'Valued Cinephile';
  const posterUrl = booking.movie_poster || movie?.poster_url || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80';
  const qrUrl = getPaymentQrCodeUrl(totalPaid, bookingCode);


  // Parse beverages if available
  let beverageHtml = '';
  if (Array.isArray(booking.beverages) && booking.beverages.length > 0) {
    const bevItems = booking.beverages
      .map((b) => {
        const name = b.name || b.title || 'Snack Item';
        const qty = b.quantity || b.qty || 1;
        const price = Number((b.price || 0) * qty).toFixed(2);
        return `<div style="display: flex; justify-content: space-between; font-size: 11px; color: #4b5563; padding: 2px 0;">
          <span>🍿 ${name} x${qty}</span>
          <span style="font-weight: 600;">₹${price}</span>
        </div>`;
      })
      .join('');

    beverageHtml = `
      <div style="margin-top: 8px; padding-top: 6px; border-top: 1px dashed #e5e7eb;">
        <div style="font-size: 10px; font-weight: 700; color: #6b7280; text-transform: uppercase; margin-bottom: 2px;">Cinema Concessions</div>
        ${bevItems}
      </div>
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CineVerse Ticket Pass - ${bookingCode}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 15mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background: #ffffff !important;
      color: #111827 !important;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 10px;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .ticket-wrapper {
      width: 100%;
      max-width: 640px;
      margin: 0 auto;
      border: 2px solid #e50914;
      border-radius: 14px;
      background: #ffffff;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      page-break-inside: avoid;
    }
    .ticket-header {
      background: linear-gradient(135deg, #e50914 0%, #b20710 100%) !important;
      color: #ffffff !important;
      padding: 16px 22px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 3px solid #850007;
    }
    .brand-title {
      font-size: 1.25rem;
      font-weight: 900;
      letter-spacing: 1.5px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .badge-verified {
      background: #ffd700 !important;
      color: #000000 !important;
      font-size: 0.72rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 20px;
      letter-spacing: 0.8px;
      text-transform: uppercase;
    }
    .ticket-body {
      padding: 20px 22px;
    }
    .movie-hero {
      display: flex;
      gap: 16px;
      padding-bottom: 16px;
      border-bottom: 2px dashed #e5e7eb;
    }
    .movie-poster {
      width: 85px;
      height: 120px;
      object-fit: cover;
      border-radius: 8px;
      border: 1px solid #d1d5db;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
      flex-shrink: 0;
    }
    .movie-info {
      flex: 1;
    }
    .movie-title {
      font-size: 1.35rem;
      font-weight: 800;
      color: #111827;
      margin-bottom: 4px;
      line-height: 1.2;
    }
    .theatre-location {
      font-size: 0.88rem;
      color: #4b5563;
      margin-bottom: 8px;
      font-weight: 500;
    }
    .timing-badge {
      display: inline-block;
      background: #fef3c7;
      border: 1px solid #fde68a;
      color: #92400e;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.82rem;
      font-weight: 700;
    }
    .grid-details {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      padding: 14px 16px;
      margin: 16px 0;
    }
    .grid-item {
      text-align: left;
    }
    .grid-label {
      font-size: 0.68rem;
      color: #6b7280;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 3px;
      letter-spacing: 0.5px;
    }
    .grid-value {
      font-size: 0.95rem;
      font-weight: 800;
      color: #111827;
    }
    .grid-value.seats {
      color: #e50914;
    }
    .grid-value.code {
      color: #0284c7;
    }
    .billing-section {
      background: #fafafa;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 12px 16px;
      margin-bottom: 16px;
    }
    .bill-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #4b5563;
      padding: 3px 0;
    }
    .bill-row.total {
      border-top: 1px solid #d1d5db;
      margin-top: 6px;
      padding-top: 6px;
      font-size: 14px;
      font-weight: 800;
      color: #111827;
    }
    .bill-row.discount {
      color: #059669;
      font-weight: 600;
    }
    .qr-container {
      display: flex;
      align-items: center;
      gap: 18px;
      padding-top: 14px;
      border-top: 2px dashed #e5e7eb;
    }
    .qr-image {
      width: 95px;
      height: 95px;
      background: #ffffff;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      padding: 4px;
      flex-shrink: 0;
    }
    .gate-instructions {
      font-size: 0.78rem;
      color: #4b5563;
      line-height: 1.45;
    }
    .gate-instructions strong {
      color: #111827;
    }
    .barcode-strip {
      text-align: center;
      margin-top: 12px;
      letter-spacing: 6px;
      font-family: 'Courier New', monospace;
      font-size: 0.82rem;
      color: #374151;
      font-weight: 700;
    }
    .ticket-footer {
      background: #f3f4f6;
      border-top: 1px solid #e5e7eb;
      padding: 12px 20px;
      font-size: 0.72rem;
      color: #6b7280;
      text-align: center;
      line-height: 1.4;
    }
    @media print {
      body {
        padding: 0;
      }
      .ticket-wrapper {
        border: 2px solid #000;
        box-shadow: none;
      }
      .ticket-header {
        background: #e50914 !important;
        -webkit-print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <div class="ticket-wrapper">
    <!-- Header -->
    <div class="ticket-header">
      <div class="brand-title">
        🎬 CINEVERSE CINEMAS
      </div>
      <div class="badge-verified">
        ★ VERIFIED PASS
      </div>
    </div>

    <!-- Ticket Body -->
    <div class="ticket-body">
      <!-- Movie Hero -->
      <div class="movie-hero">
        <img class="movie-poster" src="${posterUrl}" alt="${movieTitle}" onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80'" />
        <div class="movie-info">
          <h2 class="movie-title">${movieTitle}</h2>
          <p class="theatre-location">📍 ${theatreName}</p>
          <div class="timing-badge">
            🕒 ${showTime} &nbsp;•&nbsp; 📅 ${showDate}
          </div>
        </div>
      </div>

      <!-- Quick Grid -->
      <div class="grid-details">
        <div class="grid-item">
          <div class="grid-label">Confirmed Seats</div>
          <div class="grid-value seats">${seatsStr}</div>
        </div>
        <div class="grid-item">
          <div class="grid-label">Auditorium</div>
          <div class="grid-value">Screen 1 (IMAX)</div>
        </div>
        <div class="grid-item">
          <div class="grid-label">Booking Reference</div>
          <div class="grid-value code">${bookingCode}</div>
        </div>
      </div>

      <!-- Billing Breakdown -->
      <div class="billing-section">
        <div class="bill-row">
          <span>Tickets Subtotal</span>
          <span>₹${ticketPrice}</span>
        </div>
        ${discountAmount > 0 ? `
          <div class="bill-row discount">
            <span>Promo Discount (${discountCode || 'Applied'})</span>
            <span>-₹${discountAmount}</span>
          </div>
        ` : ''}
        <div class="bill-row">
          <span>Convenience Fee & GST</span>
          <span>₹${convenienceFee}</span>
        </div>
        ${beverageHtml}
        <div class="bill-row total">
          <span>Total Amount Paid</span>
          <span>₹${totalPaid}</span>
        </div>
      </div>

      <!-- Gate Entry QR & Security -->
      <div class="qr-container">
        <img class="qr-image" src="${qrUrl}" alt="Digital Entry QR" />
        <div class="gate-instructions">
          <strong>Digital Turnstile Gate Pass</strong><br />
          Guest: <strong>${customerName}</strong><br />
          Scan this QR directly at CineVerse turnstiles for paperless entry.<br />
          Status: <strong style="color: #059669;">CONFIRMED &amp; PAID</strong>
        </div>
      </div>

      <div class="barcode-strip">
        ||||| | |||| ||| ||||| |||| || ||||| ${bookingCode}
      </div>
    </div>

    <!-- Footer Rules -->
    <div class="ticket-footer">
      Please arrive 15 minutes before showtime. Outside food &amp; drinks strictly prohibited.<br />
      Free ticket cancellation available up to 2 hours before showtime via your CineVerse profile.
    </div>
  </div>
</body>
</html>`;
};

/**
 * Triggers printing of ONLY the official ticket pass via an isolated, hidden iframe.
 * Prevents the main web page, navigation bar, and movie descriptions from printing.
 */
export const printTicketPass = (booking = {}, movie = {}) => {
  if (!booking) return;

  try {
    // Remove any leftover print iframes
    const oldIframe = document.getElementById('cineverse-print-iframe');
    if (oldIframe) oldIframe.remove();

    // Create a new invisible iframe
    const iframe = document.createElement('iframe');
    iframe.id = 'cineverse-print-iframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(generateTicketHtml(booking, movie));
    doc.close();

    // Give iframe images and fonts brief moment to render, then open browser print dialog
    setTimeout(() => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch (err) {
        console.warn('Iframe print failed, falling back to window.print():', err);
        window.print();
      } finally {
        setTimeout(() => {
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 3000);
      }
    }, 450);
  } catch (e) {
    console.error('Error invoking printTicketPass:', e);
    window.print();
  }
};
