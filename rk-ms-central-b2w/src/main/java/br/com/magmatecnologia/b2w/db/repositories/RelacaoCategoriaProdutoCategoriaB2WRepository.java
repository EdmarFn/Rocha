package br.com.magmatecnologia.b2w.db.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.b2w.db.entities.RelacaoCategoriaProdutoCategoriaB2W;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "relacoesCategoriaProdutoCategoriaB2W", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface RelacaoCategoriaProdutoCategoriaB2WRepository
		extends
		EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<RelacaoCategoriaProdutoCategoriaB2W, Long> {

}
