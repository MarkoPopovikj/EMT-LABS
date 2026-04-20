package finki.ukim.mk.emt_lab.repository.view;

import finki.ukim.mk.emt_lab.model.views.AccomodationView;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AccomodationViewRepository extends JpaRepository<AccomodationView, Long> {
}
