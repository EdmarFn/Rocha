package br.com.magmatecnologia.b2w.restlayer;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.b2w.services.AnuncioProdutoB2WService;

@RestController
public class TestController {

	@Autowired
	private AnuncioProdutoB2WService anuncioProdutoB2WService;

	@GetMapping(path = "/b2w/test")
	public void listByCategories() {
		anuncioProdutoB2WService.anunciar(20L);
	}

}
