package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entitys.Calculo;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "calculoEVariavelEOperacao", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface CalculoEVariavelEOperacaoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<Calculo, Long>{

}