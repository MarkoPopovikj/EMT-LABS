package finki.ukim.mk.emt_lab.repository.view;

import finki.ukim.mk.emt_lab.model.views.CategoryStatisticsView;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

public interface CategoryStatisticsRepository extends JpaRepository<CategoryStatisticsView, Long> {

    @Modifying
    @Transactional
    @Query(value = "refresh materialized view accomodation_stats_mview", nativeQuery = true)
    void refresh();
}
