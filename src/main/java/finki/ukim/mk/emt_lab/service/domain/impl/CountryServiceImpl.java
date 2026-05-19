package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.domain.Country;
import finki.ukim.mk.emt_lab.repository.CountryRepository;
import finki.ukim.mk.emt_lab.service.domain.CountryService;
import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class CountryServiceImpl implements CountryService {

    private final CountryRepository countryRepository;

    public CountryServiceImpl(CountryRepository countryRepository) {
        this.countryRepository = countryRepository;
    }

    @Override
    public List<Country> findAll() {
        return this.countryRepository.findAll();
    }

    @Override
    public Country findById(Long id) {
        return this.countryRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Country with id " + id + " not found"));
    }

    @Override
    public Country createCountry(Country country) {
        return this.countryRepository.save(country);
    }

    @Override
    public Country updateCountry(Long id, Country country) {
        Country existing = findById(id);
        existing.setName(country.getName());
        existing.setContinent(country.getContinent());
        return this.countryRepository.save(existing);
    }

    @Override
    public void deleteCountry(Long id) {
        this.countryRepository.deleteById(id);
    }
}
