package finki.ukim.mk.emt_lab.listener;

import finki.ukim.mk.emt_lab.events.AccommodationNoRoomsEvent;
import finki.ukim.mk.emt_lab.model.domain.ActivityLog;
import finki.ukim.mk.emt_lab.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@Slf4j
@RequiredArgsConstructor
public class AccommodationNoRoomsListener {

    private final ActivityLogRepository activityLogRepository;

    @EventListener
    public void onNoRoomsAvailable(AccommodationNoRoomsEvent event) {
        log.warn("ВНИМАНИЕ: Сместувањето '{}' е целосно зафатено. Нема повеќе слободни соби!", event.accommodationName());

        ActivityLog logEntry = new ActivityLog(event.accommodationName(), LocalDateTime.now(), "FULLY_BOOKED");
        activityLogRepository.save(logEntry);
    }
}
