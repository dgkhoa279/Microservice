package microservice.boostore.userservice.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import microservice.bookstore.common.dto.ApiResponse;
import microservice.boostore.userservice.dto.AuthResponse;
import microservice.boostore.userservice.dto.LoginRequest;
import microservice.boostore.userservice.dto.RegisterRequest;
import microservice.boostore.userservice.dto.UserProfileResponse;
import microservice.boostore.userservice.service.AuthService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ApiResponse<String> register(@Valid @RequestBody RegisterRequest request) {
        return ApiResponse.success(authService.register(request));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ApiResponse.success(authService.login(request));
    }

    @PostMapping("/logout")
    public ApiResponse<String> logout() {
        return ApiResponse.success(authService.logout());
    }

    @GetMapping("/me")
    public ApiResponse<UserProfileResponse> getCurrentUser(Authentication authentication) {
        return ApiResponse.success(authService.getCurrentUserProfile(authentication.getName()));
    }
}
