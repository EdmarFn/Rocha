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
import br.com.magmatecnologia.feign.vos.AnuncioProduto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@Data
@EqualsAndHashCode(callSuper = false)
@FieldNameConstants
@Entity
@Table
public class AtributoAnuncioProdutoML extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {
	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long pk;

	@Column(name = "idAtributo")
	public String id;
	public String value_name;

	@JsonIgnore
	@ManyToOne
	@JoinColumn()
	public AnuncioProduto anuncioProduto;
}
