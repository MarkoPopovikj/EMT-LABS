package finki.ukim.mk.emt_lab.listeners;

import finki.ukim.mk.emt_lab.events.AccommodationRentedEvent;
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
public class AccommodationEventListener {

    private final ActivityLogRepository activityLogRepository;

    @EventListener
    public void onAccommodationRented(AccommodationRentedEvent event) {
        log.info("Event: Accommodation {} was rented. Remaining rooms: {}", event.accommodationName(), event.remainingRooms());

        ActivityLog logEntry = new ActivityLog(event.accommodationName(), LocalDateTime.now(), "RENTED");
        activityLogRepository.save(logEntry);

        if (event.remainingRooms() == 0) {
            log.warn("WARNING: Accommodation {} is no longer available (0 rooms)!", event.accommodationName());
            ActivityLog unavailableLog = new ActivityLog(event.accommodationName(), LocalDateTime.now(), "UNAVAILABLE");
            activityLogRepository.save(unavailableLog);
        }
    }
}