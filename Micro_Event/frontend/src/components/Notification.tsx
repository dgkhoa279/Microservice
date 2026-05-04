import { useEffect } from 'react';
import { useBookingStore } from '../store/bookingStore';

export const Notification = () => {
  const { bookingResult, showNotification, setShowNotification } = useBookingStore();

  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 5000); // Tự động ẩn sau 5 giây

      return () => clearTimeout(timer);
    }
  }, [showNotification, setShowNotification]);

  if (!showNotification || !bookingResult) {
    return null;
  }

  const isSuccess = bookingResult.status === 'PAID' || bookingResult.status === 'CONFIRMED';

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        animation: 'slideIn 0.3s ease-in-out',
      }}
    >
      <div
        style={{
          backgroundColor: isSuccess ? '#d4edda' : '#f8d7da',
          border: `2px solid ${isSuccess ? '#28a745' : '#dc3545'}`,
          borderRadius: '8px',
          padding: '20px',
          maxWidth: '500px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '1.5rem', marginRight: '12px' }}>
            {isSuccess ? '✅' : '⚠️'}
          </span>
          <h3
            style={{
              margin: 0,
              fontSize: '1.1rem',
              fontWeight: 'bold',
              color: isSuccess ? '#155724' : '#721c24',
            }}
          >
            {isSuccess ? 'Đặt vé thành công!' : 'Đặt vé không thành công'}
          </h3>
        </div>

        {/* Content */}
        <div style={{ color: isSuccess ? '#155724' : '#721c24', fontSize: '0.95rem' }}>
          <p style={{ margin: '8px 0' }}>
            <strong>Mã đặt vé:</strong> {bookingResult.bookingCode}
          </p>
          <p style={{ margin: '8px 0' }}>
            <strong>Phim:</strong> {bookingResult.movieTitle}
          </p>
          <p style={{ margin: '8px 0' }}>
            <strong>Rạp:</strong> {bookingResult.cinema}
          </p>
          <p style={{ margin: '8px 0' }}>
            <strong>Ngày giờ:</strong> {bookingResult.startDate} {bookingResult.startTime}
          </p>
          <p style={{ margin: '8px 0' }}>
            <strong>Ghế:</strong> {bookingResult.seatNumbers.join(', ')}
          </p>
          <p style={{ margin: '8px 0', fontSize: '1.1rem', fontWeight: 'bold' }}>
            <strong>Tổng tiền:</strong> {bookingResult.totalPrice.toLocaleString('vi-VN')}₫
          </p>
          {bookingResult.message && (
            <p style={{ margin: '12px 0 0 0', fontStyle: 'italic' }}>
              {bookingResult.message}
            </p>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={() => setShowNotification(false)}
          style={{
            marginTop: '12px',
            padding: '8px 16px',
            backgroundColor: isSuccess ? '#28a745' : '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 'bold',
          }}
        >
          Đóng
        </button>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};
