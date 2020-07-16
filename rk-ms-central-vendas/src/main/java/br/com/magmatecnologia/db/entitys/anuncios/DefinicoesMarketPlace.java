package br.com.magmatecnologia.db.entitys.anuncios;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;


import com.fasterxml.jackson.annotation.JsonIgnore;

import br.com.magmatecnologia.anuncios.vos.enums.MarketPlaceEnum;
import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@Data
@EqualsAndHashCode(callSuper = false)
@FieldNameConstants
@Entity
@Table
public class DefinicoesMarketPlace
		extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {

	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;

	@Column(nullable = false)
	private Long quantidade;

	@Enumerated(EnumType.STRING)
	private MarketPlaceEnum marketPlace;

	private String tipoAnuncio;
//	@Column(length = 4000, nullable = true)
//	private String mensagemDeErroNaPublicacao;

	@Column(nullable = false)
	private Double preco;
//
//	@LazyCollection(LazyCollectionOption.FALSE)
//	@ElementCollection() // 1
//	private List<String> idsMl = new ArrayList<String>();

	@JsonIgnore
	@ManyToOne
	@JoinColumn()
	private AnuncioProduto anuncioProduto;

//	public Boolean seJaPublicado() {
//		return !CollectionUtils.isEmpty(this.getIdsMl()) && StringUtils.isEmpty(this.getMensagemDeErroNaPublicacao());
//	}
}
