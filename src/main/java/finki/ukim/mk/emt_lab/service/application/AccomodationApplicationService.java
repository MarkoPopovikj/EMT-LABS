package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.CreateAccomodationDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayAccomodationDto;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.projections.AccomodationExpandedProjection;
import finki.ukim.mk.emt_lab.model.projections.AccomodationShortProjection;
import finki.ukim.mk.emt_lab.model.views.AccomodationView;
import finki.ukim.mk.emt_lab.model.views.CategoryStatisticsView;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface AccomodationApplicationService {

    DisplayAccomodationDto getById(Long id);

    Page<DisplayAccomodationDto> getAll(AccommodationCategory accommodationCategory,
                                        Long hostId,
                                        Long hostCountryId,
                                        Integer numRooms,
                                        Boolean hasAvailableRooms,
                                        Pageable pageable
    );

    DisplayAccomodationDto createAccomodation(CreateAccomodationDto accomodation);

    DisplayAccomodationDto updateAccomodation(Long id, CreateAccomodationDto accomodation);

    void delete(Long id);

    DisplayAccomodationDto markAsRented(Long id);

    Page<AccomodationShortProjection> findAllShortProjections(Pageable pageable);

    Page<AccomodationExpandedProjection> findAllExpandedProjections(Pageable pageable);

    Page<AccomodationView> getDatabaseView(Pageable pageable);

    List<CategoryStatisticsView> getMaterializedViewStatistics();
}
