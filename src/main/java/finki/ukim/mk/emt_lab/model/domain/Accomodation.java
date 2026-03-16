package finki.ukim.mk.emt_lab.model.domain;

import finki.ukim.mk.emt_lab.model.common.BaseAuditableEntity;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.enums.AccommodationState;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Entity
@NoArgsConstructor
public class Accomodation extends BaseAuditableEntity {

    private String name;

    @Enumerated(EnumType.STRING)
    private AccommodationCategory accommodationCategory;

    @Enumerated(EnumType.STRING)
    private AccommodationState accommodationState;

    @ManyToOne(fetch = FetchType.LAZY)
    private Host host;

    private Integer numRooms;

    public Accomodation(String name, AccommodationCategory accommodationCategory, AccommodationState accommodationState, Host host, Integer numRooms) {
        this.name = name;
        this.accommodationCategory = accommodationCategory;
        this.accommodationState = accommodationState;
        this.host = host;
        this.numRooms = numRooms;
    }
}
