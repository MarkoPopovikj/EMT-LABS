package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateHostDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayHostDto;
import finki.ukim.mk.emt_lab.service.application.HostApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/hosts")
public class HostController {

    private final HostApplicationService hostApplicationService;

    public HostController(HostApplicationService hostApplicationService) {
        this.hostApplicationService = hostApplicationService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayHostDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(this.hostApplicationService.getById(id));
    }

    @PostMapping
    public ResponseEntity<DisplayHostDto> create(@RequestBody @Valid CreateHostDto createDto) {
        DisplayHostDto created = this.hostApplicationService.createHost(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
