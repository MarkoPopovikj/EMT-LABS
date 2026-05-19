package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.model.domain.Country;
import finki.ukim.mk.emt_lab.model.dto.CreateCountryDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayCountryDto;
import finki.ukim.mk.emt_lab.service.application.CountryApplicationService;
import finki.ukim.mk.emt_lab.service.domain.CountryService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class CountryApplicationServiceImpl implements CountryApplicationService {

    private final CountryService countryService;

    public CountryApplicationServiceImpl(CountryService countryService) {
        this.countryService = countryService;
    }

    @Override
    public List<DisplayCountryDto> findAll() {
        return DisplayCountryDto.from(this.countryService.findAll());
    }

    @Override
    public DisplayCountryDto getById(Long id) {
        return DisplayCountryDto.from(countryService.findById(id));
    }

    @Override
    public DisplayCountryDto createCountry(CreateCountryDto createCountryDto) {
        Country country = createCountryDto.toCountry();
        return DisplayCountryDto.from(this.countryService.createCountry(country));
    }

    @Override
    public DisplayCountryDto updateCountry(Long id, CreateCountryDto dto) {
        Country updated = dto.toCountry();
        return DisplayCountryDto.from(this.countryService.updateCountry(id, updated));
    }

    @Override
    public void delete(Long id) {
        this.countryService.deleteCountry(id);
    }
}
