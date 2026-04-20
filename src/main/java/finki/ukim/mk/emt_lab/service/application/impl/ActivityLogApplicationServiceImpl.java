package finki.ukim.mk.emt_lab.service.application.impl;

import finki.ukim.mk.emt_lab.model.dto.DisplayActivityLogDto;
import finki.ukim.mk.emt_lab.service.application.ActivityLogApplicationService;
import finki.ukim.mk.emt_lab.service.domain.ActivityLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ActivityLogApplicationServiceImpl implements ActivityLogApplicationService {

    private final ActivityLogService activityLogService;

    @Override
    public Page<DisplayActivityLogDto> getAllLogs(Pageable pageable) {
        return activityLogService.findAll(pageable).map(DisplayActivityLogDto::from);
    }
}