package br.com.magmatecnologia.restlayer;


import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.beanutils.BeanUtilsBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.configurationprocessor.json.JSONObject;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.AtributoAnuncioProdutoML;
import br.com.magmatecnologia.entities.enums.TipoAtributoAnuncioProdutoMLEnum;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.integration.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import br.com.magmatecnologia.repositories.AtributoAnuncioProdutoMLRepository;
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
	private AtributoAnuncioProdutoMLRepository atributoAnuncioProdutoMLRepository;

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

	@GetMapping(path = "/produtosML/{idProduto}/categoryIdRoot")
	private String obterCategoryIdRootParaOProduto(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException, IllegalAccessException, InvocationTargetException,
			NoSuchMethodException {
		String retorno = (String) toValueOfPropertyOfLastAnuncioProdutoIncluded(idProduto,
				AnuncioProduto.Fields.category_id_root);
		return JSONObject.quote(retorno);
	}

	@GetMapping(path = "/produtosML/{idProduto}/categoryAfterRoot")
	private String obterCategoryAfterRootParaOProduto(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException, IllegalAccessException, InvocationTargetException,
			NoSuchMethodException {
		String retorno = (String) toValueOfPropertyOfLastAnuncioProdutoIncluded(idProduto,
				AnuncioProduto.Fields.category_after_root);
		return JSONObject.quote(retorno);
	}

	@GetMapping(path = "/produtosML/{idProduto}/categoryBeforeLeaf")
	private String obterCategoryBeforeLeafParaOProduto(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException, IllegalAccessException, InvocationTargetException,
			NoSuchMethodException {
		String retorno = (String) toValueOfPropertyOfLastAnuncioProdutoIncluded(idProduto,
				AnuncioProduto.Fields.category_before_leaf);
		return JSONObject.quote(retorno);
	}

	@GetMapping(path = "/produtosML/{idProduto}/title")
	private String obterTtitleParaOProduto(@PathVariable("idProduto") Long idProduto) throws ItemNaoEncontradoException,
			IllegalAccessException, InvocationTargetException, NoSuchMethodException {
		String retorno = (String) toValueOfPropertyOfLastAnuncioProdutoIncluded(idProduto, AnuncioProduto.Fields.title);
		return JSONObject.quote(retorno);
	}

	@GetMapping(path = "/produtosML/{idProduto}/categoryId")
	private String obterCategoryId(@PathVariable("idProduto") Long idProduto) throws ItemNaoEncontradoException,
			IllegalAccessException, InvocationTargetException, NoSuchMethodException {
		String retorno = (String) toValueOfPropertyOfLastAnuncioProdutoIncluded(idProduto,
				AnuncioProduto.Fields.category_id);
		return JSONObject.quote(retorno);
	}

	@GetMapping(path = "/produtosML/{idProduto}/atributos")
	private List<AtributoAnuncioProdutoML> obterAtributos(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException, IllegalAccessException, InvocationTargetException,
			NoSuchMethodException {
		AnuncioProduto anuncioProduto = anuncioProdutoRepository
				.findFirstByIdEntradaProdutoLikeOrderByDataHoraInclusaoDesc(
						AnuncioProdutoRepository.toParameterLikeIdEntradaProduto(idProduto));
		List<AtributoAnuncioProdutoML> anunciosProduto = atributoAnuncioProdutoMLRepository
				.findByAnuncioProdutoIdRK(anuncioProduto.getIdRK());
		return anunciosProduto;
	}

	@GetMapping(path = "/produtosML/{idProduto}/imagensUrls")
	private List<String> obterImagensUrls(@PathVariable("idProduto") Long idProduto) throws ItemNaoEncontradoException,
			IllegalAccessException, InvocationTargetException, NoSuchMethodException {
		List<String> retorno = (List) toValueOfPropertyOfLastAnuncioProdutoIncluded(idProduto,
				AnuncioProduto.Fields.imagensUrls);
		return retorno;
	}

	private Object toValueOfPropertyOfLastAnuncioProdutoIncluded(Long idProduto, String nomeProperty)
			throws IllegalAccessException, InvocationTargetException, NoSuchMethodException {
		Object retorno = null;
		AnuncioProduto anuncioProduto = anuncioProdutoRepository
				.findFirstByIdEntradaProdutoLikeOrderByDataHoraInclusaoDesc(
						AnuncioProdutoRepository.toParameterLikeIdEntradaProduto(idProduto));
		if (anuncioProduto != null) {
			retorno = BeanUtilsBean.getInstance().getPropertyUtils().getNestedProperty(anuncioProduto, nomeProperty);
		} else {
			retorno = null;

		}
		return retorno;
	}

	@GetMapping(path = "/ml/postarAnuncios")
	public void postAnuncios() throws Exception {
		schedulerPostAnuncioProdutoMercadoLivre.postAnunciosProdutosComIdNull();
	}

	@GetMapping(path = "/ml/deletarAnunciosClosed")
	public void deletarAnuncios() throws Exception {
		schedulerPostAnuncioProdutoMercadoLivre.excluirFechados();
	}

	@GetMapping(path = "/ml/anuncioProduto/atributos/tipos")
	public List<String> listTipoAtributoAnuncioProdutoML() {
		return UtilsEnum.toArrayOfString(TipoAtributoAnuncioProdutoMLEnum.class);
	}


}
