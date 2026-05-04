package com.example.booking.service;

import com.example.booking.dto.BookingRequest;
import com.example.booking.dto.BookingResponse;
import com.example.booking.entity.Booking;
import com.example.booking.event.BookingCreatedEvent;
import com.example.booking.event.BookingEventPublisher;
import com.example.booking.event.PaymentProcessedEvent;
import com.example.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.function.Consumer;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BookingEventPublisher eventPublisher;

    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        // Simple logic: $50 per seat
        double pricePerSeat = 50.0;
        double totalPrice = request.getNumberOfSeats() * pricePerSeat;

        Booking booking = Booking.builder()
                .movieName(request.getMovieName())
                .numberOfSeats(request.getNumberOfSeats())
                .totalPrice(totalPrice)
                .status("CREATED")
                .build();

        booking = bookingRepository.save(booking);

        // Immediately publish event for Lab 6
        BookingCreatedEvent event = BookingCreatedEvent.builder()
                .bookingId(booking.getId())
                .movieName(booking.getMovieName())
                .numberOfSeats(booking.getNumberOfSeats())
                .totalPrice(booking.getTotalPrice())
                .build();

        eventPublisher.publishBookingCreated(event);
        log.info("Created booking {} and published event", booking.getId());

        return mapToResponse(booking);
    }

    @Transactional(readOnly = true)
    public BookingResponse getBookingById(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + bookingId));
        return mapToResponse(booking);
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Bean
    public Consumer<PaymentProcessedEvent> paymentResultConsumer() {
        return event -> {
            Booking booking = bookingRepository.findById(event.getBookingId())
                    .orElseThrow(() -> new RuntimeException("Booking not found with id: " + event.getBookingId()));

            booking.setStatus(event.getStatus());
            bookingRepository.save(booking);
            log.info("Updated booking {} to status {}", booking.getId(), booking.getStatus());
        };
    }

    private BookingResponse mapToResponse(Booking booking) {
        return BookingResponse.builder()
                .id(booking.getId())
                .movieName(booking.getMovieName())
                .numberOfSeats(booking.getNumberOfSeats())
                .totalPrice(booking.getTotalPrice())
                .status(booking.getStatus())
                .build();
    }
}
