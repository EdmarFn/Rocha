package br.com.magmatecnologia.services;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.collections.CollectionUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.ConfiguracaoMultiplicadorAnuncioProduto;
import br.com.magmatecnologia.entities.RelacaoCategoriaProdutoCategoriaML;
import br.com.magmatecnologia.entities.enums.ListingTypeMLEnum;
import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.exceptions.PublicacaoAnuncioException;
import br.com.magmatecnologia.feign.clients.ItemsMLClient;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeDeletedVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeStatusVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoVO;
import br.com.magmatecnologia.feign.vos.DadosProdutoAnunciadoVO;
import br.com.magmatecnologia.integration.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.integration.vos.centralestoque.CategoriaProdutoVO;
import br.com.magmatecnologia.integration.vos.centralestoque.ProdutoVO;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import br.com.magmatecnologia.repositories.RelacaoCategoriaProdutoCategoriaMLRepository;
import br.com.magmatecnologia.utils.UtilsIterable;
import io.swagger.client.ApiException;

@Service
public class AnuncioMLService {
	
	@Autowired
	private ItemsMLClient itemsMLClient;
	
	@Autowired
	private MLService mLService;
	
	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;
	
	@Autowired
	private ProdutosCentralEstoqueClient produtosCentralEstoqueClient;

