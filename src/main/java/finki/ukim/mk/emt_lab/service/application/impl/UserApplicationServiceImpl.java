package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.model.dto.CreateUserDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayUserDto;
import finki.ukim.mk.emt_lab.model.dto.UpdateUserDto;
import finki.ukim.mk.emt_lab.service.application.UserApplicationService;
import finki.ukim.mk.emt_lab.service.domain.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class UserApplicationServiceImpl implements UserApplicationService {

    private final UserService userService;

    public UserApplicationServiceImpl(UserService userService) {
        this.userService = userService;
    }

    @Override
    public List<DisplayUserDto> findAll() {
        return DisplayUserDto.from(this.userService.findAll());
    }

    @Override
    public DisplayUserDto getById(Long id) {
        return DisplayUserDto.from(this.userService.findById(id));
    }

    @Override
    public DisplayUserDto create(CreateUserDto dto) {
        return DisplayUserDto.from(
                this.userService.create(
                        dto.username(),
                        dto.password(),
                        dto.repeatPassword(),
                        dto.name(),
                        dto.surname(),
                        dto.role()
                )
        );
    }

    @Override
    public DisplayUserDto update(Long id, UpdateUserDto dto) {
        return DisplayUserDto.from(
                this.userService.update(id, dto.name(), dto.surname(), dto.password(), dto.role())
        );
    }

    @Override
    public void delete(Long id) {
        this.userService.deleteById(id);
    }
}
