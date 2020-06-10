package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.OpcoesEnvioAnuncioProdutoML;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;

@RestResource(path = "opcoesEnvioAnuncioProdutoML", rel = "objetos")
public interface OpcoesEnvioAnuncioProdutoMLRepository
		extends EntidadeLogicamenteDeletavelRepository<OpcoesEnvioAnuncioProdutoML, Long>
{
}
