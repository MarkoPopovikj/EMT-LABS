package finki.ukim.mk.emt_lab.model.projection;

import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;

public interface AccomodationShortProjection {
    Long getId();
    String getName();
    AccommodationCategory getAccomodationCategory();
    Integer getNumRooms();
}
