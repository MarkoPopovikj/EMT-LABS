package finki.ukim.mk.emt_lab.service.domain;

import finki.ukim.mk.emt_lab.model.domain.User;
import finki.ukim.mk.emt_lab.model.enums.Role;
import org.springframework.security.core.userdetails.UserDetailsService;

import java.util.List;

public interface UserService extends UserDetailsService {

    User register(String username, String password, String repeatPassword, String name, String surname, Role role);

    User login(String username, String password);

    List<User> findAll();

    User findById(Long id);

    User create(String username, String password, String repeatPassword, String name, String surname, Role role);

    User update(Long id, String name, String surname, String rawPassword, Role role);

    void deleteById(Long id);
}
