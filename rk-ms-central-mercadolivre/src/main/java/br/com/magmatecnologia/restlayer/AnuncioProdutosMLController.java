package br.com.magmatecnologia.restlayer;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.configurationprocessor.json.JSONObject;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.enums.TipoAtributoAnuncioProdutoMLEnum;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.integration.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import br.com.magmatecnologia.schedulers.SchedulerPostAnuncioProdutoMercadoLivre;
import br.com.magmatecnologia.utils.UtilsEnum;
import br.com.magmatecnologia.vos.ProdutoVO;

@RestController
public class AnuncioProdutosMLController {

	@Autowired
	private ProdutosCentralEstoqueClient produtosCentralEstoqueClient;
	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;
	@Autowired
	private SchedulerPostAnuncioProdutoMercadoLivre schedulerPostAnuncioProdutoMercadoLivre;

	@GetMapping(path = "/produtosML/{idProduto}/descricao")
	private String obterDescricaoMercadoLivreParaOProduto(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException {
		String retorno = null;
		AnuncioProduto anuncioProduto = anuncioProdutoRepository
				.findFirstByIdEntradaProdutoLikeOrderByDataHoraInclusaoDesc(
						AnuncioProdutoRepository.toParameterLikeIdEntradaProduto(idProduto));
		if (anuncioProduto != null) {
			retorno = anuncioProduto.getDescricao();
		} else {
			ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(idProduto);
			retorno = produto.getDescricao();

		}
		return JSONObject.quote(retorno);
	}

	@GetMapping(path = "/ml/postarAnuncios")
	public void postAnuncios() throws Exception {
		schedulerPostAnuncioProdutoMercadoLivre.postAnunciosProdutosComIdNull();
	}

	@GetMapping(path = "/ml/anuncioProduto/atributos/tipos")
	public List<String> listTipoAtributoAnuncioProdutoML() {
		return UtilsEnum.toArrayOfString(TipoAtributoAnuncioProdutoMLEnum.class);
	}


}
