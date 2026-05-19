package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.enums.Role;

public record UpdateUserDto(
        String name,
        String surname,
        String password,
        Role role
) {
}
