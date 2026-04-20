package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.ActivityLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ActivityLogService {
    Page<ActivityLog> findAll(Pageable pageable);
}