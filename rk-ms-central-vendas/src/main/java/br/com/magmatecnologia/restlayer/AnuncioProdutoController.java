package br.com.magmatecnologia.restlayer;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.anuncios.vos.enums.MarketPlaceEnum;
import br.com.magmatecnologia.db.entitys.anuncios.AnuncioProduto;
import br.com.magmatecnologia.db.entitys.anuncios.enums.TipoAnuncioB2WEnum;
import br.com.magmatecnologia.db.entitys.anuncios.enums.TipoAnuncioMLEnum;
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

	@GetMapping(path = "/anuncioProduto/tipos")
	public List<String> getTiposMarketPlace(@RequestParam("marketPlace") MarketPlaceEnum marketPlaceEnum)
			throws ItemNaoEncontradoException {
		switch (marketPlaceEnum) {
		case MERCADOLIVRE:
			return UtilsEnum.toArrayOfString(TipoAnuncioMLEnum.class);
		case B2W:
			return UtilsEnum.toArrayOfString(TipoAnuncioB2WEnum.class);
		default:

		}
		throw new ItemNaoEncontradoException();
	}

	@ExceptionHandler({ ItemNaoEncontradoException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(404);
	}

}
