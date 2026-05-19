package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.projection.CountryHostStatisticsProjection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface HostService {
    List<Host> findAll();

    Host findById(Long id);

    Host createHost(Host host);

    Host updateHost(Long id, Host host);

    void deleteHost(Long id);

    Page<CountryHostStatisticsProjection> getCountryHostStatistics(Pageable pageable);
}
