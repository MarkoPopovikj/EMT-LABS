package finki.ukim.mk.emt_lab.model.views;

import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import jakarta.persistence.*;
import lombok.Getter;
import org.hibernate.annotations.Immutable;

@Entity
@Getter
@Immutable
@Table(name = "accomodation_view")
public class AccomodationView {
    @Id
    private Long id;

    private String name;

    @Enumerated(EnumType.STRING)
    private AccommodationCategory accommodationCategory;

    private Integer numRooms;

    private String hostFullName;

    private String countryName;
}
