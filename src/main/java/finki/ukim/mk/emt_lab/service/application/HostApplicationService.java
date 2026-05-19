package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.CreateHostDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayHostDto;
import finki.ukim.mk.emt_lab.model.projection.CountryHostStatisticsProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface HostApplicationService {

    List<DisplayHostDto> findAll();

    DisplayHostDto getById(Long id);

    DisplayHostDto createHost(CreateHostDto displayHostDto);

    DisplayHostDto updateHost(Long id, CreateHostDto dto);

    void delete(Long id);

    Page<CountryHostStatisticsProjection> getCountryHostStatistics(Pageable pageable);

}
