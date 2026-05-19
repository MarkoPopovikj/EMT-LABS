package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.LoginDto;
import finki.ukim.mk.emt_lab.model.dto.LoginResponseDto;
import finki.ukim.mk.emt_lab.model.dto.RegisterDto;
import finki.ukim.mk.emt_lab.service.application.AuthApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthApplicationService authApplicationService;

    public AuthController(AuthApplicationService authApplicationService) {
        this.authApplicationService = authApplicationService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@RequestBody @Valid LoginDto dto) {
        return ResponseEntity.ok(authApplicationService.login(dto));
    }

    @PostMapping("/register")
    public ResponseEntity<LoginResponseDto> register(@RequestBody @Valid RegisterDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authApplicationService.register(dto));
    }
}
