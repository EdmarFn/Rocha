package br.com.magmatecnologia.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.Query;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;

public interface DadosAutenticacaoMLRepository
		extends EntidadeLogicamenteDeletavelRepository<DadosAutenticacaoML, Long> {

	@Query("FROM DadosAutenticacaoML WHERE " + DadosAutenticacaoML.Fields.idEstabelecimento + " = ?1 AND "
			+ DadosAutenticacaoML.Fields.flagPadrao + " = ?2")
	List<DadosAutenticacaoML> findByIdEstabelecimentoAndFlagPadrao(Long idEstabelecimento, Boolean flagPadrao);
}