	@Autowired
	private RelacaoCategoriaProdutoCategoriaMLRepository relacaoCategoriaProdutoCategoriaMLRepository;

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
			try {
				String id = tryPublicarAnuncio(anuncioProduto);
				anuncioProduto.setId(id);
			} catch (PublicacaoAnuncioException e) {
				anuncioProduto.setMensagemDeErroNaPublicacao(e.getMessage());
			}
		} else {
			for (ConfiguracaoMultiplicadorAnuncioProduto configuracaoMultiplicadorAnuncioProduto : configuracoesMultiplicador) {
				if (configuracaoMultiplicadorAnuncioProduto.seJaPublicado()) {
					continue;
				}
				configuracaoMultiplicadorAnuncioProduto.getIdsMl().clear();
				Long qntdIteracao = 1L;
				Long available_quantity = configuracaoMultiplicadorAnuncioProduto.getAvailable_quantity();
				if (configuracaoMultiplicadorAnuncioProduto.getListing_type_id()
						.equals(ListingTypeMLEnum.free.name())) {
					qntdIteracao = available_quantity;
					available_quantity = 1L;
				}

				for (int i = 0; i < qntdIteracao; i++) {
					anuncioProduto.setAvailable_quantity(available_quantity);
					anuncioProduto.setListing_type_id(configuracaoMultiplicadorAnuncioProduto.getListing_type_id());
					anuncioProduto.setPrice(configuracaoMultiplicadorAnuncioProduto.getPrice());
					try {
						String id = tryPublicarAnuncio(anuncioProduto);
						configuracaoMultiplicadorAnuncioProduto.getIdsMl().add(id);
					} catch (PublicacaoAnuncioException e) {
						if (UtilsIterable.sePrimeiraIteracao(i)) {
							configuracaoMultiplicadorAnuncioProduto
									.setMensagemDeErroNaPublicacao(e.getMessage());
						} else {
							configuracaoMultiplicadorAnuncioProduto.setMensagemDeErroNaPublicacao(
									configuracaoMultiplicadorAnuncioProduto.getMensagemDeErroNaPublicacao() + "; "
											+ e.getMessage());
						}
						e.printStackTrace();
						break;
					}
				}
			}
		}

		anuncioProdutoRepository.save(anuncioProduto);
		return anuncioProduto;
	}

	private String tryPublicarAnuncio(AnuncioProduto anuncioProduto) throws PublicacaoAnuncioException {
		try {
			Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
			AccessToken accessToken;
			accessToken = mLService.obterAccessToken(idEstabelecimento);
			AnuncioProdutoVO anuncioProdutoVO = new AnuncioProdutoVO();
			copyProperties(anuncioProdutoVO, anuncioProduto);
			ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(anuncioProduto.getIdProduto());
			if (produto == null) {
				throw new PublicacaoAnuncioException(
						"Produto com id " + anuncioProduto.getIdProduto() + " não foi encontrado");
			}
			CategoriaProdutoVO categoriaProduto = produto.getCategoriaProduto();
			if (categoriaProduto == null) {
				throw new PublicacaoAnuncioException(
						"Uma categoria deve ser vinculada ao produto: " + produto.getNome() + ", id: "
								+ anuncioProduto.getIdProduto());
			}
			RelacaoCategoriaProdutoCategoriaML relacaoCategoriaProdutoCategoriaML = relacaoCategoriaProdutoCategoriaMLRepository
					.findFirstByIdCategoriaProdutoOrderByDataHoraInclusaoDesc(categoriaProduto.getId());
			if (relacaoCategoriaProdutoCategoriaML == null) {
				throw new PublicacaoAnuncioException("Uma relação entre a categoria " + categoriaProduto.getNome()
						+ " (id: " + categoriaProduto.getId() + ")"
						+ " e as categorias do mercado livre deve ser cadastrada");
			}

			String category_id = relacaoCategoriaProdutoCategoriaML.getCategory_id() != null
					? relacaoCategoriaProdutoCategoriaML.getCategory_id()
					: relacaoCategoriaProdutoCategoriaML.getCategory_before_leaf();
			anuncioProdutoVO.setCategory_id(category_id);
			DadosProdutoAnunciadoVO dados;
			dados = itemsMLClient.publicarAnuncio(anuncioProdutoVO, accessToken.getAccess_token());
			return dados.getId();
		} catch (ApiException | IllegalAccessException | InvocationTargetException | IntegrationMLException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			throw new PublicacaoAnuncioException(e);
		}
	}
	
	private void copyProperties(Object dest, Object orig) throws IllegalAccessException, InvocationTargetException {
		BeanUtils.copyProperties(dest, orig);
//		DozerBeanMapper dozerBeanMapper = new DozerBeanMapper();
//		AnuncioProdutoVO anuncioProduto = dozerBeanMapper.map(orig, AnuncioProdutoVO.class);
	}


	public void alterarStatus(List<AnuncioProduto> anunciosProdutos, StatusAnuncioProdutoEnum status)
			throws IntegrationMLException, ApiException, IllegalAccessException, InvocationTargetException {
		for (AnuncioProduto anuncioProduto : anunciosProdutos) {
			AnuncioProdutoChangeStatusVO anuncioProdutoChangeStatusVO = new AnuncioProdutoChangeStatusVO();
			anuncioProdutoChangeStatusVO.setStatus(status.name());
			Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
			AccessToken accessToken = mLService.obterAccessToken(idEstabelecimento);
			anuncioProduto.setStatus(status);
			if (CollectionUtils.isEmpty(anuncioProduto.getConfiguracoesMultiplicador())) {
				String idAnuncio = anuncioProduto.getId();
				itemsMLClient.alterarStatusAnuncio(idAnuncio, anuncioProdutoChangeStatusVO,
						accessToken.getAccess_token());
			} else {
				for (ConfiguracaoMultiplicadorAnuncioProduto confAnuncioProduto : anuncioProduto
						.getConfiguracoesMultiplicador()) {
					for (String idMl : confAnuncioProduto.getIdsMl()) {
						itemsMLClient.alterarStatusAnuncio(idMl, anuncioProdutoChangeStatusVO,
								accessToken.getAccess_token());
					}
				}
			}
			anuncioProdutoRepository.save(anuncioProduto);
		}
	}

	public void alterarDeleted(List<AnuncioProduto> anunciosProdutos, Boolean value)
			throws IntegrationMLException, ApiException, IllegalAccessException, InvocationTargetException {
		for (AnuncioProduto anuncioProduto : anunciosProdutos) {
			AnuncioProdutoChangeDeletedVO anuncioProdutoChangeDeletedVO = new AnuncioProdutoChangeDeletedVO();
			anuncioProdutoChangeDeletedVO.setDeleted(value);
			Long idEstabelecimento = anuncioProduto.getIdEstabelecimento();
			AccessToken accessToken = mLService.obterAccessToken(idEstabelecimento);
			anuncioProduto.setDeleted(value);
			if (CollectionUtils.isEmpty(anuncioProduto.getConfiguracoesMultiplicador())) {
				String idAnuncio = anuncioProduto.getId();
				itemsMLClient.alterarDeletedAnuncio(idAnuncio, anuncioProdutoChangeDeletedVO,
						accessToken.getAccess_token());
			} else {
				for (ConfiguracaoMultiplicadorAnuncioProduto confAnuncioProduto : anuncioProduto
						.getConfiguracoesMultiplicador()) {
					for (String idMl : confAnuncioProduto.getIdsMl()) {
						itemsMLClient.alterarDeletedAnuncio(idMl, anuncioProdutoChangeDeletedVO,
								accessToken.getAccess_token());
					}
				}
			}
			anuncioProdutoRepository.save(anuncioProduto);
		}
	}

}
