package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateCountryDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayCountryDto;
import finki.ukim.mk.emt_lab.service.application.CountryApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/countries")
public class CountryController {

    private final CountryApplicationService countryApplicationService;

    public CountryController(CountryApplicationService countryApplicationService) {
        this.countryApplicationService = countryApplicationService;
    }

    @GetMapping
    public List<DisplayCountryDto> findAll() {
        return this.countryApplicationService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayCountryDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(this.countryApplicationService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayCountryDto> create(@RequestBody @Valid CreateCountryDto createDto) {
        DisplayCountryDto created = this.countryApplicationService.createCountry(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayCountryDto> update(@PathVariable Long id, @RequestBody @Valid CreateCountryDto updateDto) {
        return ResponseEntity.ok(this.countryApplicationService.updateCountry(id, updateDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        this.countryApplicationService.delete(id);
        return ResponseEntity.ok().build();
    }
}
