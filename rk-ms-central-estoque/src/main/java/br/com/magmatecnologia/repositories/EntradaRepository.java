package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.Entrada;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;


@RestResource(path = "entrada", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface EntradaRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<Entrada, Long>{

}
