package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.CreateHostDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayHostDto;

public interface HostApplicationService {

    DisplayHostDto getById(Long id);

    DisplayHostDto createHost(CreateHostDto displayHostDto);

}
