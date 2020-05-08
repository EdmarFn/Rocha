package br.com.magmatecnologia.services;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.beanutils.BeanUtils;
//import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.feign.clients.ItemsMLClient;
import br.com.magmatecnologia.feign.vos.AnuncioProduto;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoVO;
import br.com.magmatecnologia.feign.vos.DadosProdutoAnunciadoVO;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import io.swagger.client.ApiException;

@Service
public class MLService {
	
	@Autowired
	private ItemsMLClient itemsMLClient;
	
	@Autowired
	private AutenticacaoMLService autenticacaoMLService;
	
	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;
	
	public AnuncioProduto anunciarAndSync(AnuncioProduto anuncioProduto) throws ApiException {
		anuncioProduto = anunciarAndSync(anuncioProduto);
		anuncioProdutoRepository.save(anuncioProduto);
		return anuncioProduto;
	}

	public AnuncioProduto anunciar(AnuncioProduto anuncioProduto) throws ApiException {
		Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
		AccessToken accessToken = autenticacaoMLService.obterAccessToken(idEstabelecimento);
		AnuncioProdutoVO anuncioProdutoVO = new AnuncioProdutoVO();
		try {
			BeanUtils.copyProperties(anuncioProdutoVO, anuncioProduto);
		} catch (IllegalAccessException | InvocationTargetException e1) {
			e1.printStackTrace();
		}
		try {
			DadosProdutoAnunciadoVO dados;
			dados = itemsMLClient.publicarAnuncio(anuncioProdutoVO, accessToken.getAccess_token());
			anuncioProduto.setId(dados.getId());
		} catch (IntegrationMLException e) {
//			e.printStackTrace();
			anuncioProduto.setMensagemDeErroNaPublicacao(e.getMessage());
		}
		return anuncioProduto;
	}
	
	public List<AnuncioProduto> anunciar(List<AnuncioProduto> anunciosProdutos) {
		List<AnuncioProduto> anunciosRetorno = new ArrayList<AnuncioProduto>();
		anunciosProdutos.forEach(ap -> {
			try {
				anunciosRetorno.add(anunciarAndSync(ap));
			} catch (ApiException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
		});
		return anunciosRetorno;
	}
	
	
}
