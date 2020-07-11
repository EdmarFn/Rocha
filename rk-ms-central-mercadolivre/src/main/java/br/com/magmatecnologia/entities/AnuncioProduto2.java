package br.com.magmatecnologia.entities;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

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
import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;
import javax.persistence.Table;
import javax.persistence.Transient;

import org.apache.commons.collections.CollectionUtils;
import org.apache.commons.lang.StringUtils;

import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import br.com.magmatecnologia.feign.vos.AtributoVO;
import br.com.magmatecnologia.feign.vos.DescriptionItemMLVO;
import br.com.magmatecnologia.feign.vos.PictureItemMLVO;
import br.com.magmatecnologia.feign.vos.ShippingVO;
import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;
import br.com.magmatecnologia.utils.UtilsIterable;
import lombok.Data;
import lombok.experimental.FieldNameConstants;

//@Entity
//@Table
//@Data
//@FieldNameConstants
//@NamedEntityGraph(name = AnuncioProduto2.NG_FETCH_ALL, attributeNodes = @NamedAttributeNode(AnuncioProduto2.Fields.atributos))
public class AnuncioProduto2 extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeVinculavelAEstabelecimento{

	public static final String NG_FETCH_ALL = "AnuncioProduto.fetchAll";
//	@Id
//	@Column(name = "id")
//	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	private String title;
	private String sku; // idEntradaProduto

//	@Column(length = 4000)
	private String descricao;
//	@ElementCollection(fetch = FetchType.EAGER) // 1
	private List<String> imagensUrls = new ArrayList<String>();
	
}
