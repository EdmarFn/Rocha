package br.com.magmatecnologia.services;

import java.lang.reflect.InvocationTargetException;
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
	
//	@Autowired
//	private AnuncioProdutoRepository anuncioProdutoRepository;
	
	@Autowired
	private ItemsMLClient itemsMLClient;
	
	@Autowired
	private AutenticacaoMLService autenticacaoMLService;
	
	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;
	
	public DadosProdutoAnunciadoVO anunciar(AnuncioProduto anuncioProduto) throws ApiException, IntegrationMLException {
		Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
		AccessToken accessToken = autenticacaoMLService.obterAccessToken(idEstabelecimento);
		AnuncioProdutoVO anuncioProdutoVO = new AnuncioProdutoVO();
		try {
			BeanUtils.copyProperties(anuncioProdutoVO, anuncioProduto);
		} catch (IllegalAccessException | InvocationTargetException e1) {
			e1.printStackTrace();
		}
		DadosProdutoAnunciadoVO dados = itemsMLClient.publicarAnuncio(anuncioProdutoVO, accessToken.getAccess_token());
		anuncioProduto.setId(dados.getId());
		anuncioProdutoRepository.save(anuncioProduto);
		return dados;
	}
	
	public void anunciar(List<AnuncioProduto> anunciosProdutos) {
		anunciosProdutos.forEach(ap -> {
			try {
				try {
					DadosProdutoAnunciadoVO dados = anunciar(ap);
				} catch (IntegrationMLException e) {
					String erroRetornoJson = e.getMessage();
					System.out.println(erroRetornoJson);
					e.printStackTrace();
				}
			} catch (ApiException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
		});
	}
	
	
}
