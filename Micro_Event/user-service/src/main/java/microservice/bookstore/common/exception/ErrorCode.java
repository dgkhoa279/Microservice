package microservice.bookstore.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    USERNAME_EXISTED(400, "Username already exists"),
    EMAIL_EXISTED(400, "Email already exists"),
    INVALID_CREDENTIALS(401, "Invalid username or password"),
    USER_NOT_FOUND(404, "User not found"),
    TOKEN_INVALID(401, "Token is invalid"),
    ACCESS_DENIED(403, "Access denied"),
    VALIDATION_ERROR(400, "Validation failed"),
    INTERNAL_SERVER_ERROR(500, "Internal server error");

    private final int code;
    private final String message;
}
