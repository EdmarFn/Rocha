package br.com.magmatecnologia.entities.superclasses;

import javax.persistence.Column;
import javax.persistence.MappedSuperclass;
import javax.persistence.PrePersist;

import lombok.Data;

@MappedSuperclass
@Data
public class EntidadeLogicamenteDeletavel {
	
	@Column(nullable = false)
	private Boolean flagAtivo;
	
	@PrePersist
	private void definirFlagAtivo() {
		this.setFlagAtivo(Boolean.TRUE);
	}
	
	
	
	
}
