package br.com.magmatecnologia.restlayer;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.integration.enums.centralestoque.TipoAtributoProdutoEnum;
import br.com.magmatecnologia.utils.UtilsEnum;

@RestController
public class TipoAtributoProdutoController {

	@GetMapping(path = "/tiposAtributoProduto")
	public List<String> listRootCategories() {
		List<String> retorno = UtilsEnum.toArrayOfString(TipoAtributoProdutoEnum.class);
		return retorno;
	}

//	@ExceptionHandler({ ApiException.class })
//	public void handleException(HttpServletResponse response) {
//		response.setStatus(500);
//	}

}
