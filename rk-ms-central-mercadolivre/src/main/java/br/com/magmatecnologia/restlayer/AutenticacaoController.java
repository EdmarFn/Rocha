package br.com.magmatecnologia.restlayer;

import javax.servlet.http.HttpServletResponse;
import javax.validation.constraints.NotNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.repositories.DadosAutenticacaoMLRepository;
import br.com.magmatecnologia.services.AutenticacaoMLService;
import io.swagger.client.ApiException;

@RestController
public class AutenticacaoController {

	@Autowired
	private DadosAutenticacaoMLRepository dadosAutenticacaoMLRepository;

	@Autowired
	private AutenticacaoMLService autenticacaoMLService;

	@GetMapping(path = "/urlAutenticacao")
	public UrlAutenticacao method(HttpServletResponse httpServletResponse) throws ApiException {
		return new UrlAutenticacao(autenticacaoMLService.obterUrlDeAutenticacao());
	}

	@GetMapping(path = "/redirectUriML")
	public void method(@RequestParam("code") @NotNull String codigo) throws ApiException {
		if(codigo == null || codigo.equals("")) {
			throw new NullPointerException();
		}
		DadosAutenticacaoML dadosAutenticacao = new DadosAutenticacaoML();
		dadosAutenticacao.setFlagPadrao(Boolean.TRUE);
		dadosAutenticacao.setToken(codigo);
		dadosAutenticacaoMLRepository
				.save(dadosAutenticacao);
	}

	@ExceptionHandler({ ApiException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(500);
	}

	class UrlAutenticacao {

		private String value;

		public UrlAutenticacao(String value) {
			this.value = value;
		}

		public String getValue() {
			return value;
		}

	}

}
