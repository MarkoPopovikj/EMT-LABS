package finki.ukim.mk.emt_lab.model.dto;

import finki.ukim.mk.emt_lab.model.domain.ActivityLog;

import java.time.LocalDateTime;

public record DisplayActivityLogDto(
        Long id,
        String accommodationName,
        LocalDateTime eventTime,
        String eventType
) {
    public static DisplayActivityLogDto from(ActivityLog activityLog) {
        return new DisplayActivityLogDto(
                activityLog.getId(),
                activityLog.getAccommodationName(),
                activityLog.getEventTime(),
                activityLog.getEventType()
        );
    }
}