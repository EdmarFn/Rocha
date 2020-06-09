package br.com.magmatecnologia.restlayer;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.feign.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.vos.ProdutoVO;

@RestController
public class ProdutosMLController {

	@Autowired
	private ProdutosCentralEstoqueClient produtosCentralEstoqueClient;


	@GetMapping(path = "/produtosML/{idProduto}/descricao")
	private String obterDescricaoMercadoLivreParaOProduto(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException {
		ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(idProduto);
		return produto.getDescricao();

	}


}
