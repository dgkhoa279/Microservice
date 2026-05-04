import axios from 'axios';
import { axiosClient } from './axiosClient';
import type { ApiResponse, BookingResult } from '../types/api';

const PAYMENT_SERVICE_URL = import.meta.env.VITE_PAYMENT_SERVICE_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const safeExtract = <T>(resp: any): T | null => {
  if (!resp) return null;
  if (resp.data !== undefined) {
    const d = resp.data;
    if (d && d.data !== undefined) return d.data as T;
    return d as T;
  }
  return resp as T;
};

export const paymentApi = {
  // Thanh toán (tách riêng) - thử gọi external payment service trước
  processPayment: async (bookingId: number, amount: number, paymentMethod: string): Promise<BookingResult> => {
    try {
      const response = await axios.post<BookingResult>(`${PAYMENT_SERVICE_URL}/payments`, {
        bookingId,
        amount,
        paymentMethod,
      }, { withCredentials: true });
      return response.data as BookingResult;
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('[paymentApi] external payment service failed, fallback to internal', err);
      const response = await axiosClient.post<ApiResponse<BookingResult>>('/payments', {
        bookingId,
        amount,
        paymentMethod,
      });
      const extracted = safeExtract<BookingResult>(response);
      if (extracted) return extracted;
      throw new Error('Payment failed');
    }
  },
};

export default paymentApi;
