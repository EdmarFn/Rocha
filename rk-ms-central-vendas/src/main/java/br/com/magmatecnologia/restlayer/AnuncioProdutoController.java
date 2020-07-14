package br.com.magmatecnologia.restlayer;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.db.entitys.anuncios.AnuncioProduto;
import br.com.magmatecnologia.db.entitys.anuncios.enums.MarketPlaceEnum;
import br.com.magmatecnologia.db.repositories.anuncios.AnuncioProdutoRepository;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.utils.UtilsEnum;

@RestController
public class AnuncioProdutoController {

	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;

	@GetMapping(path = "/anuncioProduto/{id}")
	public AnuncioProduto getById(@PathVariable("id") Long id) throws ItemNaoEncontradoException {
		AnuncioProduto anuncioProduto = anuncioProdutoRepository.findById(id).get();
		if(anuncioProduto == null) {
			throw new ItemNaoEncontradoException();
		}
		return anuncioProduto;
	}

	@GetMapping(path = "/anuncioProduto/marketPlaces")
	public List<String> getTiposMarketPlace() throws ItemNaoEncontradoException {
		return UtilsEnum.toArrayOfString(MarketPlaceEnum.class);
	}

	@ExceptionHandler({ ItemNaoEncontradoException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(404);
	}

}
