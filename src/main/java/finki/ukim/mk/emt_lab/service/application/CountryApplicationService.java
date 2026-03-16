package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.CreateCountryDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayCountryDto;

public interface CountryApplicationService {

    DisplayCountryDto getById(Long id);

    DisplayCountryDto createCountry(CreateCountryDto createCountryDto);
}
