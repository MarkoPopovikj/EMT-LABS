package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.domain.Host;
import finki.ukim.mk.emt_lab.model.projection.CountryHostStatisticsProjection;
import finki.ukim.mk.emt_lab.repository.HostRepository;
import finki.ukim.mk.emt_lab.service.domain.HostService;
import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class HostServiceImpl implements HostService {

    private final HostRepository hostRepository;

    public HostServiceImpl(HostRepository hostRepository) {
        this.hostRepository = hostRepository;
    }

    @Override
    public List<Host> findAll() {
        return this.hostRepository.findAll();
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

    @Override
    public Host updateHost(Long id, Host host) {
        Host existing = findById(id);
        existing.setName(host.getName());
        existing.setSurname(host.getSurname());
        existing.setCountry(host.getCountry());
        return this.hostRepository.save(existing);
    }

    @Override
    public void deleteHost(Long id) {
        this.hostRepository.deleteById(id);
    }

    @Override
    public Page<CountryHostStatisticsProjection> getCountryHostStatistics(Pageable pageable) {
        return this.hostRepository.findAllCountryHostStatisticsProjection(pageable);
    }
}
