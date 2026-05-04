package iuh.fit.notificationservice.dto;

import java.io.Serializable;

public class PaymentProcessedEvent implements Serializable {
    private Long bookingId;
    private String status;

    public PaymentProcessedEvent() {}

    public PaymentProcessedEvent(Long bookingId, String status) {
        this.bookingId = bookingId;
        this.status = status;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
