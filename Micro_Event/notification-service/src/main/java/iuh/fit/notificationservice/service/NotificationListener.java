package iuh.fit.notificationservice.service;

import iuh.fit.notificationservice.dto.PaymentProcessedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Service;

import java.util.function.Consumer;

@Service
public class NotificationListener {

    private static final Logger log = LoggerFactory.getLogger(NotificationListener.class);

    @Bean
    public Consumer<PaymentProcessedEvent> consumePaymentResult() {
        return event -> {
            if ("PAID".equals(event.getStatus())) {
                log.info("📢 THÔNG BÁO: Đặt vé số #{} thành công! Chúc bạn xem phim vui vẻ.", event.getBookingId());
            } else {
                log.error("❌ THÔNG BÁO: Đặt vé số #{} thất bại. Vui lòng thử lại sau.", event.getBookingId());
            }
        };
    }
}
