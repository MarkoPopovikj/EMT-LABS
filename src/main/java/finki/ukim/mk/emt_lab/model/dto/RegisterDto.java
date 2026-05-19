package finki.ukim.mk.emt_lab.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterDto(
        @NotBlank(message = "A name is required.")
        String name,

        @NotBlank(message = "A surname is required.")
        String surname,

        @NotBlank(message = "A username is required.")
        String username,

        @NotBlank(message = "A password is required.")
        @Size(min = 6, message = "Password must be at least 6 characters long.")
        String password,

        @NotBlank(message = "Repeat password is required.")
        String repeatPassword
) {
}
