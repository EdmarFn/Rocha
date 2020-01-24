package br.com.magmatecnologia.clientsfeign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.hateoas.Resources;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;

import br.com.magmatecnologia.configuration.Constantes;
import br.com.magmatecnologia.vos.ProdutoVO;

@FeignClient(Constantes.ID_EUREKA_CENTRAL_ESTOQUE)
public interface CentralEstoqueClient {
 	@GetMapping("/produtos")
    public Resources<ProdutoVO> getCurrentUser(@RequestHeader("Authorization") String authorization);
}