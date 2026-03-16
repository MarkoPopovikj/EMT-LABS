package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;

import java.util.List;

public interface AccomodationService {

    Accomodation findById(Long id);

    List<Accomodation> findAll();

    Accomodation createOrUpdate(Accomodation accomodation);

    void delete(Accomodation accomodation);

    Accomodation markAsRented(Long id);

}
