package finki.ukim.mk.emt_lab.config;

import finki.ukim.mk.emt_lab.service.domain.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component("userSecurity")
public class UserSecurity {

    private final UserService userService;

    public UserSecurity(UserService userService) {
        this.userService = userService;
    }

    public boolean isSelf(Long id, Authentication auth) {
        if (auth == null || !auth.isAuthenticated()) return false;
        return userService.findById(id).getUsername().equals(auth.getName());
    }
}
