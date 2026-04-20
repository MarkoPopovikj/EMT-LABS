package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.views.AccomodationView;
import finki.ukim.mk.emt_lab.repository.view.AccomodationViewRepository;
import finki.ukim.mk.emt_lab.service.domain.AccomodationViewService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class AccomodationViewServiceImpl implements AccomodationViewService {

    private final AccomodationViewRepository accomodationViewRepository;

    public AccomodationViewServiceImpl(AccomodationViewRepository accomodationViewRepository) {
        this.accomodationViewRepository = accomodationViewRepository;
    }

    @Override
    public Page<AccomodationView> findAll(Pageable pageable) {
        return this.accomodationViewRepository.findAll(pageable);
    }
}
