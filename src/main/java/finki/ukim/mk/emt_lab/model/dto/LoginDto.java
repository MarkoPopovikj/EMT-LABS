package finki.ukim.mk.emt_lab.model.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginDto(
        @NotBlank(message = "A username is required.")
        String username,

        @NotBlank(message = "A password is required.")
        String password
) {
}
