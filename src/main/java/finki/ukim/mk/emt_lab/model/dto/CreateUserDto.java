package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.enums.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateUserDto(
        @NotBlank(message = "A username is required.")
        String username,

        @NotBlank(message = "A password is required.")
        @Size(min = 6, message = "Password must be at least 6 characters.")
        String password,

        @NotBlank(message = "Please repeat the password.")
        String repeatPassword,

        String name,

        String surname,

        @NotNull(message = "A role is required.")
        Role role
) {
}
