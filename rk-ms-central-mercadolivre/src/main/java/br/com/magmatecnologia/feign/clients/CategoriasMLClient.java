package br.com.magmatecnologia.feign.clients;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import br.com.magmatecnologia.feign.vos.CategoriaMLVO;

@FeignClient(name="categoriasMLClient", url = "https://api.mercadolibre.com")
public interface CategoriasMLClient {
	 	@GetMapping("/sites/MLB/categories")
	    public List<CategoriaMLVO> listRootCategories();
	 	
	 	@GetMapping("/categories/{id}")
	    public CategoriaMLVO findById(@PathVariable("id") String id);
}