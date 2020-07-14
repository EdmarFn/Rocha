package br.com.magmatecnologia.db.entitys.anuncios;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.ElementCollection;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.experimental.FieldNameConstants;

@Entity
@Table
@Data
@FieldNameConstants
public class AnuncioProduto
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {

	public static final String NG_FETCH_ALL = "AnuncioProduto.fetchAll";
	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	private String title;
	private String sku; // idEntradaProduto

	@Column(length = 4000)
	private String descricao;
	@ElementCollection(fetch = FetchType.EAGER) // 1
	private List<String> imagensUrls = new ArrayList<String>();
	@OneToMany(cascade = CascadeType.ALL, mappedBy = "anuncioProduto")
	private List<DefinicoesMarketPlace> definicoesMarketPlace;
	
}
