package br.com.magmatecnologia.anuncios.vos;

import lombok.Data;

@Data
public class AnuncioProdutoVO {
	private Long id;
	private String title;
	private String sku; // idEntradaProduto

//	@Column(length = 4000)
	private String descricao;
//	@ElementCollection(fetch = FetchType.EAGER) // 1
//	private List<String> imagensUrls = new ArrayList<String>();
//	@OneToMany(cascade = CascadeType.ALL, mappedBy = "anuncioProduto")
//	private List<DefinicoesMarketPlace> definicoesMarketPlace;
}
