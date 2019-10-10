package br.com.mtec.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;


@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
public class Estabelecimento extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente{
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	
	@NotNull(message = "Cnpj deve ser informado")
	@Column(nullable = false)
	private String cnpj;
	
	@NotNull(message = "Código do estabelecimento deve ser informado")
	@Column(nullable = false)
	private String codigo;

}
