package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.RelacaoCategoriaProdutoCategoriaML;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;

@RestResource(path = "relacoesCategoriaProdutoCategoriaML", rel = "objetos")
public interface RelacaoCategoriaProdutoCategoriaMLRepository extends
		EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<RelacaoCategoriaProdutoCategoriaML, Long> {

	RelacaoCategoriaProdutoCategoriaML findFirstByIdCategoriaProdutoOrderByDataHoraInclusaoDesc(
			Long idCategoriaProduto);
}