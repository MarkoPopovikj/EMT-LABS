package finki.ukim.mk.emt_lab.service.domain.impl;

import finki.ukim.mk.emt_lab.model.domain.User;
import finki.ukim.mk.emt_lab.model.enums.Role;
import finki.ukim.mk.emt_lab.model.exception.InvalidUsernameOrPasswordException;
import finki.ukim.mk.emt_lab.model.exception.PasswordsDoNotMatchException;
import finki.ukim.mk.emt_lab.model.exception.UsernameAlreadyExistsException;
import finki.ukim.mk.emt_lab.repository.UserRepository;
import finki.ukim.mk.emt_lab.service.domain.UserService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User register(String username, String password, String repeatPassword, String name, String surname, Role role) {
        if (username == null || username.isBlank() || password == null || password.isBlank()) {
            throw new InvalidUsernameOrPasswordException();
        }
        if (!password.equals(repeatPassword)) {
            throw new PasswordsDoNotMatchException();
        }
        if (this.userRepository.existsByUsername(username)) {
            throw new UsernameAlreadyExistsException(username);
        }
        User user = new User(username, passwordEncoder.encode(password), name, surname, role == null ? Role.ROLE_USER : role);
        return this.userRepository.save(user);
    }

    @Override
    public User login(String username, String password) {
        if (username == null || username.isBlank() || password == null || password.isBlank()) {
            throw new InvalidUsernameOrPasswordException();
        }
        User user = this.userRepository.findByUsername(username)
                .orElseThrow(InvalidUsernameOrPasswordException::new);
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new InvalidUsernameOrPasswordException();
        }
        return user;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return this.userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User '" + username + "' not found"));
    }

    @Override
    public List<User> findAll() {
        return this.userRepository.findAll();
    }

    @Override
    public User findById(Long id) {
        return this.userRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("User with id " + id + " not found"));
    }

    @Override
    public User create(String username, String password, String repeatPassword, String name, String surname, Role role) {
        if (username == null || username.isBlank() || password == null || password.isBlank()) {
            throw new InvalidUsernameOrPasswordException();
        }
        if (!password.equals(repeatPassword)) {
            throw new PasswordsDoNotMatchException();
        }
        if (this.userRepository.existsByUsername(username)) {
            throw new UsernameAlreadyExistsException(username);
        }
        User user = new User(username, passwordEncoder.encode(password), name, surname, role);
        return this.userRepository.save(user);
    }

    @Override
    public User update(Long id, String name, String surname, String rawPassword, Role role) {
        User user = findById(id);
        if (name != null && !name.isBlank()) user.setName(name);
        if (surname != null && !surname.isBlank()) user.setSurname(surname);
        if (rawPassword != null && !rawPassword.isBlank()) user.setPassword(passwordEncoder.encode(rawPassword));
        if (role != null) user.setRole(role);
        return this.userRepository.save(user);
    }

    @Override
    public void deleteById(Long id) {
        findById(id);
        this.userRepository.deleteById(id);
    }
}
