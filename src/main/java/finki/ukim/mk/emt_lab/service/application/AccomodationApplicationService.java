package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.model.dto.CreateAccomodationDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayAccomodationDto;

import java.util.List;

public interface AccomodationApplicationService {

    DisplayAccomodationDto getById(Long id);

    List<DisplayAccomodationDto> getAll();

    DisplayAccomodationDto createAccomodation(CreateAccomodationDto accomodation);

    DisplayAccomodationDto updateAccomodation(Long id, CreateAccomodationDto accomodation);

    void delete(Long id);

    DisplayAccomodationDto markAsRented(Long id);
}
