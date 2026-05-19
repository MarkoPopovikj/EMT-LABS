package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateAccomodationDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayAccomodationDto;
import finki.ukim.mk.emt_lab.model.enums.AccommodationCategory;
import finki.ukim.mk.emt_lab.model.projection.AccomodationExpandedProjection;
import finki.ukim.mk.emt_lab.model.projection.AccomodationShortProjection;
import finki.ukim.mk.emt_lab.model.views.AccomodationView;
import finki.ukim.mk.emt_lab.model.views.CategoryStatisticsView;
import finki.ukim.mk.emt_lab.service.application.AccomodationApplicationService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/accommodations")
public class AccommodationController {

    private final AccomodationApplicationService accomodationApplicationService;

    public AccommodationController(AccomodationApplicationService accomodationApplicationService) {
        this.accomodationApplicationService = accomodationApplicationService;
    }

    @GetMapping
    public Page<DisplayAccomodationDto> getAll(@RequestParam(required = false) AccommodationCategory accommodationCategory,
                                               @RequestParam(required = false) Long hostId,
                                               @RequestParam(required = false) Long hostCountryId,
                                               @RequestParam(required = false) Integer numRooms,
                                               @RequestParam(required = false) Boolean hasAvailableRooms,
                                               Pageable pageable) {
        return this.accomodationApplicationService.getAll(
                accommodationCategory,
                hostId,
                hostCountryId,
                numRooms,
                hasAvailableRooms,
                pageable
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayAccomodationDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(this.accomodationApplicationService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayAccomodationDto> create(@RequestBody @Valid CreateAccomodationDto createDto) {
        DisplayAccomodationDto created = this.accomodationApplicationService.createAccomodation(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayAccomodationDto> update(
            @PathVariable Long id,
            @RequestBody @Valid CreateAccomodationDto updateDto) {
        return ResponseEntity.ok(this.accomodationApplicationService.updateAccomodation(id, updateDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        this.accomodationApplicationService.delete(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}/rent")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayAccomodationDto> markAsRented(@PathVariable Long id) {
        return ResponseEntity.ok(this.accomodationApplicationService.markAsRented(id));
    }

    @GetMapping("/projections/short")
    public Page<AccomodationShortProjection> getShortProjections(Pageable pageable) {
        return this.accomodationApplicationService.findAllShortProjections(pageable);
    }

    @GetMapping("/projections/expanded")
    public Page<AccomodationExpandedProjection> getExpandedProjections(Pageable pageable) {
        return this.accomodationApplicationService.findAllExpandedProjections(pageable);
    }

    @GetMapping("/views/database")
    public Page<AccomodationView> getDatabaseView(Pageable pageable) {
        return this.accomodationApplicationService.getDatabaseView(pageable);
    }

    @GetMapping("/views/materialized-statistics")
    public List<CategoryStatisticsView> getMaterializedViewStatistics(){
        return accomodationApplicationService.getMaterializedViewStatistics();
    }
}
