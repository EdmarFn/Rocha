package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.Fabricante;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;


@RestResource(path = "fabricante", rel = "objetos")
public interface FabricanteRepository
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<Fabricante, Long> {

}
