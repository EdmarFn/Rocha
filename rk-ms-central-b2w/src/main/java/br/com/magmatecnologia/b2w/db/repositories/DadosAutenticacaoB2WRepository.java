package br.com.magmatecnologia.b2w.db.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.b2w.db.entities.DadosAutenticacaoB2W;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "dadosAutenticacaoB2W", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface DadosAutenticacaoB2WRepository
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<DadosAutenticacaoB2W, Long> {

}
