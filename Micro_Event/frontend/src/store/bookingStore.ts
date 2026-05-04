import { create } from 'zustand';
import type { Booking, BookingResult } from '../types/api';

interface BookingState {
  currentBooking: Booking | null;
  selectedSeats: string[];
  bookingResult: BookingResult | null;
  showNotification: boolean;

  // Actions
  setCurrentBooking: (booking: Booking) => void;
  addSeat: (seatNumber: string) => void;
  removeSeat: (seatNumber: string) => void;
  clearSeats: () => void;
  setBookingResult: (result: BookingResult) => void;
  setShowNotification: (show: boolean) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  currentBooking: null,
  selectedSeats: [],
  bookingResult: null,
  showNotification: false,

  setCurrentBooking: (booking) => set({ currentBooking: booking }),

  addSeat: (seatNumber) =>
    set((state) => ({
      selectedSeats: [...state.selectedSeats, seatNumber],
      currentBooking: state.currentBooking
        ? {
            ...state.currentBooking,
            seatNumbers: [...state.currentBooking.seatNumbers, seatNumber],
            totalPrice: state.currentBooking.totalPrice + 100000, // 100k per seat
          }
        : null,
    })),

  removeSeat: (seatNumber) =>
    set((state) => ({
      selectedSeats: state.selectedSeats.filter((s) => s !== seatNumber),
      currentBooking: state.currentBooking
        ? {
            ...state.currentBooking,
            seatNumbers: state.currentBooking.seatNumbers.filter((s) => s !== seatNumber),
            totalPrice: Math.max(0, state.currentBooking.totalPrice - 100000),
          }
        : null,
    })),

  clearSeats: () =>
    set({
      selectedSeats: [],
      currentBooking: null,
    }),

  setBookingResult: (result) => set({ bookingResult: result }),

  setShowNotification: (show) => set({ showNotification: show }),

  resetBooking: () =>
    set({
      currentBooking: null,
      selectedSeats: [],
      bookingResult: null,
      showNotification: false,
    }),
}));
