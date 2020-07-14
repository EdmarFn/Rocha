package br.com.magmatecnologia.db.repositories.anuncios;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.db.entitys.anuncios.DefinicoesMarketPlace;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "definicoesMarketPlace", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface DefinicoesMarketPlaceRepository
		extends EntidadeLogicamenteDeletavelRepository<DefinicoesMarketPlace, Long> {

}