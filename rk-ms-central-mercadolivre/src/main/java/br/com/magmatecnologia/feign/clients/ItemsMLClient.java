package br.com.magmatecnologia.feign.clients;

import javax.ws.rs.Produces;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeDeletedVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeStatusVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoMLVO;
import br.com.magmatecnologia.feign.vos.DadosProdutoAnunciadoVO;

@FeignClient(name="itemsMLClient", url = "https://api.mercadolibre.com/items")
public interface ItemsMLClient {
	 	@PostMapping("")
	 	@Produces(value = "application/json")
	    public DadosProdutoAnunciadoVO publicarAnuncio(AnuncioProdutoMLVO anuncioProdutoVO, @RequestParam("access_token") String access_token) throws IntegrationMLException;

	@PutMapping("/{idMl}")
	@Produces(value = "application/json")
	public DadosProdutoAnunciadoVO alterarStatusAnuncio(@PathVariable("idMl") String idMl,
			AnuncioProdutoChangeStatusVO anuncioProdutoChangeStatusVO,
			@RequestParam("access_token") String access_token) throws IntegrationMLException;

	@PutMapping("/{idMl}")
	@Produces(value = "application/json")
	public DadosProdutoAnunciadoVO alterarDeletedAnuncio(@PathVariable("idMl") String idMl,
			AnuncioProdutoChangeDeletedVO anuncioProdutoChangeDeletedVO,
			@RequestParam("access_token") String access_token) throws IntegrationMLException;

}