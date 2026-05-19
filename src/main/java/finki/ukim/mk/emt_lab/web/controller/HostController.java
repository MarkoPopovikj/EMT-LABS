package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateHostDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayHostDto;
import finki.ukim.mk.emt_lab.model.projection.CountryHostStatisticsProjection;
import finki.ukim.mk.emt_lab.service.application.HostApplicationService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hosts")
public class HostController {

    private final HostApplicationService hostApplicationService;

    public HostController(HostApplicationService hostApplicationService) {
        this.hostApplicationService = hostApplicationService;
    }

    @GetMapping
    public List<DisplayHostDto> findAll() {
        return this.hostApplicationService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayHostDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(this.hostApplicationService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayHostDto> create(@RequestBody @Valid CreateHostDto createDto) {
        DisplayHostDto created = this.hostApplicationService.createHost(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayHostDto> update(@PathVariable Long id, @RequestBody @Valid CreateHostDto updateDto) {
        return ResponseEntity.ok(this.hostApplicationService.updateHost(id, updateDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        this.hostApplicationService.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/country/statistics")
    public Page<CountryHostStatisticsProjection> getStatistics(Pageable pageable){
        return this.hostApplicationService.getCountryHostStatistics(pageable);
    }
}
