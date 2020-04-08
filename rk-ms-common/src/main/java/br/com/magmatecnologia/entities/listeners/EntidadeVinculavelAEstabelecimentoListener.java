package br.com.magmatecnologia.entities.listeners;


import javax.persistence.PrePersist;

import org.springframework.web.context.request.RequestContextHolder;

import br.com.magmatecnologia.configuration.DadosRequisicao;
import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.utils.UtilsBean;
import lombok.extern.slf4j.Slf4j;
@Slf4j
public class EntidadeVinculavelAEstabelecimentoListener {
	
	@PrePersist
	void definirDaraHoraInclusao(EntidadeVinculavelAEstabelecimento entidade) {
		if (RequestContextHolder.getRequestAttributes() != null) {
			DadosRequisicao dadosRequisicao = UtilsBean.getBean(DadosRequisicao.class);
			entidade.setIdEstabelecimento(dadosRequisicao.getIdEstabelecimentoAtivo());
		} else {
			log.warn("Não foi possível obter o id do estabelecimento");
		}
	}
}
