
package br.com.magmatecnologia.restlayer;

import java.util.ArrayList;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.configuration.DadosRequisicao;
import br.com.magmatecnologia.entities.EntradaProduto;
import br.com.magmatecnologia.entities.EntradaProdutoID;
import br.com.magmatecnologia.entities.Produto;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.repositories.EntradaProdutoRepository;
import br.com.magmatecnologia.repositories.ProdutoRepository;

@RestController
public class ProdutosController {

	@Autowired
	private EntradaProdutoRepository entradaProdutoRepository;

	@Autowired
	private ProdutoRepository produtoRepository;

	@Autowired
	private DadosRequisicao dadosRequisicao;

	@GetMapping(path = "/produtos/ativos")
	private List<Produto> obterProdutosAtivos() {
		Long idEstabelecimentoAtivo = dadosRequisicao.getIdEstabelecimentoAtivo();
		List<EntradaProduto> ativos = idEstabelecimentoAtivo != null
				? entradaProdutoRepository.findByFlagAtivoAndIdEstabelecimento(Boolean.TRUE, idEstabelecimentoAtivo)
				: entradaProdutoRepository.findByFlagAtivo(Boolean.TRUE);
		ArrayList<Produto> produtosRetorno = new ArrayList<Produto>();
		ativos.forEach(a -> {
			if (produtosRetorno.indexOf(a.getProduto()) == -1) {
				produtosRetorno.add(a.getProduto());
			}
		});
		return produtosRetorno;

	}

	@GetMapping(path = "/produtos/{idProduto}/quantidade")
	private Long obterQuantidadeDeProdutosNoEstoque(@PathVariable("idProduto") Long idProduto)
			throws ItemNaoEncontradoException {
		Produto produto = produtoRepository.findById(idProduto).get();
		if (produto == null) {
			throw new ItemNaoEncontradoException();
		}
		List<EntradaProduto> registroEntradaProdutos = entradaProdutoRepository.findByProdutoAndFlagAtivo(produto,
				Boolean.TRUE);
		Long quantidadeNoEstoque = 0L;
		for (EntradaProduto entradaProduto : registroEntradaProdutos) {
			quantidadeNoEstoque += entradaProduto.getQuantidade();
		}
		return quantidadeNoEstoque;

	}

	@GetMapping(path = "/produtos/{idProduto}")
	private Produto obterProduto(@PathVariable("idProduto") Long idProduto) throws ItemNaoEncontradoException {
		Produto produto = produtoRepository.findById(idProduto).get();
		if (produto == null) {
			throw new ItemNaoEncontradoException();
		}
		return produto;

	}

	@GetMapping(path = "/produtos")
	private Produto obterProduto(@RequestParam("sku") String sku) throws ItemNaoEncontradoException {
		EntradaProdutoID entradaProdutoID = EntradaProduto.toEntradaProdutoID(sku);
		Produto produto = produtoRepository.findById(entradaProdutoID.getIdProduto()).get();
		if (produto == null) {
			throw new ItemNaoEncontradoException();
		}
		return produto;

	}

	@ExceptionHandler({ ItemNaoEncontradoException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(404);
	}

}
