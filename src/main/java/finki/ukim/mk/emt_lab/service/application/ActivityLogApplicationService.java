package finki.ukim.mk.emt_lab.service.application;

import finki.ukim.mk.emt_lab.model.dto.DisplayActivityLogDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ActivityLogApplicationService {
    Page<DisplayActivityLogDto> getAllLogs(Pageable pageable);
}