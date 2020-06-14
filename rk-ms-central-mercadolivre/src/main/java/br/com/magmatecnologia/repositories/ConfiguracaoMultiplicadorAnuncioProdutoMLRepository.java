package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.ConfiguracaoMultiplicadorAnuncioProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;

@RestResource(path = "configuracoesMultiplicadorAnuncioProduto", rel = "objetos")
public interface ConfiguracaoMultiplicadorAnuncioProdutoMLRepository
		extends EntidadeLogicamenteDeletavelRepository<ConfiguracaoMultiplicadorAnuncioProduto, Long>
{
}
