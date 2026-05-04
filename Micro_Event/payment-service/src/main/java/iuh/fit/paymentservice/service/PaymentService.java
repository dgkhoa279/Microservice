package iuh.fit.paymentservice.service;

import iuh.fit.paymentservice.dto.BookingCreatedEvent;
import iuh.fit.paymentservice.dto.PaymentProcessedEvent;
import iuh.fit.paymentservice.entity.Payment;
import iuh.fit.paymentservice.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;

import java.util.Random;
import java.util.function.Function;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final Random random = new Random();

    @Bean
    public Function<BookingCreatedEvent, PaymentProcessedEvent> processPayment() {
        return event -> {
            boolean isSuccess = random.nextBoolean();
            String status = isSuccess ? "PAID" : "PAYMENT_FAILED";

            Payment payment = Payment.builder()
                    .bookingId(event.getBookingId())
                    .amount(event.getTotalPrice())
                    .status(status)
                    .build();

            paymentRepository.save(payment);
            log.info("Processed payment for booking {} with status {}", event.getBookingId(), status);

            return PaymentProcessedEvent.builder()
                    .bookingId(event.getBookingId())
                    .status(status)
                    .build();
        };
    }
}
