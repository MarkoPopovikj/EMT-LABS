package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.enums.AccommodationState;

import java.util.List;

public record DisplayAccomodationDto(
        Long id,
        String name,
        AccommodationCategory accommodationCategory,
        AccommodationState accommodationState,
        Long hostId,
        Integer numRooms
) {
    public static DisplayAccomodationDto from(Accomodation accomodation) {
        return new DisplayAccomodationDto(
                accomodation.getId(),
                accomodation.getName(),
                accomodation.getAccommodationCategory(),
                accomodation.getAccommodationState(),
                accomodation.getHost().getId(),
                accomodation.getNumRooms());
    }

    public static List<DisplayAccomodationDto> from(List<Accomodation> accomodations) {
        return accomodations.stream().map(DisplayAccomodationDto::from).toList();
    }
}
