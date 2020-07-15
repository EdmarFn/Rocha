package br.com.magmatecnologia.integration.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import br.com.magmatecnologia.configuration.Constantes;
import br.com.magmatecnologia.integration.vos.centralestoque.ProdutoVO;

@FeignClient(Constantes.ID_EUREKA_CENTRAL_ESTOQUE)
public interface ProdutosCentralEstoqueClient {
	@GetMapping(path = "/produtos/{idProduto}")
	public ProdutoVO obterProduto(@PathVariable("idProduto") Long idProduto);

	@GetMapping(path = "/produtos")
	public ProdutoVO obterProduto(@RequestParam("sku") String sku);
}
