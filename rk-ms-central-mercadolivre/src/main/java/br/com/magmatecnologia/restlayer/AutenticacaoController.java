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
import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.repositories.DadosAutenticacaoMLRepository;
import br.com.magmatecnologia.schedulers.SchedulerPostAnuncioProdutoMercadoLivre;
import br.com.magmatecnologia.services.AutenticacaoMLService;
import br.com.magmatecnologia.services.DadosAutenticacaoMLService;
import io.swagger.client.ApiException;

@RestController
public class AutenticacaoController {

	@Autowired
	private DadosAutenticacaoMLRepository dadosAutenticacaoMLRepository;

	@Autowired
	private AutenticacaoMLService autenticacaoMLService;
	
	@Autowired
	private DadosAutenticacaoMLService dadosAutenticacaoMLService;
	
	@Autowired
	private DadosRequisicao dadosRequisicao;
	
	@Autowired
	private SchedulerPostAnuncioProdutoMercadoLivre schedulerPostAnuncioProdutoMercadoLivre;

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
	
	@GetMapping(path = "/ml/test")
	public void method() throws Exception {
		schedulerPostAnuncioProdutoMercadoLivre.postAnunciosProdutosComIdNull();
	}
	
	@PostMapping(path = "/dadosAutenticacao")
	public void salvarDadosAutenticacao(@RequestBody DadosAutenticacaoML dadosAutenticacaoML) throws ApiException {
//		if(codigo == null || codigo.equals("")) {
//			throw new NullPointerException();
//		}
		System.out.println(dadosAutenticacaoML.toString());
		dadosAutenticacaoML.setFlagPadrao(Boolean.FALSE);
		if(obterDadosAutenticacaoMLPadrao() == null) {
			dadosAutenticacaoML.setFlagPadrao(Boolean.TRUE);
		}
		dadosAutenticacaoMLRepository
				.save(dadosAutenticacaoML);
		autenticacaoMLService.obterAccessToken(dadosAutenticacaoML.getIdEstabelecimento());
	}
	
	@SuppressWarnings("rawtypes")
	@GetMapping(path = "/dadosAutenticacao/valido")
	public ResponseEntity dadosAutenticacaoValidos() throws ApiException {
		DadosAutenticacaoML dadosAutenticacaoPadrao = obterDadosAutenticacaoMLPadrao();
		if(dadosAutenticacaoPadrao == null) {
			return ResponseEntity.notFound().build();
		}
		
		return ResponseEntity.ok().build();
	}

	private DadosAutenticacaoML obterDadosAutenticacaoMLPadrao() {
		DadosAutenticacaoML dadosAutenticacaoPadrao = dadosAutenticacaoMLService.obterPadrao(dadosRequisicao.getIdEstabelecimentoAtivo());
		return dadosAutenticacaoPadrao;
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
