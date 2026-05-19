package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.CreateCountryDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayCountryDto;

import java.util.List;

public interface CountryApplicationService {

    List<DisplayCountryDto> findAll();

    DisplayCountryDto getById(Long id);

    DisplayCountryDto createCountry(CreateCountryDto createCountryDto);
}
