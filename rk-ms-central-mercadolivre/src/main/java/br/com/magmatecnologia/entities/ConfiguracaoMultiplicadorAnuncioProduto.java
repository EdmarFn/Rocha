package br.com.magmatecnologia.entities;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnore;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@Data
@EqualsAndHashCode(callSuper = false)
@FieldNameConstants
@Entity
@Table
public class ConfiguracaoMultiplicadorAnuncioProduto
		extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {

	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;

	@Column(nullable = true)
	private String idMl;

	@Column(nullable = false)
	private String listing_type_id;

	@Column(nullable = false)
	private Long available_quantity;

	@Column(length = 4000, nullable = true)
	private String mensagemDeErroNaPublicacao;

	@Column(nullable = false)
	private Double price;

	@JsonIgnore
	@ManyToOne
	@JoinColumn()
	private AnuncioProduto anuncioProduto;
}
