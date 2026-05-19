package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateCountryDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayCountryDto;
import finki.ukim.mk.emt_lab.service.application.CountryApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
    public ResponseEntity<DisplayCountryDto> create(@RequestBody @Valid CreateCountryDto createDto) {
        DisplayCountryDto created = this.countryApplicationService.createCountry(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
