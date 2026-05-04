import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { movieApi } from '../api/movieApi';
import { showTimeApi, bookingApi } from '../api/bookingApi';
import type { Movie, ShowTime, Booking } from '../types/api';
import { MovieCard } from '../components/MovieCard';
import { SeatSelection } from '../components/SeatSelection';
import { useBookingStore } from '../store/bookingStore';

export const Home = () => {
    return (
        <div style={{ padding: '4rem', textAlign: 'center' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)' }}>🎬 Trang Chủ</h1>
            <p>Chọn phim bạn yêu thích và đặt vé ngay hôm nay</p>
        </div>
    );
};

export const ProductList = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setLoading(true);
                const data = await movieApi.getAllMovies();
                setMovies(data);
                setError(null);
            } catch (err) {
                console.error('Failed to fetch movies:', err);
                setError('Không thể tải danh sách phim. Vui lòng thử lại sau.');
                // Mock data cho testing
                setMovies([
                    {
                        id: 1,
                        title: 'Avatar: The Way of Water',
                        duration: 192,
                        description: 'Hành trình trở lại Pandora đầy rủi ro và kỳ diệu',
                        imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
                    },
                    {
                        id: 2,
                        title: 'Oppenheimer',
                        duration: 180,
                        description: 'Câu chuyện về người tạo ra bom nguyên tử',
                        imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9e3fb174?w=400&h=600&fit=crop',
                    },
                    {
                        id: 3,
                        title: 'Dune: Part Two',
                        duration: 166,
                        description: 'Tiếp tục cuộc hành trình tìm kiếm vận mệnh trên hành tinh cát',
                        imageUrl: 'https://images.unsplash.com/photo-1536440936147-fa0b7c0a9c4c?w=400&h=600&fit=crop',
                    },
                    {
                        id: 4,
                        title: 'The Brutalist',
                        duration: 215,
                        description: 'Epic drama về cuộc sống của một nhà kiến trúc sư',
                        imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
                    },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)' }}>🎥 Phim Đang Chiếu</h1>
                <p style={{ marginTop: '2rem', fontSize: '1.2rem', color: 'var(--color-gray-600)' }}>Đang tải danh sách phim...</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '4rem' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)', textAlign: 'center' }}>🎥 Phim Đang Chiếu</h1>
            <p style={{ textAlign: 'center', color: 'var(--color-gray-600)', marginTop: '1rem' }}>Danh sách phim hiện tại - Chọn phim bạn yêu thích</p>

            {error && (
                <div style={{
                    marginTop: '2rem',
                    padding: '1rem',
                    backgroundColor: '#fff3cd',
                    border: '1px solid #ffc107',
                    borderRadius: '4px',
                    color: '#856404',
                    textAlign: 'center',
                }}>
                    {error}
                </div>
            )}

            {movies.length > 0 ? (
                <div style={{
                    marginTop: '2rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1400px',
                    margin: '2rem auto 0',
                }}>
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '3rem', 
                    color: 'var(--color-gray-600)',
                    fontSize: '1.2rem',
                }}>
                    Không có phim nào đang chiếu
                </div>
            )}
        </div>
    );
};

