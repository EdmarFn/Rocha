package br.com.magmatecnologia.entities;


import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelTemporalmente;
import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
public class ClasseProduto extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeAuditavelTemporalmente, EntidadeVinculavelAEstabelecimento{
	
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)	
	private Long id;
	
	@Column(nullable = false)
	private String nome;
	
	@ManyToOne
	@JoinColumn(nullable = true)
	private ClasseProduto classeProdutoSuperior;
	
	
}
