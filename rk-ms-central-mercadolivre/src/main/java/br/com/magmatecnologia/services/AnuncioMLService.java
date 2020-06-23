package br.com.magmatecnologia.services;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.beanutils.BeanUtils;
//import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.ConfiguracaoMultiplicadorAnuncioProduto;
import br.com.magmatecnologia.entities.OpcoesEnvioAnuncioProdutoML;
import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.feign.clients.ItemsMLClient;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeStatusVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoVO;
import br.com.magmatecnologia.feign.vos.DadosProdutoAnunciadoVO;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import io.swagger.client.ApiException;

@Service
public class AnuncioMLService {
	
	@Autowired
	private ItemsMLClient itemsMLClient;
	
	@Autowired
	private MLService mLService;
	
	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;
	
	public List<AnuncioProduto> anunciar(List<AnuncioProduto> anunciosProdutos) {
		List<AnuncioProduto> anunciosRetorno = new ArrayList<AnuncioProduto>();
		anunciosProdutos.forEach(ap -> {
			anunciosRetorno.add(anunciar(ap));
		});
		return anunciosRetorno;
	}

	public AnuncioProduto anunciar(AnuncioProduto anuncioProduto) {
		List<ConfiguracaoMultiplicadorAnuncioProduto> configuracoesMultiplicador = anuncioProduto
				.getConfiguracoesMultiplicador();
		if (configuracoesMultiplicador == null || configuracoesMultiplicador.size() == 0) {
			anuncioProduto = tryPublicarAnuncio(anuncioProduto);
		} else {
			for (ConfiguracaoMultiplicadorAnuncioProduto configuracaoMultiplicadorAnuncioProduto : configuracoesMultiplicador) {
				anuncioProduto.setAvailable_quantity(configuracaoMultiplicadorAnuncioProduto.getAvailable_quantity());
				anuncioProduto.setListing_type_id(configuracaoMultiplicadorAnuncioProduto.getListing_type_id());
				anuncioProduto.setPrice(configuracaoMultiplicadorAnuncioProduto.getPrice());
				anuncioProduto = tryPublicarAnuncio(anuncioProduto);
				configuracaoMultiplicadorAnuncioProduto.setIdMl(anuncioProduto.getId());
				configuracaoMultiplicadorAnuncioProduto
						.setMensagemDeErroNaPublicacao(anuncioProduto.getMensagemDeErroNaPublicacao());
				anuncioProduto.setId(null);
				anuncioProduto.setMensagemDeErroNaPublicacao(null);
			}
		}

		anuncioProdutoRepository.save(anuncioProduto);
		return anuncioProduto;
	}

	private AnuncioProduto tryPublicarAnuncio(AnuncioProduto anuncioProduto) {
		try {
			Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
			AccessToken accessToken;
			accessToken = mLService.obterAccessToken(idEstabelecimento);
			AnuncioProdutoVO anuncioProdutoVO = new AnuncioProdutoVO();
			BeanUtils.copyProperties(anuncioProdutoVO, anuncioProduto);
			DadosProdutoAnunciadoVO dados;
			dados = itemsMLClient.publicarAnuncio(anuncioProdutoVO, accessToken.getAccess_token());
			anuncioProduto.setId(dados.getId());
			anuncioProduto.setMensagemDeErroNaPublicacao(null);
		} catch (ApiException | IllegalAccessException | InvocationTargetException | IntegrationMLException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			anuncioProduto.setMensagemDeErroNaPublicacao(e.getMessage());
		}
		return anuncioProduto;
	}
	


	public void alterarStatusParaClosed(List<AnuncioProduto> anunciosProdutos)
			throws IntegrationMLException, ApiException, IllegalAccessException, InvocationTargetException {
		for (AnuncioProduto anuncioProduto : anunciosProdutos) {
			StatusAnuncioProdutoEnum closed = StatusAnuncioProdutoEnum.closed;
			AnuncioProdutoChangeStatusVO anuncioProdutoChangeStatusVO = new AnuncioProdutoChangeStatusVO();
			anuncioProdutoChangeStatusVO.setStatus(closed.name());
			Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
			AccessToken accessToken = mLService.obterAccessToken(idEstabelecimento);
			anuncioProduto.setStatus(closed);
			itemsMLClient.alterarStatusAnuncio(anuncioProduto.getId(), anuncioProdutoChangeStatusVO,
					accessToken.getAccess_token());
		}
	}

}