export const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { setCurrentBooking, selectedSeats, currentBooking } = useBookingStore();
    
    const [movie, setMovie] = useState<Movie | null>(null);
    const [showTimes, setShowTimes] = useState<ShowTime[]>([]);
    const [selectedShowTime, setSelectedShowTime] = useState<ShowTime | null>(null);
    const [loading, setLoading] = useState(true);
    const [, setError] = useState<string | null>(null);
    const [isBooking, setIsBooking] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                if (!id) return;
                
                // Fetch movie detail
                const movieData = await movieApi.getMovieById(parseInt(id));
                setMovie(movieData);
                
                // Fetch show times
                const showTimesData = await showTimeApi.getShowTimesByMovieId(parseInt(id));
                setShowTimes(showTimesData);
                setError(null);
            } catch (err) {
                console.error('Failed to fetch movie details:', err);
                // Mock data
                setMovie({
                    id: parseInt(id || '1'),
                    title: 'Avatar: The Way of Water',
                    duration: 192,
                    description: 'Hành trình trở lại Pandora đầy rủi ro và kỳ diệu. Jake Sully vào vai một người thợ về thế giới được nhiều người chờ đợi.',
                    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=800&fit=crop',
                });
                setShowTimes([
                    { id: 1, movieId: parseInt(id || '1'), cinema: 'CGV Landmark 81', startTime: '14:00', startDate: '2026-04-21', price: 100000 },
                    { id: 2, movieId: parseInt(id || '1'), cinema: 'CGV Landmark 81', startTime: '17:30', startDate: '2026-04-21', price: 100000 },
                    { id: 3, movieId: parseInt(id || '1'), cinema: 'Cinemax Hà Đông', startTime: '19:45', startDate: '2026-04-21', price: 100000 },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleSelectShowTime = (showTime: ShowTime) => {
        setSelectedShowTime(showTime);
        const booking: Booking = {
            movieId: movie?.id || 0,
            movieTitle: movie?.title || '',
            showTimeId: showTime.id,
            cinema: showTime.cinema,
            startTime: showTime.startTime,
            startDate: showTime.startDate,
            seatNumbers: [],
            totalPrice: 0,
        };
        setCurrentBooking(booking);
    };

    const handleBooking = async () => {
        if (!selectedSeats.length || !currentBooking) {
            alert('Vui lòng chọn ít nhất 1 ghế');
            return;
        }

        try {
            setIsBooking(true);
                let result;
                try {
                    result = await bookingApi.createBooking(currentBooking);
                } catch (err) {
                    // Nếu API không khả dụng, fallback sang local và vẫn điều hướng vào giỏ
                    // eslint-disable-next-line no-console
                    console.warn('Create booking API failed, falling back to local booking:', err);
                }

                const bookingId = result?.id ?? currentBooking.id ?? Math.floor(Math.random() * 100000);
                setCurrentBooking({
                    ...currentBooking,
                    id: bookingId,
                });

                // Luôn chuyển tới giỏ hàng để người dùng tiếp tục luồng
                navigate('/cart');
        } catch (err) {
            console.error('Booking failed:', err);
            alert('Đặt vé thất bại. Vui lòng thử lại');
        } finally {
            setIsBooking(false);
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-gray-600)' }}>Đang tải thông tin phim...</p>
            </div>
        );
    }

    if (!movie) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
                <p style={{ fontSize: '1.2rem', color: 'var(--color-error)' }}>Không tìm thấy phim</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '4rem', maxWidth: '1200px', margin: '0 auto' }}>
            <button
                onClick={() => navigate('/products')}
                style={{
                    marginBottom: '2rem',
                    padding: '8px 16px',
                    backgroundColor: 'var(--color-gray-300)',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                }}
            >
                ← Quay lại danh sách
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginBottom: '2rem' }}>
                {/* Poster */}
                <div>
                    <img
                        src={movie.imageUrl}
                        alt={movie.title}
                        style={{
                            width: '100%',
                            borderRadius: '8px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        }}
                    />
                </div>

                {/* Info */}
                <div>
                    <h1 style={{ fontSize: '2.5rem', color: 'var(--color-gold)', margin: '0 0 1rem 0' }}>
                        🎬 {movie.title}
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--color-gray-600)', marginBottom: '1.5rem' }}>
                        ⏱️ Thời lượng: {movie.duration} phút
                    </p>
                    <p style={{ fontSize: '1rem', lineHeight: '1.6', marginBottom: '2rem', color: 'var(--color-black)' }}>
                        {movie.description}
                    </p>

                    {/* Show Times Selection */}
                    <h3 style={{ fontSize: '1.3rem', marginTop: '2rem', marginBottom: '1rem' }}>
                        Chọn suất chiếu:
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                        {showTimes.map((showTime) => (
                            <button
                                key={showTime.id}
                                onClick={() => handleSelectShowTime(showTime)}
                                style={{
                                    padding: '1.5rem',
                                    border: selectedShowTime?.id === showTime.id ? '3px solid var(--color-gold)' : '2px solid #ddd',
                                    borderRadius: '8px',
                                    backgroundColor: selectedShowTime?.id === showTime.id ? 'var(--color-gold)' : '#fff',
                                    color: selectedShowTime?.id === showTime.id ? '#fff' : 'var(--color-black)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    fontWeight: 'bold',
                                }}
                            >
                                <div>{showTime.cinema}</div>
                                <div style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>{showTime.startTime}</div>
                                <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>🗓️ {showTime.startDate}</div>
                            </button>
                        ))}
                    </div>

                </div>
            </div>

            {/* Seat Selection */}
            {selectedShowTime && (
                <div style={{
                    backgroundColor: '#f9f9f9',
                    borderRadius: '8px',
                    padding: '2rem',
                    marginBottom: '2rem',
                    border: '2px solid #e0e0e0',
                }}>
                    <SeatSelection showTimeId={selectedShowTime.id} />
                </div>
            )}

            {/* Booking Button */}
            {selectedShowTime && selectedSeats.length > 0 && (
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button
                        onClick={handleBooking}
                        disabled={isBooking}
                        style={{
                            padding: '16px 40px',
                            fontSize: '1.2rem',
                            fontWeight: 'bold',
                            backgroundColor: isBooking ? 'var(--color-gray-400)' : 'var(--color-gold)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: isBooking ? 'not-allowed' : 'pointer',
                            transition: 'all 0.3s',
                        }}
                    >
                        {isBooking ? '⏳ Đang xử lý...' : '✅ Đặt Vé Ngay'}
                    </button>
                </div>
            )}
        </div>
    );
};

