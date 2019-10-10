package br.com.magmatecnologia.entities.superclasses;

import javax.persistence.Column;
import javax.persistence.MappedSuperclass;
import javax.persistence.PrePersist;

@MappedSuperclass
public class EntidadeLogicamenteDeletavel {
	
	@Column(nullable = false)
	private Boolean flagAtivo;

	public Boolean getFlagAtivo() {
		return flagAtivo;
	}

	public void setFlagAtivo(Boolean flagAtivo) {
		this.flagAtivo = flagAtivo;
	}
	
	@PrePersist
	private void definirFlagAtivo() {
		this.setFlagAtivo(Boolean.TRUE);
	}
	
	
	
	
}
