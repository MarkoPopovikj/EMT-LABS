package finki.ukim.mk.emt_lab.jobs;

import finki.ukim.mk.emt_lab.repository.view.CategoryStatisticsRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Slf4j
@RequiredArgsConstructor
public class MaterializedViewRefresher {
    private final CategoryStatisticsRepository categoryStatisticsRepository;

    @Scheduled(cron = "0 * * * * *")
    @Transactional
    public void refreshMaterializedView(){
        log.info("Refreshing accomodation_stats_mview...");
        categoryStatisticsRepository.refresh();
        log.info("Finished refresh for accomodation_stats_mview.");
    }
}