export const Cart = () => {
    const navigate = useNavigate();
    const { currentBooking, selectedSeats, bookingResult, removeSeat, resetBooking } = useBookingStore();

    if (!currentBooking || selectedSeats.length === 0) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)' }}>🎫 Giỏ Vé Của Tôi</h1>
                <p style={{ marginTop: '2rem', fontSize: '1.2rem', color: 'var(--color-gray-600)' }}>
                    Không có vé nào trong giỏ. 
                </p>
                <button
                    onClick={() => navigate('/products')}
                    style={{
                        marginTop: '2rem',
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-gold)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    Quay lại chọn phim
                </button>
            </div>
        );
    }

    return (
        <div style={{ padding: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--color-gold)', marginBottom: '2rem' }}>
                🎫 Giỏ Vé Của Tôi
            </h1>

            {bookingResult && (
                <div style={{ marginBottom: '1rem', padding: '1rem', borderRadius: '6px', backgroundColor: bookingResult.status === 'PAID' || bookingResult.status === 'CONFIRMED' ? '#d4edda' : '#f8d7da', border: '1px solid', borderColor: bookingResult.status === 'PAID' || bookingResult.status === 'CONFIRMED' ? '#28a745' : '#dc3545' }}>
                    <strong>Trạng thái:</strong> {bookingResult.status} {bookingResult.bookingCode ? `• ${bookingResult.bookingCode}` : ''}
                    {bookingResult.message && <div style={{ marginTop: '0.5rem' }}>{bookingResult.message}</div>}
                </div>
            )}

            <div style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                padding: '2rem',
                border: '2px solid #e0e0e0',
                marginBottom: '2rem',
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '2rem',
                }}>
                    {/* Thông tin vé */}
                    <div>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--color-black)' }}>Thông tin vé</h3>
                        <p style={{ margin: '0.5rem 0' }}><strong>Phim:</strong> {currentBooking.movieTitle}</p>
                        <p style={{ margin: '0.5rem 0' }}><strong>Rạp:</strong> {currentBooking.cinema}</p>
                        <p style={{ margin: '0.5rem 0' }}><strong>Ngày:</strong> {currentBooking.startDate}</p>
                        <p style={{ margin: '0.5rem 0' }}><strong>Giờ:</strong> {currentBooking.startTime}</p>
                        <div style={{ margin: '0.5rem 0' }}>
                            <strong>Ghế:</strong>
                            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {selectedSeats.map((s) => (
                                    <div key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '6px 8px', borderRadius: '6px', background: '#fff', border: '1px solid #ddd' }}>
                                        <span style={{ fontWeight: 'bold' }}>{s}</span>
                                        <button
                                            onClick={() => removeSeat(s)}
                                            title={`Gỡ ghế ${s}`}
                                            style={{
                                                background: 'transparent',
                                                border: 'none',
                                                color: '#dc3545',
                                                cursor: 'pointer',
                                                fontSize: '1.1rem',
                                                lineHeight: 1,
                                                padding: 0,
                                            }}
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Chi tiết giá */}
                    <div>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--color-black)' }}>Chi tiết giá</h3>
                        <p style={{ margin: '0.5rem 0' }}><strong>Số vé:</strong> {selectedSeats.length}</p>
                        <p style={{ margin: '0.5rem 0' }}><strong>Giá vé:</strong> 100.000₫/vé</p>
                        <hr style={{ margin: '1rem 0', borderTop: '2px solid var(--color-gold)' }} />
                        <p style={{ 
                            fontSize: '1.5rem', 
                            fontWeight: 'bold',
                            color: 'var(--color-gold)',
                            margin: '1rem 0 0 0',
                        }}>
                            Tổng cộng: {currentBooking.totalPrice.toLocaleString('vi-VN')}₫
                        </p>
                    </div>
                </div>
            </div>
            {/* Buttons */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end',
                alignItems: 'center',
            }}>
                <button
                    onClick={() => { resetBooking(); navigate('/products'); }}
                    style={{
                        padding: '10px 18px',
                        backgroundColor: '#dc3545',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: 'bold',
                    }}
                >
                    🗑️ Xóa giỏ
                </button>

                <button
                    onClick={() => navigate('/products')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-gray-300)',
                        color: '#000',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    ← Quay lại
                </button>
                <button
                    onClick={() => navigate('/checkout')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-gold)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    Tiến hành xác nhận đặt vé →
                </button>
            </div>
        </div>
    );
};

