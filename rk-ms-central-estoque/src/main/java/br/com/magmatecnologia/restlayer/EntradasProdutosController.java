
package br.com.magmatecnologia.restlayer;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.entities.EntradaProduto;
import br.com.magmatecnologia.entities.EntradaProdutoID;
import br.com.magmatecnologia.entities.Produto;
import br.com.magmatecnologia.exceptions.ErroInternoException;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.repositories.EntradaProdutoRepository;
import br.com.magmatecnologia.repositories.ProdutoRepository;

@RestController
public class EntradasProdutosController {

	@Autowired
	private EntradaProdutoRepository entradaProdutoRepository;

	@Autowired
	private ProdutoRepository produtoRepository;

	@GetMapping(path = "/entradasProdutos/")
	private List<EntradaProduto> obterEntradasProdutosPorProduto(@RequestParam("idProduto") Long idProduto)
			throws ItemNaoEncontradoException {
		Produto produto = produtoRepository.findById(idProduto).get();
		if (produto == null) {
			throw new ItemNaoEncontradoException();
		}
		List<EntradaProduto> registroEntradaProdutos = entradaProdutoRepository.findByProdutoAndFlagAtivo(produto,
				Boolean.TRUE);
		return registroEntradaProdutos;

	}

	@GetMapping(path = "/entradasProdutos/{idEntradaProduto}/valorTotal")
	private Double obterValorTotal(@PathVariable("idEntradaProduto") String idEntradaProduto)
			throws ErroInternoException, ItemNaoEncontradoException {
		EntradaProduto entradaProduto = toEntradaProduto(idEntradaProduto);

		return entradaProduto.getValorTotal();

	}

	@GetMapping(path = "/entradasProdutos/{idEntradaProduto}/valorUnitario")
	private Double obterValorUnitario(@PathVariable("idEntradaProduto") String idEntradaProduto)
			throws ErroInternoException, ItemNaoEncontradoException {
		EntradaProduto entradaProduto = toEntradaProduto(idEntradaProduto);

		return entradaProduto.getValorTotal() / entradaProduto.getQuantidade();

	}

	@GetMapping(path = "/entradasProdutos/{idEntradaProduto}/quantidadeDeProdutosDisponiveis")
	private Long obterQuantidadeDisponivel(@PathVariable("idEntradaProduto") String idEntradaProduto)
			throws ErroInternoException, ItemNaoEncontradoException {
		EntradaProduto entradaProduto = toEntradaProduto(idEntradaProduto);

		return entradaProduto.getQuantidade();

	}

	private EntradaProduto toEntradaProduto(String idEntradaProduto)
			throws ErroInternoException, ItemNaoEncontradoException {
		EntradaProdutoID entradaProdutoID = EntradaProduto.toEntradaProdutoID(idEntradaProduto);
		if(entradaProdutoID == null) {
			throw new ErroInternoException("idEntradaProduto está em um formato inválido");
		}
		EntradaProduto entradaProduto = entradaProdutoRepository.findById(entradaProdutoID).get();

		if (entradaProduto == null) {
			throw new ItemNaoEncontradoException();
		}
		return entradaProduto;
	}

	@ExceptionHandler({ ItemNaoEncontradoException.class })
	public void handleExceptionItemNaoEncontrado(HttpServletResponse response) {
		response.setStatus(404);
	}

	@ExceptionHandler({ ErroInternoException.class })
	public void handleExceptionErroInterno(HttpServletResponse response) {
		response.setStatus(500);
	}

}
