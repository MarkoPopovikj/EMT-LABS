package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.events.AccommodationNoRoomsEvent;
import finki.ukim.mk.emt_lab.events.AccommodationRentedEvent;
import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.dto.CreateAccomodationDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayAccomodationDto;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.projections.AccomodationExpandedProjection;
import finki.ukim.mk.emt_lab.model.projections.AccomodationShortProjection;
import finki.ukim.mk.emt_lab.model.views.AccomodationView;
import finki.ukim.mk.emt_lab.model.views.CategoryStatisticsView;
import finki.ukim.mk.emt_lab.service.application.AccomodationApplicationService;
import finki.ukim.mk.emt_lab.service.domain.AccomodationService;
import finki.ukim.mk.emt_lab.service.domain.AccomodationViewService;
import finki.ukim.mk.emt_lab.service.domain.CategoryStatisticsService;
import finki.ukim.mk.emt_lab.service.domain.HostService;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class AccommodationApplicationServiceImpl implements AccomodationApplicationService {

    private final AccomodationService accomodationService;
    private final AccomodationViewService accomodationViewService;
    private final CategoryStatisticsService categoryStatisticsService;
    private final HostService hostService;

    private final ApplicationEventPublisher eventPublisher;

    public AccommodationApplicationServiceImpl(AccomodationService accomodationService, AccomodationViewService accomodationViewService, CategoryStatisticsService categoryStatisticsService, HostService hostService, ApplicationEventPublisher eventPublisher) {
        this.accomodationService = accomodationService;
        this.accomodationViewService = accomodationViewService;
        this.categoryStatisticsService = categoryStatisticsService;
        this.hostService = hostService;
        this.eventPublisher = eventPublisher;
    }

    @Override
    public DisplayAccomodationDto getById(Long id) {
        return DisplayAccomodationDto.from(this.accomodationService.findById(id));
    }

    @Override
    public Page<DisplayAccomodationDto> getAll( AccommodationCategory accommodationCategory,
                                                Long hostId,
                                                Long hostCountryId,
                                                Integer numRooms,
                                                Boolean hasAvailableRooms,
                                                Pageable pageable) {
        return accomodationService.findAll(
                accommodationCategory,
                hostId,
                hostCountryId,
                numRooms,
                hasAvailableRooms,
                pageable)
                .map(DisplayAccomodationDto::from);
    }

    @Override
    public DisplayAccomodationDto createAccomodation(CreateAccomodationDto createAccomodationDto) {
        Host host = this.hostService.findById(createAccomodationDto.hostId());
        Accomodation accomodation = createAccomodationDto.toAccomodation(host);
        return DisplayAccomodationDto.from(this.accomodationService.createOrUpdate(accomodation));
    }

    @Override
    public DisplayAccomodationDto updateAccomodation(Long id, CreateAccomodationDto createAccomodationDto) {
        Accomodation accomodationToUpdate = this.accomodationService.findById(id);
        Host host = this.hostService.findById(createAccomodationDto.hostId());

        accomodationToUpdate.setName(createAccomodationDto.name());
        accomodationToUpdate.setHost(host);
        accomodationToUpdate.setAccommodationCategory(createAccomodationDto.accommodationCategory());
        accomodationToUpdate.setAccommodationState(createAccomodationDto.accommodationState());

        return DisplayAccomodationDto.from(this.accomodationService.createOrUpdate(accomodationToUpdate));
    }

    @Override
    public void delete(Long id) {
        Accomodation accomodationToDelete = this.accomodationService.findById(id);
        this.accomodationService.delete(accomodationToDelete);
    }

    @Override
    @Transactional
    public DisplayAccomodationDto markAsRented(Long id) {
        Accomodation accomodation = this.accomodationService.markAsRented(id);
        this.eventPublisher.publishEvent(new AccommodationRentedEvent(
                accomodation.getId(),
                accomodation.getName(),
                accomodation.getNumRooms()
        ));

        if (accomodation.getNumRooms() == 0) {
            this.eventPublisher.publishEvent(new AccommodationNoRoomsEvent(
                    accomodation.getId(),
                    accomodation.getName()
            ));
        }

        return DisplayAccomodationDto.from(accomodation);
    }

    @Override
    public Page<AccomodationShortProjection> findAllShortProjections(Pageable pageable) {
        return this.accomodationService.findAllShortProjections(pageable);
    }

    @Override
    public Page<AccomodationExpandedProjection> findAllExpandedProjections(Pageable pageable) {
        return this.accomodationService.findAllExpandedProjections(pageable);
    }

    @Override
    public Page<AccomodationView> getDatabaseView(Pageable pageable) {
        return this.accomodationViewService.findAll(pageable);
    }

    @Override
    public List<CategoryStatisticsView> getMaterializedViewStatistics() {
        return this.categoryStatisticsService.findAll();
    }
}
