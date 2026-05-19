package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.LoginDto;
import finki.ukim.mk.emt_lab.model.dto.LoginResponseDto;
import finki.ukim.mk.emt_lab.model.dto.RegisterDto;

public interface AuthApplicationService {

    LoginResponseDto register(RegisterDto registerDto);

    LoginResponseDto login(LoginDto loginDto);
}
