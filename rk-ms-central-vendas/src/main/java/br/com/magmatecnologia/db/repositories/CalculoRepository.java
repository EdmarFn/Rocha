package br.com.magmatecnologia.db.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.db.entitys.Calculo;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "calculo", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface CalculoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<Calculo, Long>{

}