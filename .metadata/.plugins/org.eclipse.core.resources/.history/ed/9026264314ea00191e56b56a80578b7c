package br.com.magmatecnologia.entities.listeners;


import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;

import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelSubjetivamente;

public class EntidadeAuditavelSubjetivamenteListener {

	@PrePersist
	void definirDaraHoraInclusao(EntidadeAuditavelSubjetivamente entidade) {
		entidade.setEmailResponsavelInclusao("teste");
	}
	
	@PreUpdate
	void definirDaraHoraAlteracao(EntidadeAuditavelSubjetivamente entidade) {
		entidade.setEmailResponsavelAlteracao("teste");
	}
}
