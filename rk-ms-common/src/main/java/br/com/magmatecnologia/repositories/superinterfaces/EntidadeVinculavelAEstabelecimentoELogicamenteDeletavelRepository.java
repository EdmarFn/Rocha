package br.com.magmatecnologia.repositories.superinterfaces;

import java.util.List;

import org.springframework.data.repository.NoRepositoryBean;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavel;

@NoRepositoryBean
public interface EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<T extends EntidadeLogicamenteDeletavel & EntidadeVinculavelAEstabelecimento, ID>
		extends EntidadeLogicamenteDeletavelRepository<T, ID> {

	public List<T> findByFlagAtivoAndIdEstabelecimento(Boolean flagAtivo, Long idEstabelecimento);
}
