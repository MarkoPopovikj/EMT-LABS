package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.domain.User;
import finki.ukim.mk.emt_lab.model.enums.Role;

public record RegisterResponseDto(
        String username,
        String name,
        String surname,
        Role role
) {
    public static RegisterResponseDto from(User user) {
        return new RegisterResponseDto(user.getUsername(), user.getName(), user.getSurname(), user.getRole());
    }
}
