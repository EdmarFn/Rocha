package br.com.magmatecnologia.entities;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.ElementCollection;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.NamedAttributeNode;
import javax.persistence.NamedEntityGraph;
import javax.persistence.OneToMany;
import javax.persistence.Table;
import javax.persistence.Transient;

import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import br.com.magmatecnologia.feign.vos.AtributoVO;
import br.com.magmatecnologia.feign.vos.DescriptionItemMLVO;
import br.com.magmatecnologia.feign.vos.PictureItemMLVO;
import br.com.magmatecnologia.feign.vos.ShippingVO;
import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;
import lombok.Data;
import lombok.experimental.FieldNameConstants;

@Entity
@Table
@FieldNameConstants
@Data
@NamedEntityGraph(name = AnuncioProduto.NG_FETCH_ALL, attributeNodes = @NamedAttributeNode(AnuncioProduto.Fields.atributos))
public class AnuncioProduto extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeVinculavelAEstabelecimento{

	public static final String NG_FETCH_ALL = "AnuncioProduto.fetchAll";
	@Column(name = "idMl")
	private String id;
	private String title;
	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long idRK;
	private String category_id_root;
	private String category_after_root;
	private String category_before_leaf;
	private String category_id;
	private Double price;
	private String currency_id = "BRL";
	private Long available_quantity;
	private String buying_mode = "buy_it_now";
	private String condition = "new";
	private String idEntradaProduto;

	// TipoPublicacaoMLVO
	private String listing_type_id;

	@Transient
	private DescriptionItemMLVO description;

	@Transient
	private TipoPublicacaoMLVO tipoPublicacaoMLVO;

	@ManyToOne
	@JoinColumn
	private OpcoesEnvioAnuncioProdutoML opcoesEnvio;

	@Transient
	private ShippingVO shipping;

	@Column(length = 4000)
	private String descricao;
	private String video_id;
	private String warranty;
	@Transient
	private ArrayList<PictureItemMLVO> pictures = new ArrayList<PictureItemMLVO>();
	@ElementCollection(fetch = FetchType.EAGER) // 1
	private List<String> imagensUrls = new ArrayList<String>();
	
	@OneToMany(mappedBy = "anuncioProduto", cascade = CascadeType.ALL)
	private List<AtributoAnuncioProdutoML> atributos = new ArrayList<AtributoAnuncioProdutoML>();

	@Transient
	private List<AtributoVO> attributes = new ArrayList<AtributoVO>();

	@Column(length = 4000)
	private String mensagemDeErroNaPublicacao;
	
	@OneToMany(cascade = CascadeType.ALL, mappedBy = "anuncioProduto")
	private List<ConfiguracaoMultiplicadorAnuncioProduto> configuracoesMultiplicador;

	@Column(nullable = true)
	@Enumerated(EnumType.STRING)
	private StatusAnuncioProdutoEnum status;

	@Column(nullable = true)
	private Boolean deleted;

	public String getListing_type_id() {
		if (this.getTipoPublicacaoMLVO() == null) {
			return null;
		}
		return this.getTipoPublicacaoMLVO().getId();
	}

	public DescriptionItemMLVO getDescription() {
		if (descricao == null) {
			return null;
		}
		return new DescriptionItemMLVO(descricao);
	}

	public ArrayList<PictureItemMLVO> getPictures() {
		if (this.getImagensUrls() == null) {
			return null;
		}
		ArrayList<PictureItemMLVO> retorno = new ArrayList<PictureItemMLVO>();
		this.getImagensUrls().forEach(iu -> retorno.add(new PictureItemMLVO(iu)));
		return retorno;

	}

	public TipoPublicacaoMLVO getTipoPublicacaoMLVO() {
		if (this.tipoPublicacaoMLVO == null && this.listing_type_id != null) {
			return new TipoPublicacaoMLVO(this.listing_type_id);
		}
		return tipoPublicacaoMLVO;
	}

	public String getCategory_id() {
		return category_id != null ? category_id : getCategory_before_leaf();
	}

	public ShippingVO getShipping() {
		if (this.getOpcoesEnvio() == null) {
			return null;
		}
		ShippingVO shippingVO = new ShippingVO(this.getOpcoesEnvio().getStore_pick_up(),
				this.getOpcoesEnvio().getLocal_pick_up());
		return shippingVO;
	}

	public List<AtributoVO> getAttributes() {
		if (this.getAtributos() == null) {
			return null;
		}
		List<AtributoVO> retorno = new ArrayList<AtributoVO>();
		this.getAtributos().forEach(a -> retorno.add(new AtributoVO(a.getId(), a.getValue_name())));
		return retorno;
	}

}
