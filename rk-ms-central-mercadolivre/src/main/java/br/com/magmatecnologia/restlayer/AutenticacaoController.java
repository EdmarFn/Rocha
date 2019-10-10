package br.com.magmatecnologia.restlayer;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.services.AutenticacaoMLService;
import io.swagger.client.ApiException;

@RestController
public class AutenticacaoController {
	
	@Autowired
	private AutenticacaoMLService autenticacaoMLService;
	
	@GetMapping(path = "/autenticacao")
	public void method(HttpServletResponse httpServletResponse) throws ApiException {
	    httpServletResponse.setHeader("Location", autenticacaoMLService.obterUrlDeAutenticacao());
	    httpServletResponse.setStatus(302);
	}
	
	@ExceptionHandler({ ApiException.class })
    public void handleException(HttpServletResponse response) {
		response.setStatus(500);
    }
	
}
