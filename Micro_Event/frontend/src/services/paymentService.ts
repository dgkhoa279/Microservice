import { eventBus } from './eventBus';
import { useBookingStore } from '../store/bookingStore';
import type { BookingResult } from '../types/api';

let _started = false;

export const startPaymentService = () => {
  if (_started) return;
  _started = true;

  eventBus.subscribe('BOOKING_CREATED', async (payload: any) => {
    // eslint-disable-next-line no-console
    console.log('[PaymentService] Received BOOKING_CREATED', payload);

    const { setBookingResult, setShowNotification, setCurrentBooking } = useBookingStore.getState();

    // simulate processing delay
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 1800));

    const success = Math.random() > 0.4; // ~60% success rate

    // Use payload.booking if provided, otherwise payload as booking
    const booking = payload?.booking || payload || useBookingStore.getState().currentBooking;

    if (!booking) {
      // eslint-disable-next-line no-console
      console.warn('[PaymentService] no booking data available');
      return;
    }

    if (success) {
      const bookingResult: BookingResult = {
        id: booking.id || Math.floor(Math.random() * 100000),
        bookingCode: `BK${Date.now()}`,
        movieTitle: booking.movieTitle || '' ,
        cinema: booking.cinema || '',
        startTime: booking.startTime || '',
        startDate: booking.startDate || '',
        seatNumbers: booking.seatNumbers || [],
        totalPrice: booking.totalPrice || 0,
        status: 'PAID',
        message: 'Thanh toán thành công (giả lập). Vé sẽ được gửi đến email của bạn.',
      };

      eventBus.publish('PAYMENT_COMPLETED', bookingResult);
      setBookingResult(bookingResult);
      setShowNotification(true);
      setCurrentBooking({ ...booking, status: bookingResult.status });
      // eslint-disable-next-line no-console
      console.log('[PaymentService] PAYMENT_COMPLETED', bookingResult.bookingCode);
    } else {
      const bookingResult: BookingResult = {
        id: booking.id || Math.floor(Math.random() * 100000),
        bookingCode: `BK-FAILED-${Date.now()}`,
        movieTitle: booking.movieTitle || '' ,
        cinema: booking.cinema || '',
        startTime: booking.startTime || '',
        startDate: booking.startDate || '',
        seatNumbers: booking.seatNumbers || [],
        totalPrice: booking.totalPrice || 0,
        status: 'FAILED',
        message: 'Thanh toán thất bại (giả lập). Vui lòng thử lại.',
      };

      eventBus.publish('BOOKING_FAILED', bookingResult);
      setBookingResult(bookingResult);
      setShowNotification(true);
      setCurrentBooking({ ...booking, status: bookingResult.status });
      // eslint-disable-next-line no-console
      console.log('[PaymentService] BOOKING_FAILED', bookingResult.bookingCode);
    }
  });
};

export default startPaymentService;
