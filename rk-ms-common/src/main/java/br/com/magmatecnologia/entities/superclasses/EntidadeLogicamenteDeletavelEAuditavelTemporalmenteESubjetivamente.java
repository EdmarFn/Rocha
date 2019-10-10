package br.com.magmatecnologia.entities.superclasses;

import java.time.LocalDateTime;

import javax.persistence.Column;
import javax.persistence.EntityListeners;
import javax.persistence.MappedSuperclass;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonProperty.Access;

import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelSubjetivamente;
import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelTemporalmente;
import br.com.magmatecnologia.entities.listeners.EntidadeAuditavelTemporalmenteListener;

@MappedSuperclass
@EntityListeners(EntidadeAuditavelTemporalmenteListener.class)
public class EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente extends EntidadeLogicamenteDeletavel implements EntidadeAuditavelTemporalmente, EntidadeAuditavelSubjetivamente{
	
	
	@Column
	@JsonProperty(access = Access.READ_ONLY)
	private String emailResponsavelInclusao;
	
	@Column
	@JsonProperty(access = Access.READ_ONLY)
	private String emailResponsavelAlteracao;
	
	@Column
	@JsonProperty(access = Access.READ_ONLY)
	private LocalDateTime dataHoraInclusao;
	
	@Column
	@JsonProperty(access = Access.READ_ONLY)
	private LocalDateTime dataHoraAlteracao;

	public LocalDateTime getDataHoraInclusao() {
		return dataHoraInclusao;
	}

	public void setDataHoraInclusao(LocalDateTime dataHoraInclusao) {
		this.dataHoraInclusao = dataHoraInclusao;
	}

	public LocalDateTime getDataHoraAlteracao() {
		return dataHoraAlteracao;
	}

	public void setDataHoraAlteracao(LocalDateTime dataHoraAlteracao) {
		this.dataHoraAlteracao = dataHoraAlteracao;
	}

	@Override
	public void setEmailResponsavelInclusao(String emailResponsavel) {
		this.emailResponsavelInclusao = emailResponsavel;
		
	}

	@Override
	public void setEmailResponsavelAlteracao(String emailResponsavel) {
		this.emailResponsavelAlteracao = emailResponsavel;
	}

	public String getEmailResponsavelInclusao() {
		return emailResponsavelInclusao;
	}

	public String getEmailResponsavelAlteracao() {
		return emailResponsavelAlteracao;
	}
	
	
	
	
	
}
