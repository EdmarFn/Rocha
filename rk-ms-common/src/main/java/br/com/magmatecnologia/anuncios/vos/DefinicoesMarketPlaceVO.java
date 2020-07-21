package br.com.magmatecnologia.anuncios.vos;

import java.util.ArrayList;
import java.util.List;

import br.com.magmatecnologia.anuncios.vos.enums.MarketPlaceEnum;
import lombok.Data;

@Data
public class DefinicoesMarketPlaceVO {
		private Long id;
		private Long quantidade;
		private MarketPlaceEnum marketPlace;
	private String tipoAnuncio;
		private Double preco;

	public static List<DefinicoesMarketPlaceVO> toDefinicoesOf(AnuncioProdutoVO anuncioProduto,
			MarketPlaceEnum marketPlaceEnum) {
		List<DefinicoesMarketPlaceVO> definicoes = new ArrayList<DefinicoesMarketPlaceVO>();
		List<DefinicoesMarketPlaceVO> definicoesMarketPlace = anuncioProduto.getDefinicoesMarketPlace();
		for (DefinicoesMarketPlaceVO definicoesMarketPlaceVO : definicoesMarketPlace) {
			if (definicoesMarketPlaceVO.getMarketPlace().equals(marketPlaceEnum)) {
				definicoes.add(definicoesMarketPlaceVO);
			}
		}
		return definicoes;
	}

}

