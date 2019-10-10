package br.com.mtec.restlayer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.mtec.entities.User;
import br.com.mtec.repositorylayer.UserRepository;
import br.com.mtec.security.CurrentUser;
import br.com.mtec.security.exceptions.ResourceNotFoundException;
import br.com.mtec.security.oauth.UserPrincipal;

@RestController
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/user/me")
    @PreAuthorize("hasRole('USER')")
    public User getCurrentUser(@CurrentUser UserPrincipal userPrincipal) {
        return userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userPrincipal.getId()));
    }
    
    
    @GetMapping("/user/logged/email")
    @PreAuthorize("hasRole('USER')")
    public String getCurrentEmailOfLoggedUser(@CurrentUser UserPrincipal userPrincipal) {
    	if(userPrincipal != null && !userPrincipal.getEmail().equals("")) {
    		return "{\"email\":\""+userPrincipal.getEmail()+"\"}";
    	} else {
    		throw new ResourceNotFoundException("User is not authenticated");
    	}
    }
}