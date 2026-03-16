package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.repository.HostRepository;
import finki.ukim.mk.emt_lab.service.domain.HostService;
import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class HostServiceImpl implements HostService {

    private final HostRepository hostRepository;

    public HostServiceImpl(HostRepository hostRepository) {
        this.hostRepository = hostRepository;
    }

    @Override
    public Host findById(Long id) {
        return this.hostRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Host with id " + id + " not found"));
    }

    @Override
    public Host createHost(Host host) {
        return this.hostRepository.save(host);
    }
}
