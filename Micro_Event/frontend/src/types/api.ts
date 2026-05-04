export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  traceId?: string;
}

export interface ApiError {
  code: number;
  message: string;
  errors?: Record<string, string>;
  traceId?: string;
  path?: string;
  timestamp?: string;
}

export interface AuthTokenResponse {
  tokenType: string;
  accessToken: string;
  refreshToken?: string | null;
}

export interface UserProfileInfo {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface Movie {
  id: number;
  title: string;
  duration: number;
  description: string;
  imageUrl: string;
}

export interface ShowTime {
  id: number;
  movieId: number;
  cinema: string;
  startTime: string;
  startDate: string;
  price: number;
}

export interface Seat {
  id: number;
  seatNumber: string;
  isBooked: boolean;
}

export interface Booking {
  id?: number;
  bookingCode?: string;
  movieId: number;
  movieTitle: string;
  showTimeId: number;
  cinema: string;
  startTime: string;
  startDate: string;
  seatNumbers: string[];
  totalPrice: number;
  paymentMethod?: string;
  status?: string;
}

export interface BookingResult {
  id: number;
  bookingCode: string;
  movieTitle: string;
  cinema: string;
  startTime: string;
  startDate: string;
  seatNumbers: string[];
  totalPrice: number;
  status: string;
  message: string;
}
