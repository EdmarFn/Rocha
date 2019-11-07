package br.com.magmatecnologia.services;

import org.dozer.DozerBeanMapper;
import org.dozer.Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.feign.vos.ItemMLVO;
import br.com.magmatecnologia.properties.DadosAutenticacaoSistema;
import io.swagger.client.ApiClient;
import io.swagger.client.ApiException;
import io.swagger.client.Configuration.AuthUrls;
import io.swagger.client.api.DefaultApi;
import io.swagger.client.model.AccessToken;
import io.swagger.client.model.ItemJson;
import io.swagger.client.model.ItemResponse;
import io.swagger.client.model.RefreshToken;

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
		DefaultApi api = newInstanceDefaultApi();
		String url = api.getAuthUrl(dadosAutenticacaoSistema.getRedirectUri(), AuthUrls.MLB);
		return url;
	}

	private DefaultApi newInstanceDefaultApi() {
		DefaultApi api = new DefaultApi(new ApiClient(), dadosAutenticacaoSistema.getClientId(),
				dadosAutenticacaoSistema.getSecretKey());
		return api;
	}
	
	public RefreshToken revalidarToken(String token) throws ApiException {
		DefaultApi api = newInstanceDefaultApi();
		return api.refreshAccessToken(token);
	}
	
	public ItemResponse postarAnuncio(String accessToken, ItemMLVO itemMLVO) throws ApiException {
		DefaultApi api = newInstanceDefaultApi();
//		ItemJson itemJson = new ItemJson();
		Mapper mapper = new DozerBeanMapper();
		ItemJson accessTokenReturn =  
            mapper.map(itemMLVO, ItemJson.class);
		
//		itemJson.set
		ItemResponse response = api.itemsPost(accessToken, accessTokenReturn);
		return response;
	}
}
