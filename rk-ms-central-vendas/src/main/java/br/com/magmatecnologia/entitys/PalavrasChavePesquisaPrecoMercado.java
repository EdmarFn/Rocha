package br.com.magmatecnologia.entitys;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
public class PalavrasChavePesquisaPrecoMercado
		extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {

	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	public Long id;

	@Column(nullable = false, unique = true)
	public Long idProduto;

	@Column(nullable = false)
	public String palavras;
}