export const Checkout = () => {
    const navigate = useNavigate();
    const { currentBooking } = useBookingStore();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        address: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!currentBooking) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)' }}>
                    ✅ Xác Nhận Đặt Vé
                </h1>
                <p style={{ marginTop: '2rem', fontSize: '1.2rem', color: 'var(--color-gray-600)' }}>
                    Không có vé nào để xác nhận.
                </p>
            </div>
        );
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleConfirmBooking = async () => {
        if (!formData.fullName || !formData.email || !formData.phoneNumber) {
            alert('Vui lòng điền đầy đủ thông tin');
            return;
        }

        try {
            setIsSubmitting(true);
            // Ghi log event: Confirm booking
            console.log('📝 Event Log: User confirmed booking', {
                timestamp: new Date().toISOString(),
                movieTitle: currentBooking.movieTitle,
                seatNumbers: currentBooking.seatNumbers,
                totalPrice: currentBooking.totalPrice,
                userEmail: formData.email,
            });

            navigate('/payment');
        } catch (err) {
            console.error('Confirm failed:', err);
            alert('Xác nhận thất bại. Vui lòng thử lại');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ padding: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--color-gold)', marginBottom: '2rem' }}>
                ✅ Xác Nhận Đặt Vé
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Thông tin vé */}
                <div style={{
                    backgroundColor: '#f9f9f9',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    border: '2px solid #e0e0e0',
                }}>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>📋 Thông tin vé</h3>
                    <p style={{ margin: '0.8rem 0' }}><strong>Phim:</strong> {currentBooking.movieTitle}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Rạp:</strong> {currentBooking.cinema}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Ngày:</strong> {currentBooking.startDate}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Giờ:</strong> {currentBooking.startTime}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Ghế:</strong> {currentBooking.seatNumbers.join(', ')}</p>
                    <hr style={{ margin: '1.5rem 0', borderTop: '2px solid var(--color-gold)' }} />
                    <p style={{ 
                        fontSize: '1.3rem', 
                        fontWeight: 'bold',
                        color: 'var(--color-gold)',
                        margin: '0',
                    }}>
                        Tổng cộng: {currentBooking.totalPrice.toLocaleString('vi-VN')}₫
                    </p>
                </div>

                {/* Form thông tin */}
                <div style={{
                    backgroundColor: '#f9f9f9',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    border: '2px solid #e0e0e0',
                }}>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>👤 Thông tin khách hàng</h3>
                    
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Họ và tên *</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Nhập họ và tên"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                fontSize: '1rem',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Email *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Nhập email"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                fontSize: '1rem',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Số điện thoại *</label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            placeholder="Nhập số điện thoại"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                fontSize: '1rem',
                                boxSizing: 'border-box',
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Địa chỉ (tùy chọn)</label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder="Nhập địa chỉ"
                            style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                fontSize: '1rem',
                                boxSizing: 'border-box',
                                minHeight: '80px',
                                fontFamily: 'inherit',
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end',
                marginTop: '2rem',
            }}>
                <button
                    onClick={() => navigate('/cart')}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-gray-300)',
                        color: '#000',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    ← Quay lại
                </button>
                <button
                    onClick={handleConfirmBooking}
                    disabled={isSubmitting}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: isSubmitting ? 'var(--color-gray-400)' : 'var(--color-gold)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    {isSubmitting ? '⏳ Đang xử lý...' : 'Tiếp tục thanh toán →'}
                </button>
            </div>
        </div>
    );
};

