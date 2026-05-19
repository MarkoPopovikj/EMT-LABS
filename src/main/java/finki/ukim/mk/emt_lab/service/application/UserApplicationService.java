package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.CreateUserDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayUserDto;
import finki.ukim.mk.emt_lab.model.dto.UpdateUserDto;

import java.util.List;

public interface UserApplicationService {

    List<DisplayUserDto> findAll();

    DisplayUserDto getById(Long id);

    DisplayUserDto create(CreateUserDto dto);

    DisplayUserDto update(Long id, UpdateUserDto dto);

    void delete(Long id);
}
