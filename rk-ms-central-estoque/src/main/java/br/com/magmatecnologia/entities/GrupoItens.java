package br.com.magmatecnologia.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Entity
@Table
@Data
public class GrupoItens extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente{
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)	
	private Long id;
	
	@JoinColumn
	@ManyToOne
	private Entrada entrada;
	
	@JoinColumn
	@ManyToOne
	private ClasseProduto classeProduto;
	
	@Column
	private Long quantidadeItens;
	
}
