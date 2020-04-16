package br.com.magmatecnologia.services;

import java.time.LocalDateTime;
import java.util.List;

import org.dozer.DozerBeanMapper;
import org.dozer.Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.feign.vos.AnuncioProduto;
import br.com.magmatecnologia.properties.DadosAutenticacaoSistema;
import br.com.magmatecnologia.repositories.AccessTokenRepository;
import io.swagger.client.ApiClient;
import io.swagger.client.ApiException;
import io.swagger.client.Configuration.AuthUrls;
import io.swagger.client.api.DefaultApi;
import io.swagger.client.model.ItemJson;
import io.swagger.client.model.ItemResponse;
import io.swagger.client.model.RefreshToken;

@Service
public class AutenticacaoMLService {
	
	@Autowired
	private DadosAutenticacaoMLService dadosAutenticacaoMLService;
	
	@Autowired
	private DadosAutenticacaoSistema dadosAutenticacaoSistema;
	
	@Autowired
	private AccessTokenRepository accessTokenRepository;

	public AccessToken obterAccessToken(Long idEstabelecimento) throws ApiException {
		DadosAutenticacaoML dadosAutenticacao = dadosAutenticacaoMLService.obterPadrao(idEstabelecimento);
		DefaultApi api = new DefaultApi(new ApiClient(), dadosAutenticacaoSistema.getClientId(),
				dadosAutenticacaoSistema.getSecretKey());
		AccessToken accessToken = obterUltimoAccessToken(idEstabelecimento);
		if(accessToken == null) {
			accessToken = gerarNovoAccessToken(dadosAutenticacao, api);
		} else if(!accessToken.isVigente()) {
			accessToken = renovarAccessToken(accessToken, api);
		}
		
		return accessToken;
	}

	private AccessToken gerarNovoAccessToken(DadosAutenticacaoML dadosAutenticacao, DefaultApi api)
			throws ApiException {
		LocalDateTime instanteGeracao = LocalDateTime.now();
		String accessToken = dadosAutenticacao.getToken();
		io.swagger.client.model.AccessToken response = api.authorize(accessToken, dadosAutenticacaoSistema.getRedirectUri());
		
		AccessToken accessTokenNew = AccessToken.cast(response);
		accessTokenNew.setInstanteGeracao(instanteGeracao);
		accessTokenNew.setIdEstabelecimento(dadosAutenticacao.getIdEstabelecimento());
		return accessTokenRepository.save(accessTokenNew);
	}
	
	private AccessToken renovarAccessToken(AccessToken accessToken, DefaultApi api)
			throws ApiException {
		LocalDateTime instanteGeracao = LocalDateTime.now();
		RefreshToken refreshAccessTokenObject = api.refreshAccessToken(accessToken.getAccess_token());
		AccessToken accessTokenNew = AccessToken.cast(refreshAccessTokenObject);
		accessTokenNew.setInstanteGeracao(instanteGeracao);
		accessTokenNew.setIdEstabelecimento(accessToken.getIdEstabelecimento());
		return accessTokenRepository.save(accessTokenNew);
	}
	
	public AccessToken obterUltimoAccessToken(Long idEstabelecimento) {
		List<AccessToken> accessTokens = accessTokenRepository.findFirstByIdEstabelecimento(idEstabelecimento);
		AccessToken retorno = null;
		for (AccessToken accessToken : accessTokens) {
			if(retorno == null) {
				retorno = accessToken;
				continue;
			}
			
			if(retorno.getInstanteGeracao().isBefore(accessToken.getInstanteGeracao())) {
				retorno = accessToken;
				continue;
			}
		}
		return retorno;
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
	
	public ItemResponse postarAnuncio(String accessToken, AnuncioProduto itemMLVO) throws ApiException {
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
