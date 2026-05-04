import axios from 'axios';
import { axiosClient } from './axiosClient';
import type { ShowTime, Seat, ApiResponse, Booking } from '../types/api';

const BOOKING_SERVICE_URL = import.meta.env.VITE_BOOKING_SERVICE_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const safeExtract = <T>(resp: any): T | null => {
  if (!resp) return null;
  if (resp.data !== undefined) {
    const d = resp.data;
    if (d && d.data !== undefined) return d.data as T;
    return d as T;
  }
  return resp as T;
};

export const showTimeApi = {
  getShowTimesByMovieId: async (movieId: number): Promise<ShowTime[]> => {
    try {
      const response = await axios.get<ShowTime[]>(`${BOOKING_SERVICE_URL}/show-times/movie/${movieId}`);
      return response.data || [];
    } catch (err) {
      console.warn('[bookingApi] external showtimes failed, fallback to internal', err);
      const response = await axiosClient.get<ApiResponse<ShowTime[]>>(`/show-times/movie/${movieId}`);
      const extracted = safeExtract<ShowTime[]>(response);
      return extracted || [];
    }
  },

  getShowTime: async (showTimeId: number): Promise<ShowTime> => {
    try {
      const response = await axios.get<ShowTime>(`${BOOKING_SERVICE_URL}/show-times/${showTimeId}`);
      return response.data as ShowTime;
    } catch (err) {
      console.warn('[bookingApi] external showtime detail failed, fallback to internal', err);
      const response = await axiosClient.get<ApiResponse<ShowTime>>(`/show-times/${showTimeId}`);
      const extracted = safeExtract<ShowTime>(response);
      if (extracted) return extracted;
      throw new Error('Failed to fetch show time');
    }
  },
};

export const seatApi = {
  getSeatsByShowTime: async (showTimeId: number): Promise<Seat[]> => {
    try {
      const response = await axios.get<Seat[]>(`${BOOKING_SERVICE_URL}/seats/show-time/${showTimeId}`);
      return response.data || [];
    } catch (err) {
      console.warn('[bookingApi] external seats failed, fallback to internal', err);
      const response = await axiosClient.get<ApiResponse<Seat[]>>(`/seats/show-time/${showTimeId}`);
      const extracted = safeExtract<Seat[]>(response);
      return extracted || [];
    }
  },
};

export const bookingApi = {
  createBooking: async (booking: Booking): Promise<Booking> => {
    const response = await axios.post<Booking>(`${BOOKING_SERVICE_URL}/bookings`, booking);
    return response.data as Booking;
  },

  confirmBooking: async (bookingId: number, paymentMethod: string): Promise<Booking> => {
    const response = await axios.put<Booking>(`${BOOKING_SERVICE_URL}/bookings/${bookingId}/confirm`, {
      paymentMethod,
    });
    return response.data as Booking;
  },

  getBookingById: async (bookingId: number): Promise<Booking> => {
    const response = await axios.get<Booking>(`${BOOKING_SERVICE_URL}/bookings/${bookingId}`);
    return response.data as Booking;
  },

  getMyBookings: async (): Promise<Booking[]> => {
    const response = await axios.get<Booking[]>(`${BOOKING_SERVICE_URL}/bookings`);
    return response.data || [];
  },
};
