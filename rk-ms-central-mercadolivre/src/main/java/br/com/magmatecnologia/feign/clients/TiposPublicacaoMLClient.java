package br.com.magmatecnologia.feign.clients;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;

@FeignClient(name="tiposPublicacaoMLClient", url = "https://api.mercadolibre.com")
public interface TiposPublicacaoMLClient {
	 	@GetMapping("/sites/MLB/listing_types")
	    public List<TipoPublicacaoMLVO> list();
}