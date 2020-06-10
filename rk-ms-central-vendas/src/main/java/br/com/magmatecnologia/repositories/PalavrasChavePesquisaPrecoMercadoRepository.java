package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entitys.PalavrasChavePesquisaPrecoMercado;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;

@RestResource(path = "palavrasChavePesquisaPrecoMercado", rel = "objetos")
public interface PalavrasChavePesquisaPrecoMercadoRepository extends
		EntidadeLogicamenteDeletavelRepository<PalavrasChavePesquisaPrecoMercado, Long> {

	PalavrasChavePesquisaPrecoMercado findByIdProduto(Long idProduto);
}