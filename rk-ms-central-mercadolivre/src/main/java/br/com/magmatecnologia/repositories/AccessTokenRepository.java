package br.com.magmatecnologia.repositories;

import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
//@RestResource(path = "accessToken", rel = "objetos")
public interface AccessTokenRepository
		extends EntidadeLogicamenteDeletavelRepository<AccessToken, Long> {
	AccessToken findFirstByIdEstabelecimento(Long idEstabelecimento);
}
