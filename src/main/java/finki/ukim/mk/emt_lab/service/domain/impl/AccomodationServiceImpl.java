package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import finki.ukim.mk.emt_lab.repository.AccomodationRepository;
import finki.ukim.mk.emt_lab.service.domain.AccomodationService;
import finki.ukim.mk.emt_lab.service.domain.HostService;
import jakarta.persistence.EntityNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
public class AccomodationServiceImpl implements AccomodationService {

    private final AccomodationRepository accomodationRepository;

    public AccomodationServiceImpl(AccomodationRepository accomodationRepository) {
        this.accomodationRepository = accomodationRepository;
    }

    @Override
    public Accomodation findById(Long id) {
        return this.accomodationRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Accomodation with id " + id + " not found!"));
    }

    @Override
    public List<Accomodation> findAll() {
        return this.accomodationRepository.findAll();
    }

    @Override
    public Accomodation createOrUpdate(Accomodation accomodation) {
        return this.accomodationRepository.save(accomodation);
    }

    @Override
    public void delete(Accomodation accomodation) {
        this.accomodationRepository.delete(accomodation);
    }

    @Override
    public Accomodation markAsRented(Long id) {
        Accomodation accomodation = this.findById(id);

        if (accomodation.getNumRooms() > 0) {
            accomodation.setNumRooms(accomodation.getNumRooms() - 1);
        } else {
            throw new IllegalArgumentException("Nema povekje slobodni sobi za ova smestuvanje!");
        }

        return this.accomodationRepository.save(accomodation);
    }
}