export const Payment = () => {
    const navigate = useNavigate();
    const { currentBooking, setCurrentBooking, setBookingResult, setShowNotification, resetBooking } = useBookingStore();
    const [paymentMethod, setPaymentMethod] = useState('vnpay');
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    if (!currentBooking) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-gold)' }}>
                    💳 Thanh Toán
                </h1>
                <p style={{ marginTop: '2rem', fontSize: '1.2rem', color: 'var(--color-gray-600)' }}>
                    Không có vé nào để thanh toán.
                </p>
            </div>
        );
    }

    const waitForBookingResult = async (bookingId: number) => {
        for (let attempt = 0; attempt < 10; attempt++) {
            const booking = await bookingApi.getBookingById(bookingId);
            if (booking.status === 'PAID' || booking.status === 'PAYMENT_FAILED') {
                return booking;
            }

            setStatusMessage(`Đang chờ kết quả thanh toán... lần ${attempt + 1}/10`);
            await new Promise((resolve) => setTimeout(resolve, 1500));
        }

        throw new Error('Hết thời gian chờ kết quả thanh toán');
    };

    const handlePayment = async () => {
        try {
            setIsProcessing(true);
            setStatusMessage('Đang gửi yêu cầu thanh toán...');
            
            // Ghi log event: Payment processing
            console.log('💳 Event Log: Payment processing', {
                timestamp: new Date().toISOString(),
                bookingId: currentBooking.id,
                amount: currentBooking.totalPrice,
                paymentMethod: paymentMethod,
                movieTitle: currentBooking.movieTitle,
            });

            // The backend processes the payment asynchronously via RabbitMQ events.
            // We just need to poll the status to see when it finishes.

            const finalBooking = await waitForBookingResult(currentBooking.id!);
            setCurrentBooking({
                ...currentBooking,
                bookingCode: finalBooking.bookingCode,
                paymentMethod,
                status: finalBooking.status,
            });

            // Mock successful payment result
            const bookingResult = {
                id: currentBooking.id || Math.floor(Math.random() * 10000),
                bookingCode: finalBooking.bookingCode || `BK${currentBooking.id}`,
                movieTitle: currentBooking.movieTitle,
                cinema: currentBooking.cinema,
                startTime: currentBooking.startTime,
                startDate: currentBooking.startDate,
                seatNumbers: currentBooking.seatNumbers,
                totalPrice: currentBooking.totalPrice,
                status: finalBooking.status || 'PAYMENT_FAILED',
                message: `Thanh toán thành công qua ${paymentMethod === 'vnpay' ? 'VNPay' : paymentMethod === 'momo' ? 'MoMo' : 'Thẻ ngân hàng'}. Vé sẽ được gửi đến email của bạn.`,
            };

            if (bookingResult.status !== 'PAID') {
                bookingResult.message = 'Thanh toán thất bại. Vui lòng thử lại với phương thức khác.';
            }

            // Ghi log event: Payment success
            console.log('✅ Event Log: Payment success', {
                timestamp: new Date().toISOString(),
                bookingCode: bookingResult.bookingCode,
                status: bookingResult.status,
            });

            setBookingResult(bookingResult);
            setShowNotification(true);
            setStatusMessage(bookingResult.status === 'PAID' ? 'Thanh toán hoàn tất.' : 'Thanh toán thất bại.');

            // Redirect to home after 3 seconds
            setTimeout(() => {
                resetBooking();
                navigate('/');
            }, 3000);
        } catch (err) {
            console.error('Payment failed:', err);
            alert('Thanh toán thất bại. Vui lòng thử lại');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div style={{ padding: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--color-gold)', marginBottom: '2rem' }}>
                💳 Thanh Toán
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Thông tin vé */}
                <div style={{
                    backgroundColor: '#f9f9f9',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    border: '2px solid #e0e0e0',
                }}>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>📋 Thông tin vé</h3>
                    <p style={{ margin: '0.8rem 0' }}><strong>Phim:</strong> {currentBooking.movieTitle}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Rạp:</strong> {currentBooking.cinema}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Ngày:</strong> {currentBooking.startDate}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Giờ:</strong> {currentBooking.startTime}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Ghế:</strong> {currentBooking.seatNumbers.join(', ')}</p>
                    <p style={{ margin: '0.8rem 0' }}><strong>Số vé:</strong> {currentBooking.seatNumbers.length}</p>
                    <hr style={{ margin: '1.5rem 0', borderTop: '2px solid var(--color-gold)' }} />
                    <p style={{ 
                        fontSize: '1.5rem', 
                        fontWeight: 'bold',
                        color: 'var(--color-gold)',
                        margin: '0',
                    }}>
                        Tổng cộng: {currentBooking.totalPrice.toLocaleString('vi-VN')}₫
                    </p>
                </div>

                {/* Hình thức thanh toán */}
                <div style={{
                    backgroundColor: '#f9f9f9',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    border: '2px solid #e0e0e0',
                }}>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>🏦 Chọn hình thức thanh toán</h3>
                    
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', padding: '1rem', border: '2px solid #ddd', borderRadius: '4px', cursor: 'pointer', marginBottom: '1rem', backgroundColor: paymentMethod === 'vnpay' ? '#fff3cd' : '#fff' }}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="vnpay"
                                checked={paymentMethod === 'vnpay'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                style={{ marginRight: '1rem', cursor: 'pointer', width: '20px', height: '20px' }}
                            />
                            <span>💳 VNPay</span>
                        </label>

                        <label style={{ display: 'flex', alignItems: 'center', padding: '1rem', border: '2px solid #ddd', borderRadius: '4px', cursor: 'pointer', marginBottom: '1rem', backgroundColor: paymentMethod === 'momo' ? '#fff3cd' : '#fff' }}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="momo"
                                checked={paymentMethod === 'momo'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                style={{ marginRight: '1rem', cursor: 'pointer', width: '20px', height: '20px' }}
                            />
                            <span>📱 MoMo</span>
                        </label>

                        <label style={{ display: 'flex', alignItems: 'center', padding: '1rem', border: '2px solid #ddd', borderRadius: '4px', cursor: 'pointer', backgroundColor: paymentMethod === 'bank' ? '#fff3cd' : '#fff' }}>
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="bank"
                                checked={paymentMethod === 'bank'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                style={{ marginRight: '1rem', cursor: 'pointer', width: '20px', height: '20px' }}
                            />
                            <span>🏧 Chuyển khoản ngân hàng</span>
                        </label>
                    </div>

                    <div style={{
                        backgroundColor: '#e7f3ff',
                        border: '2px solid #b3d9ff',
                        borderRadius: '4px',
                        padding: '1rem',
                        marginTop: '1rem',
                        color: '#004085',
                        fontSize: '0.9rem',
                    }}>
                        ℹ️ <strong>Lưu ý:</strong> Đây là hệ thống giả lập. Thanh toán sẽ được xử lý tự động.
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end',
                marginTop: '2rem',
            }}>
                {statusMessage && (
                    <div style={{
                        backgroundColor: '#fff8e1',
                        border: '1px solid #f6c343',
                        borderRadius: '4px',
                        padding: '0.75rem 1rem',
                        color: '#8a6d3b',
                        marginRight: 'auto',
                    }}>
                        {statusMessage}
                    </div>
                )}
                <button
                    onClick={() => navigate('/checkout')}
                    disabled={isProcessing}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: 'var(--color-gray-300)',
                        color: '#000',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: isProcessing ? 'not-allowed' : 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    ← Quay lại
                </button>
                <button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    style={{
                        padding: '12px 24px',
                        backgroundColor: isProcessing ? 'var(--color-gray-400)' : 'var(--color-gold)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: isProcessing ? 'not-allowed' : 'pointer',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                    }}
                >
                    {isProcessing ? '⏳ Đang xử lý thanh toán...' : '💳 Thanh toán ngay'}
                </button>
            </div>
        </div>
    );
};

export const Dashboard = () => {
    return (
        <div style={{ padding: '4rem', textAlign: 'center' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--color-error)' }}>⚙️ Quản Trị Hệ Thống</h1>
            <p>Bảng điều khiển dành riêng cho nhân viên rạp chiếu và quản trị viên</p>
        </div>
    );
};
