package br.com.magmatecnologia.repositories.superinterfaces;

import org.springframework.data.repository.NoRepositoryBean;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavel;

@NoRepositoryBean
public interface EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<T extends EntidadeLogicamenteDeletavel, ID>
		extends EntidadeLogicamenteDeletavelRepository<T, ID> {
}
