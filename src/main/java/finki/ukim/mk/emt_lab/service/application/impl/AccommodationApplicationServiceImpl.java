package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.dto.CreateAccomodationDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayAccomodationDto;
import finki.ukim.mk.emt_lab.service.application.AccomodationApplicationService;
import finki.ukim.mk.emt_lab.service.domain.AccomodationService;
import finki.ukim.mk.emt_lab.service.domain.HostService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class AccommodationApplicationServiceImpl implements AccomodationApplicationService {

    private final AccomodationService accomodationService;
    private final HostService hostService;

    public AccommodationApplicationServiceImpl(AccomodationService accomodationService, HostService hostService) {
        this.accomodationService = accomodationService;
        this.hostService = hostService;
    }

    @Override
    public DisplayAccomodationDto getById(Long id) {
        return DisplayAccomodationDto.from(this.accomodationService.findById(id));
    }

    @Override
    public List<DisplayAccomodationDto> getAll() {
        return DisplayAccomodationDto.from(this.accomodationService.findAll());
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
    public DisplayAccomodationDto markAsRented(Long id) {
        Accomodation accomodation = this.accomodationService.markAsRented(id);
        return DisplayAccomodationDto.from(accomodation);
    }
}
