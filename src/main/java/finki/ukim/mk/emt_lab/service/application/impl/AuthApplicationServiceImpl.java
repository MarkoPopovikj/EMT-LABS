package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.model.domain.User;
import finki.ukim.mk.emt_lab.model.dto.LoginDto;
import finki.ukim.mk.emt_lab.model.dto.LoginResponseDto;
import finki.ukim.mk.emt_lab.model.dto.RegisterDto;
import finki.ukim.mk.emt_lab.model.dto.RegisterResponseDto;
import finki.ukim.mk.emt_lab.model.enums.Role;
import finki.ukim.mk.emt_lab.helpers.JwtHelper;
import finki.ukim.mk.emt_lab.service.application.AuthApplicationService;
import finki.ukim.mk.emt_lab.service.domain.UserService;
import org.springframework.stereotype.Service;

@Service
public class AuthApplicationServiceImpl implements AuthApplicationService {

    private final UserService userService;
    private final JwtHelper jwtHelper;

    public AuthApplicationServiceImpl(UserService userService, JwtHelper jwtHelper) {
        this.userService = userService;
        this.jwtHelper = jwtHelper;
    }

    @Override
    public RegisterResponseDto register(RegisterDto dto) {
        User user = userService.register(dto.username(), dto.password(), dto.name(), dto.surname(), Role.ROLE_USER);
        return RegisterResponseDto.from(user);
    }

    @Override
    public LoginResponseDto login(LoginDto dto) {
        User user = userService.login(dto.username(), dto.password());
        return new LoginResponseDto(jwtHelper.generateToken(user));
    }
}
