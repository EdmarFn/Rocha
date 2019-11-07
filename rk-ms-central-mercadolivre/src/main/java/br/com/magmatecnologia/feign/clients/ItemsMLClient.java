package br.com.magmatecnologia.feign.clients;

import javax.ws.rs.Produces;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import br.com.magmatecnologia.feign.vos.ItemMLVO;
import feign.Response;

@FeignClient(name="itemsMLClient", url = "https://api.mercadolibre.com/items")
public interface ItemsMLClient {
	 	@PostMapping("")
	 	@Produces(value = "application/json")
	    public Response publicarAnuncio(ItemMLVO itemMLVO, @RequestParam("access_token") String access_token);
}