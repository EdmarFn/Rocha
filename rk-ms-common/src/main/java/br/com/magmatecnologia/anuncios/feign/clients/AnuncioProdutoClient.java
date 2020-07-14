package br.com.magmatecnologia.anuncios.feign.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import br.com.magmatecnologia.anuncios.vos.AnuncioProdutoVO;
import br.com.magmatecnologia.configuration.Constantes;

@FeignClient(Constantes.ID_EUREKA_CENTRAL_VENDAS)
public interface AnuncioProdutoClient {
	@GetMapping(path = "/anuncioProduto/{id}")
	public AnuncioProdutoVO getById(@PathVariable("id") Long id);
	}