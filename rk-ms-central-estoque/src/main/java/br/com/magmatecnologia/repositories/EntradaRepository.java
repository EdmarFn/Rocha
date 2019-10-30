package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.Entrada;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;


@RestResource(path = "entrada", rel = "objetos")
public interface EntradaRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<Entrada, Long>{

}
