import { useEffect, useState } from 'react';
import { seatApi } from '../api/bookingApi';
import type { Seat } from '../types/api';
import { useBookingStore } from '../store/bookingStore';

interface SeatSelectionProps {
  showTimeId: number;
}

export const SeatSelection = ({ showTimeId }: SeatSelectionProps) => {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { selectedSeats, addSeat, removeSeat } = useBookingStore();

  useEffect(() => {
    const fetchSeats = async () => {
      try {
        setLoading(true);
        const data = await seatApi.getSeatsByShowTime(showTimeId);
        setSeats(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch seats:', err);
        setError('Không thể tải danh sách ghế.');
        // Mock data
        const mockSeats: Seat[] = [];
        for (let i = 0; i < 10; i++) {
          const row = String.fromCharCode(65 + i); // A, B, C, ...
          for (let j = 1; j <= 8; j++) {
            mockSeats.push({
              id: i * 8 + j,
              seatNumber: `${row}${j}`,
              isBooked: Math.random() > 0.7, // 30% ghế đã đặt
            });
          }
        }
        setSeats(mockSeats);
      } finally {
        setLoading(false);
      }
    };

    fetchSeats();
  }, [showTimeId]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Đang tải danh sách ghế...</div>;
  }

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--color-gold)' }}>
        Chọn Ghế Ngồi 🎫
      </h3>

      {error && (
        <div
          style={{
            backgroundColor: '#fff3cd',
            border: '1px solid #ffc107',
            borderRadius: '4px',
            padding: '1rem',
            marginBottom: '1rem',
            color: '#856404',
          }}
        >
          {error}
        </div>
      )}

      {/* Màn hình */}
      <div
        style={{
          backgroundColor: '#f0f0f0',
          padding: '1rem',
          borderRadius: '4px',
          marginBottom: '2rem',
          textAlign: 'center',
          fontWeight: 'bold',
          color: 'var(--color-gray-600)',
        }}
      >
        📺 MÀN HÌNH 📺
      </div>

      {/* Seats Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: '8px',
          maxWidth: '600px',
          margin: '0 auto 2rem',
          backgroundColor: '#f9f9f9',
          padding: '1.5rem',
          borderRadius: '8px',
        }}
      >
        {seats.map((seat) => {
          const isSelected = selectedSeats.includes(seat.seatNumber);
          const isBooked = seat.isBooked;

          return (
            <button
              key={seat.id}
              onClick={() => {
                if (!isBooked) {
                  if (isSelected) {
                    removeSeat(seat.seatNumber);
                  } else {
                    addSeat(seat.seatNumber);
                  }
                }
              }}
              disabled={isBooked}
              style={{
                width: '100%',
                aspectRatio: '1',
                border: '2px solid',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: isBooked ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                fontSize: '0.75rem',
                backgroundColor: isBooked
                  ? '#e0e0e0'
                  : isSelected
                  ? 'var(--color-gold)'
                  : '#fff',
                borderColor: isBooked ? '#999' : isSelected ? 'var(--color-gold)' : '#ddd',
                color: isBooked ? '#999' : isSelected ? '#fff' : '#000',
              }}
            >
              {seat.seatNumber}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          marginBottom: '1.5rem',
          fontSize: '0.9rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: '#fff',
              border: '2px solid #ddd',
              borderRadius: '2px',
            }}
          />
          <span>Còn trống</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: 'var(--color-gold)',
              border: '2px solid var(--color-gold)',
              borderRadius: '2px',
            }}
          />
          <span>Đã chọn</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '24px',
              height: '24px',
              backgroundColor: '#e0e0e0',
              border: '2px solid #999',
              borderRadius: '2px',
            }}
          />
          <span>Đã đặt</span>
        </div>
      </div>

      {/* Selected Seats Summary */}
      {selectedSeats.length > 0 && (
        <div
          style={{
            backgroundColor: '#e7f3ff',
            border: '2px solid #b3d9ff',
            borderRadius: '4px',
            padding: '1rem',
            marginTop: '1rem',
            color: '#004085',
          }}
        >
          <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>
            Ghế đã chọn: {selectedSeats.join(', ')}
          </p>
          <p style={{ margin: '0', fontSize: '0.9rem' }}>
            Tổng cộng: {selectedSeats.length} ghế × 100.000₫ = {(selectedSeats.length * 100000).toLocaleString('vi-VN')}₫
          </p>
        </div>
      )}
    </div>
  );
};
