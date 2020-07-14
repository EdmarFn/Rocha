package br.com.magmatecnologia.db.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.db.entitys.CalculoEVariavelEOperacao;
import br.com.magmatecnologia.db.entitys.CalculoEVariavelEOperacaoID;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "calculoEVariavelEOperacao", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface CalculoEVariavelEOperacaoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<CalculoEVariavelEOperacao, CalculoEVariavelEOperacaoID>{

}