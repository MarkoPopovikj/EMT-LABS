package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.model.domain.Country;
import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.dto.CreateHostDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayHostDto;
import finki.ukim.mk.emt_lab.service.application.HostApplicationService;
import finki.ukim.mk.emt_lab.service.domain.CountryService;
import finki.ukim.mk.emt_lab.service.domain.HostService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class HostApplicationServiceImpl implements HostApplicationService {

    private final HostService hostService;
    private final CountryService countryService;

    public HostApplicationServiceImpl(HostService hostService, CountryService countryService) {
        this.hostService = hostService;
        this.countryService = countryService;
    }

    @Override
    public DisplayHostDto getById(Long id) {
        return null;
    }

    @Override
    public DisplayHostDto createHost(CreateHostDto displayHostDto) {
        Country country = this.countryService.findById(displayHostDto.countryId());
        Host host = displayHostDto.toHost(country);

        return DisplayHostDto.from(this.hostService.createHost(host));
    }
}
