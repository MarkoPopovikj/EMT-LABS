package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.views.AccomodationView;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AccomodationViewService {
    Page<AccomodationView> findAll(Pageable pageable);
}
