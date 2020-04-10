package br.com.magmatecnologia.feign.vos;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.ElementCollection;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Transient;

import lombok.Data;

@Data
@Entity
@Table
public class AnuncioProduto {

	@Column(name = "idMl")
	private String id;
	private String title;
	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long idRK;
	private String category_id;
	private Double price;
	private String currency_id = "BRL";
	private Long available_quantity;
	private String buying_mode;
	private String condition;

	// TipoPublicacaoMLVO
	private String listing_type_id;

	@Transient
	private DescriptionItemMLVO description;

	@Transient
	private TipoPublicacaoMLVO tipoPublicacaoMLVO;

	private String descricao;
	private String video_id;
	private String warranty;
//	private ArrayList<Object> tags = new ArrayList<Object>();
//	private ArrayList<Object> attributes = new ArrayList<Object>();
//	private ArrayList<Object> sale_terms = new ArrayList<Object>();
	@Transient
	private ArrayList<PictureItemMLVO> pictures = new ArrayList<PictureItemMLVO>();
//	    @CollectionTable(name = "my_list", joinColumns = @JoinColumn(name = "id"))
	@ElementCollection // 1
	private List<String> imagensUrls = new ArrayList<String>();

//	public void setDescricao(String descricao) {
//		this.description = new DescriptionItemMLVO(descricao);
//		this.descricao = descricao;
//	}
//	
//	public void setTipoPublicacaoMLVO(TipoPublicacaoMLVO tipoPublicacaoMLVO) {
//		this.setListing_type_id(tipoPublicacaoMLVO.getId());
//		this.tipoPublicacaoMLVO = tipoPublicacaoMLVO;
//	}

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

}
