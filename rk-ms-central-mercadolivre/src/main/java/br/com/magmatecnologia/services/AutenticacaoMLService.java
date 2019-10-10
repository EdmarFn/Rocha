package br.com.magmatecnologia.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.properties.DadosAutenticacaoSistema;
import io.swagger.client.ApiClient;
import io.swagger.client.ApiException;
import io.swagger.client.Configuration.AuthUrls;
import io.swagger.client.api.DefaultApi;
import io.swagger.client.model.AccessToken;

@Service
public class AutenticacaoMLService {

	@Autowired
	private DadosAutenticacaoMLService dadosAutenticacaoMLService;

	@Autowired
	private DadosAutenticacaoSistema dadosAutenticacaoSistema;

	public AccessToken obterAccessToken(Long idEstabelecimento) throws ApiException {
		DadosAutenticacaoML dadosAutenticacao = dadosAutenticacaoMLService.obterPadrao(idEstabelecimento);
		DefaultApi api = new DefaultApi(new ApiClient(), dadosAutenticacaoSistema.getClientId(),
				dadosAutenticacaoSistema.getSecretKey());
		AccessToken response = api.authorize(dadosAutenticacao.getToken(), dadosAutenticacaoSistema.getRedirectUri());
		return response;
	}

	public String obterUrlDeAutenticacao() throws ApiException {
		DefaultApi api = new DefaultApi(new ApiClient(), dadosAutenticacaoSistema.getClientId(),
				dadosAutenticacaoSistema.getSecretKey());
		String url = api.getAuthUrl(dadosAutenticacaoSistema.getRedirectUri(), AuthUrls.MLB);
		return url;
	}
}
