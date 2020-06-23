package br.com.magmatecnologia.repositories;

import java.util.List;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.AtributoAnuncioProdutoML;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;

@RestResource(path = "atributosAnuncioProduto", rel = "objetos")
public interface AtributoAnuncioProdutoMLRepository
		extends EntidadeLogicamenteDeletavelRepository<AtributoAnuncioProdutoML, Long>
{
	List<AtributoAnuncioProdutoML> findByAnuncioProdutoIdEntradaProdutoLike(String idEntradaProduto);

	List<AtributoAnuncioProdutoML> findByAnuncioProdutoIdRK(Long idRK);
}
