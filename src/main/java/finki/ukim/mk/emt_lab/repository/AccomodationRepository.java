package finki.ukim.mk.emt_lab.repository;

import finki.ukim.mk.emt_lab.model.domain.Accomodation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AccomodationRepository extends JpaRepository<Accomodation, Long> {
}
