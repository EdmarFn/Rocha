package br.com.magmatecnologia.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.repositories.DadosAutenticacaoMLRepository;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class DadosAutenticacaoMLService {

	@Autowired
	private DadosAutenticacaoMLRepository dadosAutenticacaoMLRepository;

	public DadosAutenticacaoML obterPadrao(Long idEstabelecimento) {
//		return null;
		List<DadosAutenticacaoML> dados = dadosAutenticacaoMLRepository
				.findByIdEstabelecimentoAndFlagPadrao(idEstabelecimento, Boolean.TRUE);
		if (dados.size() == 1) {
			return dados.get(0);
		} else if (dados.size() > 1) {
			log.warn("Estabelecimento (id: " + idEstabelecimento + ") tem mais de um DadosAutenticacaoML padrão");
			return dados.get(0);
		} else {
			log.warn("Tentativa de obter DadosAutenticacaoML padrão para um estabelecimento (id: " + idEstabelecimento
					+ ") que não tem dados de autenticação");
			return null;
		}

	}
}
