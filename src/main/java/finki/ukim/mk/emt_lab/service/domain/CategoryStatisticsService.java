package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.views.CategoryStatisticsView;

import java.util.List;

public interface CategoryStatisticsService {
    List<CategoryStatisticsView> findAll();
}
