package br.com.magmatecnologia.anuncios.vos;

import java.util.ArrayList;
import java.util.List;

import lombok.Data;

@Data
public class AnuncioProdutoVO {
	private Long id;
	private Long idEstabelecimento;
	private String title;
	private String sku; // idEntradaProduto
	private String descricao;
	private List<String> imagensUrls = new ArrayList<String>();
	private List<DefinicoesMarketPlaceVO> definicoesMarketPlace;
}
