package br.com.magmatecnologia.restlayer;

import javax.servlet.http.HttpServletResponse;
import javax.validation.constraints.NotNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.configuration.DadosRequisicao;
import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.services.MLService;
import io.swagger.client.ApiException;

@RestController
public class AutenticacaoController {

	@Autowired
	private MLService mLService;
	
	
	@Autowired
	private DadosRequisicao dadosRequisicao;
	


	@GetMapping(path = "/urlAutenticacao")
	public UrlAutenticacao method(HttpServletResponse httpServletResponse) throws ApiException {
		return new UrlAutenticacao(mLService.obterUrlDeAutenticacao());
	}

	@GetMapping(path = "/redirectUriML")
	public void method(@RequestParam("code") @NotNull String codigo) throws ApiException {
		if(codigo == null || codigo.equals("")) {
			throw new NullPointerException();
		}
		mLService.gerarNovoAccessToken(codigo, dadosRequisicao.getIdEstabelecimentoAtivo());
	}
	
	@PostMapping(path = "/dadosAutenticacao")
	public void salvarDadosAutenticacao(@RequestBody String token) throws ApiException {
		mLService.gerarNovoAccessToken(token, dadosRequisicao.getIdEstabelecimentoAtivo());
	}
	
	@SuppressWarnings("rawtypes")
	@GetMapping(path = "/dadosAutenticacao/valido")
	public ResponseEntity dadosAutenticacaoValidos() throws ApiException {
		AccessToken accessToken = mLService.obterAccessToken(dadosRequisicao.getIdEstabelecimentoAtivo());
		if (accessToken == null) {
			return ResponseEntity.notFound().build();
		}
		
		return ResponseEntity.ok().build();
	}

//	private DadosAutenticacaoML obterDadosAutenticacaoMLPadrao() {
//		DadosAutenticacaoML dadosAutenticacaoPadrao = dadosAutenticacaoMLService.obterPadrao(dadosRequisicao.getIdEstabelecimentoAtivo());
//		return dadosAutenticacaoPadrao;
//	}
	
	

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
