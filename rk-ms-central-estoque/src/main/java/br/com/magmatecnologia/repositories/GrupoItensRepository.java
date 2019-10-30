package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.GrupoItens;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;


@RestResource(path = "grupoItens", rel = "objetos")
public interface GrupoItensRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<GrupoItens, Long>{

}
