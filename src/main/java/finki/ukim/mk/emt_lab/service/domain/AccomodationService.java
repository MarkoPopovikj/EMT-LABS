package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.projections.AccomodationExpandedProjection;
import finki.ukim.mk.emt_lab.model.projections.AccomodationShortProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface AccomodationService {

    Accomodation findById(Long id);

    Page<Accomodation> findAll(
            AccommodationCategory accommodationCategory,
            Long hostId,
            Long hostCountryId,
            Integer numRooms,
            Boolean hasAvailableRooms,
            Pageable pageable
    );

    Accomodation createOrUpdate(Accomodation accomodation);

    void delete(Accomodation accomodation);

    Accomodation markAsRented(Long id);

    Page<AccomodationShortProjection> findAllShortProjections(Pageable pageable);

    Page<AccomodationExpandedProjection> findAllExpandedProjections(Pageable pageable);

}
