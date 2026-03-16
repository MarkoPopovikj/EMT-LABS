package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.domain.Country;
import jakarta.validation.constraints.NotBlank;

public record CreateCountryDto(
        @NotBlank(message = "A name is required.")
        String name,

        @NotBlank(message = "A continent is required.")
        String continent
) {

    public Country toCountry() {
        return new Country(name, continent);
    }
}
