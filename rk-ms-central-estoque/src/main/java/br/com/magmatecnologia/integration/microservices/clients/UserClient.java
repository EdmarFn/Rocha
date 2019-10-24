package br.com.magmatecnologia.integration.microservices.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import br.com.magmatecnologia.configuration.Constantes;
import br.com.magmatecnologia.vos.UserVO;

@FeignClient(url=Constantes.ID_EUREKA_CENTRAL_USUARIOS)
public interface UserClient {
	 	@GetMapping("/user/me")
	    public UserVO getCurrentUser();
}
