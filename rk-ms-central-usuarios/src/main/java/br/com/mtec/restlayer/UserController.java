package br.com.mtec.restlayer;
import org.dozer.DozerBeanMapper;
import org.dozer.Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.utils.UtilsValidation;
import br.com.magmatecnologia.vos.UserVO;
import br.com.mtec.entities.User;
import br.com.mtec.repositorylayer.UserRepository;
import br.com.mtec.restlayer.vos.EmailContainer;
import br.com.mtec.security.CurrentUser;
import br.com.mtec.security.exceptions.ResourceNotFoundException;
import br.com.mtec.security.oauth.UserPrincipal;

@RestController
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/user/me")
    @PreAuthorize("hasRole('USER')")
    public UserVO getCurrentUser(@CurrentUser UserPrincipal userPrincipal) throws Exception {
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userPrincipal.getId()));
        UserVO userVO = toUserVO(user);
        UtilsValidation.seClasseDoObjetoTemOsCamposComNome(userVO, UserVO.Fields.email, UserVO.Fields.name, UserVO.Fields.estabelecimentos);
		return userVO;
    }


	private UserVO toUserVO(User user) {
		Mapper mapper = new DozerBeanMapper();
        UserVO userVO =  
            mapper.map(user, UserVO.class);
		return userVO;
	}
    
    
    @GetMapping("/user/logged/email")
    @PreAuthorize("hasRole('USER')")
    public EmailContainer getCurrentEmailOfLoggedUser(@CurrentUser UserPrincipal userPrincipal) {
    	if(userPrincipal != null && !userPrincipal.getEmail().equals("")) {
    		return new EmailContainer(userPrincipal.getEmail());
    	} else {
    		throw new ResourceNotFoundException("User is not authenticated");
    	}
    }
    
}