package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.enums.AccommodationState;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record CreateAccomodationDto(
        @NotBlank(message = "A name is required.")
        String name,

        @NotBlank(message = "A category is required.")
        AccommodationCategory accommodationCategory,

        @NotBlank(message = "A state is required.")
        AccommodationState accommodationState,

        @NotBlank(message = "A host is required.")
        Long hostId,

        @NotBlank(message = "Number of rooms is required.")
        @Min(value = 0, message = "Number of rooms must be positive")
        Integer numRooms
) {
    public Accomodation toAccomodation(Host host) {
        return new Accomodation(name, accommodationCategory, accommodationState, host, numRooms);
    }
}
