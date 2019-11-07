package br.com.magmatecnologia.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonProperty.Access;

import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@Data
@EqualsAndHashCode(callSuper=false)
@FieldNameConstants
@Entity
@Table
public class DadosAutenticacaoML extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	
	@Column(nullable = false)
	private Long idEstabelecimento;
	
	@Column(nullable = false)
	private Boolean flagPadrao;
	
	@JsonProperty(access = Access.WRITE_ONLY)
	@Column(nullable = false)
	private String token;
}
