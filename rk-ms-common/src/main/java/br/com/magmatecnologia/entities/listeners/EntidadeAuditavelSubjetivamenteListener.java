package br.com.magmatecnologia.entities.listeners;


import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;

import org.springframework.web.context.request.RequestContextHolder;

import br.com.magmatecnologia.configuration.DadosRequisicao;
import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelSubjetivamente;
import br.com.magmatecnologia.utils.UtilsBean;
import br.com.magmatecnologia.vos.UserVO;
import lombok.extern.slf4j.Slf4j;

@Slf4j
public class EntidadeAuditavelSubjetivamenteListener {

	@PrePersist
	void definirDaraHoraInclusao(EntidadeAuditavelSubjetivamente entidade) {
		definirEmailResponsavel(entidade);
	}

	private void definirEmailResponsavel(EntidadeAuditavelSubjetivamente entidade) {
		if (RequestContextHolder.getRequestAttributes() != null) {
			DadosRequisicao dadosRequisicao = UtilsBean.getBean(DadosRequisicao.class);
			
			String email = null;
			UserVO user = dadosRequisicao.getUser();
			if(dadosRequisicao != null && user != null) {
				email = user.getEmail();			
			}else {
				log.warn("Uma entidade auditável subjetivamente não pode obter o usuário logado");
			}
			
			if(user != null && email == null) {
				log.warn("Uma entidade auditável subjetivamente não pode obter o email do usuário logado");
			}
			entidade.setEmailResponsavelInclusao(email);
		}
	}
	
	@PreUpdate
	void definirDaraHoraAlteracao(EntidadeAuditavelSubjetivamente entidade) {
		entidade.setEmailResponsavelAlteracao("teste");
	}
}
