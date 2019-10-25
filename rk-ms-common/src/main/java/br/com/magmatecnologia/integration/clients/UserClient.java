package br.com.magmatecnologia.integration.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;

import br.com.magmatecnologia.configuration.Constantes;
import br.com.magmatecnologia.vos.UserVO;

@FeignClient(Constantes.ID_EUREKA_CENTRAL_USUARIOS)
public interface UserClient {
	 	@GetMapping("/user/me")
	    public UserVO getCurrentUser(@RequestHeader("Authorization") String authorization);
}
