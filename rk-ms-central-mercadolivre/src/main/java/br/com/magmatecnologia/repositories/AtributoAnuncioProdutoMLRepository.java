package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.AtributoAnuncioProdutoML;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;

@RestResource(path = "atributosAnuncioProduto", rel = "objetos")
public interface AtributoAnuncioProdutoMLRepository
		extends EntidadeLogicamenteDeletavelRepository<AtributoAnuncioProdutoML, Long>
{
}
