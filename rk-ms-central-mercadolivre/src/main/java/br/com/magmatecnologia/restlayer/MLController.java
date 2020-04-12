package br.com.magmatecnologia.restlayer;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.feign.clients.CategoriasMLClient;
import br.com.magmatecnologia.feign.vos.CategoriaMLVO;
import io.swagger.client.ApiException;

@RestController
public class MLController {
	
	@Autowired
	private CategoriasMLClient categoriasMLClient;

	@GetMapping(path = "/ml/categoriasRaiz")
	public List<CategoriaMLVO> method(HttpServletResponse httpServletResponse) throws ApiException {
		return categoriasMLClient.listRootCategories();
	}	

	@ExceptionHandler({ ApiException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(500);
	}

}
