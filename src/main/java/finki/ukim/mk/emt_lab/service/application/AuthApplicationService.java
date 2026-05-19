package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.LoginDto;
import finki.ukim.mk.emt_lab.model.dto.LoginResponseDto;
import finki.ukim.mk.emt_lab.model.dto.RegisterDto;
import finki.ukim.mk.emt_lab.model.dto.RegisterResponseDto;

public interface AuthApplicationService {

    RegisterResponseDto register(RegisterDto registerDto);

    LoginResponseDto login(LoginDto loginDto);
}
