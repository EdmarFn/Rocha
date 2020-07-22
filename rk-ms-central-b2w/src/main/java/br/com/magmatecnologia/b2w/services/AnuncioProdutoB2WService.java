package br.com.magmatecnologia.b2w.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.anuncios.feign.clients.AnuncioProdutoClient;
import br.com.magmatecnologia.anuncios.vos.AnuncioProdutoVO;
import br.com.magmatecnologia.anuncios.vos.DefinicoesMarketPlaceVO;
import br.com.magmatecnologia.anuncios.vos.enums.MarketPlaceEnum;
import br.com.magmatecnologia.b2w.feign.vos.Manufacturer;
import br.com.magmatecnologia.b2w.feign.vos.Price;
import br.com.magmatecnologia.b2w.feign.vos.ProdutoB2W;
import br.com.magmatecnologia.b2w.feign.vos.Sku;
import br.com.magmatecnologia.integration.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.integration.enums.centralestoque.TipoAtributoProdutoEnum;
import br.com.magmatecnologia.integration.vos.centralestoque.ProdutoVO;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class AnuncioProdutoB2WService {
	@Autowired
	private AnuncioProdutoClient anuncioProdutoClient;

	@Autowired
	private ProdutosCentralEstoqueClient produtosCentralEstoqueClient;

	public void anunciar(Long idAnuncioProduto) {
		AnuncioProdutoVO anuncioProdutoVO = anuncioProdutoClient.getById(idAnuncioProduto);
		ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(anuncioProdutoVO.getSku());
		System.out.println(anuncioProdutoVO);
		String value = ProdutoVO.extractAtributo(produto, TipoAtributoProdutoEnum.MODELO);
		Manufacturer manufacturer = Manufacturer.builder().model(value).name(produto.getFabricante().getNome()).build();
		ProdutoB2W.builder().manufacturer(manufacturer).build();

		List<DefinicoesMarketPlaceVO> definicoes = DefinicoesMarketPlaceVO.toDefinicoesOf(anuncioProdutoVO,
				MarketPlaceEnum.B2W);
		for (DefinicoesMarketPlaceVO definicoesMarketPlaceVO : definicoes) {
			Price price = Price.builder().sellPrice(definicoesMarketPlaceVO.getPreco().toString()).build();
			Sku.builder().description(anuncioProdutoVO.getDescricao())
					.stockQuantity(definicoesMarketPlaceVO.getQuantidade().toString()).enable(Boolean.TRUE.toString())
					.name(anuncioProdutoVO.getSku())
					.height(ProdutoVO.extractAtributo(produto, TipoAtributoProdutoEnum.ALTURA))
					.width(ProdutoVO.extractAtributo(produto, TipoAtributoProdutoEnum.LARGURA))
					.length(ProdutoVO.extractAtributo(produto, TipoAtributoProdutoEnum.PROFUNDIDADE))
					.weight(ProdutoVO.extractAtributo(produto, TipoAtributoProdutoEnum.PESO_PACOTE)).price(price)
					.ean(toEans(produto));

		}
//		throw new RuntimeException();
	}

	private List<String> toEans(ProdutoVO produto) {
		List<String> listaEans = new ArrayList<String>();
		listaEans.add(ProdutoVO.extractAtributo(produto, TipoAtributoProdutoEnum.EAN));
		return listaEans;
	}

}
