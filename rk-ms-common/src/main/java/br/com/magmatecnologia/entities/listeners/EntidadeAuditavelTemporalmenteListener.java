package br.com.magmatecnologia.entities.listeners;

import java.time.LocalDateTime;

import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;

import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelTemporalmente;

public class EntidadeAuditavelTemporalmenteListener {

	@PrePersist
	void definirDaraHoraInclusao(EntidadeAuditavelTemporalmente entidade) {
		entidade.setDataHoraInclusao(LocalDateTime.now());
	}
	
	@PreUpdate
	void definirDaraHoraAlteracao(EntidadeAuditavelTemporalmente entidade) {
		entidade.setDataHoraAlteracao(LocalDateTime.now());
	}
}
