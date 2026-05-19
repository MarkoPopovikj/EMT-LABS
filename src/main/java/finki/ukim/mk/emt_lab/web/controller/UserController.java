package finki.ukim.mk.emt_lab.web.controller;

import finki.ukim.mk.emt_lab.model.dto.CreateUserDto;
import finki.ukim.mk.emt_lab.model.dto.DisplayUserDto;
import finki.ukim.mk.emt_lab.model.dto.UpdateUserDto;
import finki.ukim.mk.emt_lab.service.application.UserApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserApplicationService userApplicationService;

    public UserController(UserApplicationService userApplicationService) {
        this.userApplicationService = userApplicationService;
    }

    @GetMapping
    public List<DisplayUserDto> findAll() {
        return this.userApplicationService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisplayUserDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(this.userApplicationService.getById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMINISTRATOR')")
    public ResponseEntity<DisplayUserDto> create(@RequestBody @Valid CreateUserDto createDto) {
        DisplayUserDto created = this.userApplicationService.create(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR') or @userSecurity.isSelf(#id, authentication)")
    public ResponseEntity<DisplayUserDto> update(@PathVariable Long id,
                                                 @RequestBody UpdateUserDto updateDto,
                                                 Authentication authentication) {
        boolean isAdmin = authentication.getAuthorities()
                .contains(new SimpleGrantedAuthority("ROLE_ADMINISTRATOR"));
        UpdateUserDto safeDto = isAdmin
                ? updateDto
                : new UpdateUserDto(updateDto.name(), updateDto.surname(), updateDto.password(), null);
        return ResponseEntity.ok(this.userApplicationService.update(id, safeDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATOR') or @userSecurity.isSelf(#id, authentication)")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        this.userApplicationService.delete(id);
        return ResponseEntity.ok().build();
    }
}
