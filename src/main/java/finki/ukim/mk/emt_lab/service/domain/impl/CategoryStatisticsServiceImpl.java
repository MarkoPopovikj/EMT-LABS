package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.views.CategoryStatisticsView;
import finki.ukim.mk.emt_lab.repository.view.CategoryStatisticsRepository;
import finki.ukim.mk.emt_lab.service.domain.CategoryStatisticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryStatisticsServiceImpl implements CategoryStatisticsService {
    private final CategoryStatisticsRepository categoryStatisticsRepository;

    @Override
    public List<CategoryStatisticsView> findAll() {
        return categoryStatisticsRepository.findAll();
    }
}
