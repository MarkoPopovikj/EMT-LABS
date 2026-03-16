package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateAccomodationDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayAccomodationDto;
import finki.ukim.mk.emt_lab.service.application.AccomodationApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
    public List<DisplayAccomodationDto> getAll() {
        return this.accomodationApplicationService.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayAccomodationDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(this.accomodationApplicationService.getById(id));
    }

    @PostMapping
    public ResponseEntity<DisplayAccomodationDto> create(@RequestBody @Valid CreateAccomodationDto createDto) {
        DisplayAccomodationDto created = this.accomodationApplicationService.createAccomodation(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DisplayAccomodationDto> update(
            @PathVariable Long id,
            @RequestBody @Valid CreateAccomodationDto updateDto) {
        return ResponseEntity.ok(this.accomodationApplicationService.updateAccomodation(id, updateDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        this.accomodationApplicationService.delete(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}/rent")
    public ResponseEntity<DisplayAccomodationDto> markAsRented(@PathVariable Long id) {
        return ResponseEntity.ok(this.accomodationApplicationService.markAsRented(id));
    }

}
