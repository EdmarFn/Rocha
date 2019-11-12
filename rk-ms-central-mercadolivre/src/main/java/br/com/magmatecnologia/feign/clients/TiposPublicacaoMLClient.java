package br.com.magmatecnologia.feign.clients;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;

@FeignClient(name="tiposPublicacaoMLClient", url = "https://api.mercadolibre.com")
public interface TiposPublicacaoMLClient {
	 	@GetMapping("/sites/MLB/listing_types")
	    public List<TipoPublicacaoMLVO> list();
	 	
	 	@GetMapping("/categories/{category_id}/listing_types")
	    public List<TipoPublicacaoMLVO> listByCategories(@PathVariable("category_id") String category_id);
	 	
	 	
}