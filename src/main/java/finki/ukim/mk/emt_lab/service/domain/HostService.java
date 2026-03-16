package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.Host;

public interface HostService {
    Host findById(Long id);

    Host createHost(Host host);
}
