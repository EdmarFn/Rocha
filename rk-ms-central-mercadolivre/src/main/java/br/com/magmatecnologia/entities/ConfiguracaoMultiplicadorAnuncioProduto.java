package br.com.magmatecnologia.entities;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.ElementCollection;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

import org.apache.commons.collections.CollectionUtils;
import org.apache.commons.lang.StringUtils;
import org.hibernate.annotations.LazyCollection;
import org.hibernate.annotations.LazyCollectionOption;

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

	@Column(nullable = false)
	private String listing_type_id;

	@Column(nullable = false)
	private Long available_quantity;

	@Column(length = 4000, nullable = true)
	private String mensagemDeErroNaPublicacao;

	@Column(nullable = false)
	private Double price;

	@LazyCollection(LazyCollectionOption.FALSE)
	@ElementCollection() // 1
	private List<String> idsMl = new ArrayList<String>();

	@JsonIgnore
	@ManyToOne
	@JoinColumn()
	private AnuncioProduto anuncioProduto;

	public Boolean seJaPublicado() {
		return !CollectionUtils.isEmpty(this.getIdsMl()) && StringUtils.isEmpty(this.getMensagemDeErroNaPublicacao());
	}
}
