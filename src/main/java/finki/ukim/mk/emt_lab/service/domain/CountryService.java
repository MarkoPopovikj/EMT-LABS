package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.Country;

public interface CountryService {

    Country findById(Long id);

    Country createCountry(Country country);
}
