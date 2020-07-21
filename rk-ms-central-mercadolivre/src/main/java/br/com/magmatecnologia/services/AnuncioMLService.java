package br.com.magmatecnologia.services;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;

import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.collections.CollectionUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import br.com.magmatecnologia.anuncios.feign.clients.AnuncioProdutoClient;
import br.com.magmatecnologia.anuncios.vos.DefinicoesMarketPlaceVO;
import br.com.magmatecnologia.anuncios.vos.enums.MarketPlaceEnum;
import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.ConfiguracaoMultiplicadorAnuncioProduto;
import br.com.magmatecnologia.entities.RelacaoCategoriaProdutoCategoriaML;
import br.com.magmatecnologia.entities.enums.ListingTypeMLEnum;
import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.entities.enums.TipoAtributoAnuncioProdutoMLEnum;
import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.exceptions.PublicacaoAnuncioException;
import br.com.magmatecnologia.feign.clients.ItemsMLClient;
import br.com.magmatecnologia.feign.clients.TiposPublicacaoMLClient;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeDeletedVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoChangeStatusVO;
import br.com.magmatecnologia.feign.vos.AnuncioProdutoMLVO;
import br.com.magmatecnologia.feign.vos.AtributoVO;
import br.com.magmatecnologia.feign.vos.DadosProdutoAnunciado;
import br.com.magmatecnologia.feign.vos.DescriptionItemMLVO;
import br.com.magmatecnologia.feign.vos.PictureItemMLVO;
import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;
import br.com.magmatecnologia.integration.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.integration.enums.centralestoque.TipoAtributoProdutoEnum;
import br.com.magmatecnologia.integration.vos.centralestoque.AtributoProdutoVO;
import br.com.magmatecnologia.integration.vos.centralestoque.CategoriaProdutoVO;
import br.com.magmatecnologia.integration.vos.centralestoque.ProdutoVO;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import br.com.magmatecnologia.repositories.DadosProdutoAnunciadoRepository;
import br.com.magmatecnologia.repositories.RelacaoCategoriaProdutoCategoriaMLRepository;
import br.com.magmatecnologia.utils.UtilsIterable;
import io.swagger.client.ApiException;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class AnuncioMLService {
	
	@Autowired
	private ItemsMLClient itemsMLClient;
	
	@Autowired
	private AnuncioProdutoClient anuncioProdutoClient;

	@Autowired
	private MLService mLService;
	
	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;
	
	@Autowired
	private ProdutosCentralEstoqueClient produtosCentralEstoqueClient;

	@Autowired
	private DadosProdutoAnunciadoRepository dadosProdutoAnunciadoRepository;

	@Autowired
	private RelacaoCategoriaProdutoCategoriaMLRepository relacaoCategoriaProdutoCategoriaMLRepository;

	@Autowired
	private TiposPublicacaoMLClient tiposPublicacaoMLClient;

	public List<AnuncioProduto> anunciar(List<AnuncioProduto> anunciosProdutos) {
		List<AnuncioProduto> anunciosRetorno = new ArrayList<AnuncioProduto>();
		anunciosProdutos.forEach(ap -> {
			anunciosRetorno.add(anunciar(ap));
		});
		return anunciosRetorno;
	}

	public String toListingTypeId(String tipoAnuncioFromVendas) {
		List<TipoPublicacaoMLVO> tiposPublicacaoML = tiposPublicacaoMLClient.list();
		for (TipoPublicacaoMLVO tipoPublicacaoMLVO : tiposPublicacaoML) {
			if (tipoPublicacaoMLVO.getName().equalsIgnoreCase(tipoAnuncioFromVendas.trim())) {
				return tipoPublicacaoMLVO.getId();
			}
		}
		return null;
	}

	@Transactional(propagation = Propagation.REQUIRES_NEW)
	public void anunciar(Long idAnuncioProduto)
			throws PublicacaoAnuncioException, ApiException, IntegrationMLException {
		br.com.magmatecnologia.anuncios.vos.AnuncioProdutoVO anuncioProdutoVO = anuncioProdutoClient
				.getById(idAnuncioProduto);
		ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(anuncioProdutoVO.getSku());
		String category_id = obterCategoryId(produto);
		List<DefinicoesMarketPlaceVO> definicoes = DefinicoesMarketPlaceVO.toDefinicoesOf(anuncioProdutoVO,
				MarketPlaceEnum.MERCADOLIVRE);
		for (DefinicoesMarketPlaceVO definicaoMl : definicoes) {
			String listing_type_id = toListingTypeId(definicaoMl.getTipoAnuncio());
			if (listing_type_id == null) {
				throw new IntegrationMLException("Listing type não foi encontrado");
			}
			AnuncioProdutoMLVO anuncioProdutoMLVO = AnuncioProdutoMLVO.builder().title(anuncioProdutoVO.getTitle())
					.category_id(category_id)
					.price(definicaoMl.getPreco()).currency_id("BRL").available_quantity(definicaoMl.getQuantidade())
					.buying_mode("buy_it_now").listing_type_id(listing_type_id).condition("new")
					.description(DescriptionItemMLVO.builder().plain_text(anuncioProdutoVO.getDescricao()).build())
					.build();
			List<String> imagensUrls = anuncioProdutoVO.getImagensUrls();
			List<PictureItemMLVO> pictures = new ArrayList<PictureItemMLVO>();
			for (String imagemUrl : imagensUrls) {
				pictures.add(PictureItemMLVO.builder().source(imagemUrl).build());
			}
			anuncioProdutoMLVO.setPictures(pictures);

			List<AtributoVO> listOfAtributosMl = toListOfAtributosMl(produto);
			anuncioProdutoMLVO.setAttributes(listOfAtributosMl);

			Long idEstabelecimento = anuncioProdutoVO.getIdEstabelecimento();
			AccessToken accessToken;
			accessToken = mLService.obterAccessToken(idEstabelecimento);
			DadosProdutoAnunciado dados = itemsMLClient.publicarAnuncio(anuncioProdutoMLVO,
					accessToken.getAccess_token());
			dados.setIdAnuncioProduto(idAnuncioProduto);
			dadosProdutoAnunciadoRepository.save(dados);
		}
		
		// TODO
	}



	@Transactional(propagation = Propagation.REQUIRES_NEW)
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
			AnuncioProdutoMLVO anuncioProdutoVO = new AnuncioProdutoMLVO();
			copyProperties(anuncioProdutoVO, anuncioProduto);
			ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(anuncioProduto.getIdProduto());
			if (produto == null) {
				throw new PublicacaoAnuncioException(
						"Produto com id " + anuncioProduto.getIdProduto() + " não foi encontrado");
			}
			String category_id = obterCategoryId(produto);
			anuncioProdutoVO.setCategory_id(category_id);

			ArrayList<AtributoVO> atributosDoAnuncioML = toListOfAtributosMl(produto);
			anuncioProdutoVO.setAttributes(atributosDoAnuncioML);
			DadosProdutoAnunciado dados;
			dados = itemsMLClient.publicarAnuncio(anuncioProdutoVO, accessToken.getAccess_token());
			return dados.getIdMl();
		} catch (ApiException | IllegalAccessException | InvocationTargetException | IntegrationMLException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			throw new PublicacaoAnuncioException(e);
		}
	}

	private String obterCategoryId(ProdutoVO produto) throws PublicacaoAnuncioException {
		CategoriaProdutoVO categoriaProduto = produto.getCategoriaProduto();
		if (categoriaProduto == null) {
			throw new PublicacaoAnuncioException(
					"Uma categoria deve ser vinculada ao produto: " + produto.getNome() + ", id: " + produto.getId());
		}
		RelacaoCategoriaProdutoCategoriaML relacaoCategoriaProdutoCategoriaML = relacaoCategoriaProdutoCategoriaMLRepository
				.findFirstByIdCategoriaProdutoOrderByDataHoraInclusaoDesc(categoriaProduto.getId());
		if (relacaoCategoriaProdutoCategoriaML == null) {
			throw new PublicacaoAnuncioException(
					"Uma relação entre a categoria " + categoriaProduto.getNome() + " (id: " + categoriaProduto.getId()
							+ ")" + " e as categorias do mercado livre deve ser cadastrada");
		}

		String category_id = relacaoCategoriaProdutoCategoriaML.getCategory_id() != null
				? relacaoCategoriaProdutoCategoriaML.getCategory_id()
				: relacaoCategoriaProdutoCategoriaML.getCategory_before_leaf();
		return category_id;
	}

	private ArrayList<AtributoVO> toListOfAtributosMl(ProdutoVO produto) {
		ArrayList<AtributoVO> atributosDoAnuncioML = new ArrayList<AtributoVO>();
		for (AtributoProdutoVO atributoProdutoVO : produto.getAtributos()) {
			TipoAtributoAnuncioProdutoMLEnum tipoAtributoML = toTipoAtributoML(
					atributoProdutoVO.getTipoAtributoProdutoEnum());
			if (tipoAtributoML == null) {
				log.warn(atributoProdutoVO + ", id: " + atributoProdutoVO.getId() + ", não pode ser definido"
						+ ", pois não tem um correspondente no mercado livre");
				continue;
			}
			atributosDoAnuncioML.add(new AtributoVO(tipoAtributoML.toString(), atributoProdutoVO.getValue()));
		}
		atributosDoAnuncioML.add(
				new AtributoVO(TipoAtributoAnuncioProdutoMLEnum.BRAND.toString(), produto.getFabricante().getNome()));
		return atributosDoAnuncioML;
	}

	private TipoAtributoAnuncioProdutoMLEnum toTipoAtributoML(TipoAtributoProdutoEnum tipoAtributoEnum) {
		TipoAtributoAnuncioProdutoMLEnum tipoAtributoAnuncioProdutoMLEnum = null;

		switch (tipoAtributoEnum) {
		case ALTURA:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.HEIGHT;
			break;
		case LARGURA:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.WIDTH;
			break;
		case PROFUNDIDADE:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.DEPTH;
			break;
		case ALTURA_PACOTE:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.PACKAGE_HEIGHT;
			break;
		case LARGURA_PACOTE:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.PACKAGE_WIDTH;
			break;
		case PROFUNDIDADE_PACOTE:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.PACKAGE_LENGTH;
			break;
		case EAN:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.EAN;
			break;
		case PESO_PACOTE:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.PACKAGE_WEIGHT;
			break;
		case MODELO:
			tipoAtributoAnuncioProdutoMLEnum = TipoAtributoAnuncioProdutoMLEnum.MODEL;
			break;
		default: 
			break;
		}
		return tipoAtributoAnuncioProdutoMLEnum; 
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
						try {
							itemsMLClient.alterarStatusAnuncio(idMl, anuncioProdutoChangeStatusVO,
									accessToken.getAccess_token());
						} catch (IntegrationMLException e) {
							boolean seErroCausadoPorAnuncioJaInativo = seErroCausadoPorAnuncioJaInativo(e);
							if (!seErroCausadoPorAnuncioJaInativo) {
								throw e;
							}
						}
					}
				}
			}
			anuncioProdutoRepository.save(anuncioProduto);
		}
	}

	private boolean seErroCausadoPorAnuncioJaInativo(IntegrationMLException e) {
		return e.getMessage().indexOf("Cannot update item") != -1
				&& e.getMessage().indexOf("status:inactive") != -1;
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
