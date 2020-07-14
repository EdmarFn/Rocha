package br.com.magmatecnologia.repositories;

import java.util.List;

import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
//@RestResource(path = "accessToken", rel = "objetos")
public interface AccessTokenRepository
		extends EntidadeLogicamenteDeletavelRepository<AccessToken, Long>
{
	List<AccessToken> findFirstByIdEstabelecimento(Long idEstabelecimento);

	AccessToken findFirstByIdEstabelecimentoOrderByInstanteGeracaoDesc(Long idEstabelecimento);

	AccessToken findFirstByUserIdOrderByInstanteGeracaoDesc(Long userId);
}
