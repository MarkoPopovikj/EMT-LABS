package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.DisplayActivityLogDto;
import finki.ukim.mk.emt_lab.service.application.ActivityLogApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/logs")
@RequiredArgsConstructor
public class ActivityLogController {

    private final ActivityLogApplicationService activityLogApplicationService;

    @GetMapping
    public Page<DisplayActivityLogDto> getLogs(
            @PageableDefault(sort = "eventTime", direction = Sort.Direction.DESC) Pageable pageable) {
        return activityLogApplicationService.getAllLogs(pageable);
    }
}