package br.com.magmatecnologia;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.feign.vos.AnuncioProduto;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import br.com.magmatecnologia.services.MLService;
import br.com.magmatecnologia.utils.UtilsHttp;
import feign.Response;
import feign.codec.ErrorDecoder;

@SpringBootApplication
//@EnableDiscoveryClient
//@EnableConfigurationProperties(DadosAutenticacaoSistema.class)
@EnableFeignClients
public class RkMsCentralMercadolivreApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralMercadolivreApplication.class, args);
	}
	
	@Component
	public class MyRunner implements CommandLineRunner {
		@Autowired
		private AnuncioProdutoRepository anuncioProdutoRepository;
		
		@Autowired
		private MLService mlService;
		
		
		@Override
		public void run(String... args) throws Exception {
			List<AnuncioProduto> anuncios = anuncioProdutoRepository.findByIdIsNull();
			mlService.anunciar(anuncios);
		}
	
	}
	
	@Component
	public class FeignErrorDecoder implements ErrorDecoder {
	    
	    @Override
	    public Exception decode(String methodKey, Response response) {
	 
	        switch (response.status()){
	            case 100:
	            {
	            		System.out.println("aqui");
	            }
//	            case 404:
//	            {
//	            	System.out.println("aqui404");
////	                     logger.error("Error took place when using Feign client to send HTTP Request. Status code " + response.status() + ", methodKey = " + methodKey);
////	                    return new ResponseStatusException(HttpStatus.valueOf(response.status()), "<You can add error message description here>"); 
	            default:
					try {
						String textoBody;
						textoBody = UtilsHttp.extractBody(response);
						return new IntegrationMLException(textoBody);
					} catch (IOException e) {
						// TODO Auto-generated catch block
						return new IntegrationMLException(e);
					}
	        } 
	    }

	}
	
//	@Component
//	public class MyRunner implements CommandLineRunner {
//
//		@Autowired
//		private GetDadosDominioMLScheduler getDadosDominioMLScheduler;
//		
//		@Autowired
//		private AutenticacaoMLService autenticacaoMLService;
//		
//		@Autowired
//		private DadosAutenticacaoMLRepository dadosAutenticacaoMLRepository;
//		
//		@Autowired
//		private DadosAutenticacaoMLService dadosAutenticacaoMLService;
//		
//		@Autowired
//		private TiposPublicacaoMLClient tiposPublicacaoMLClient;
//		
//		@Autowired
//		private AccessTokenRepository accessTokenRepository;
//		
//		@Autowired
//		private ItemsMLClient itemsMLClient;
//		
//		@Override
//		public void run(String... args) throws Exception {
////			br.com.magmatecnologia.entities.ml.AccessToken accessTokenSavedInDB = accessTokenRepository.findFirstByIdEstabelecimento(2L);
////			if(accessTokenSavedInDB == null) {
////				gerarAccessToken(2L);
////			}
////			getDadosDominioMLScheduler.reportCurrentTime(); nao 
////			postarAnuncio();
//		}
//
//		private void postarAnuncio() throws ApiException, IOException {
//			double preco = 10.0;
//			String category_id = "MLB5802";
//			String titulo = "Item de test - No Ofertar";
//			String condicao = ConditionItemMLEnum.NEW.getValue();
//			String modoVenda = "buy_it_now";
//			String descricao = "Teste novo anúncio";
//			List<TipoPublicacaoMLVO> tiposPublicacao = tiposPublicacaoMLClient.listByCategories(category_id);
//			TipoPublicacaoMLVO tipo = tiposPublicacao.stream().filter(tp -> tp.getId().equals("free")).findAny().orElse(null);
//			String tipoDeListagemId = tipo.getId();
//			
//			ItemMLVO itemMLVO = new ItemMLVO();
//			itemMLVO.setCategory_id(category_id);
//			itemMLVO.setPrice(preco);
//			itemMLVO.setTitle(titulo);
//			itemMLVO.setCondition(condicao);
//			itemMLVO.setAvailable_quantity(1L);
//			itemMLVO.setBuying_mode(modoVenda);
//			DescriptionItemMLVO description = new DescriptionItemMLVO();
//			description.setPlain_text(descricao);
//			itemMLVO.setDescription(description);
//			PictureItemMLVO picture = new PictureItemMLVO();
//			picture.setSource("https://www.usinainfo.com.br/1008811-thickbox_default/mini-termo-higrometro-digital-com-sensor-de-temperatura-e-umidade.jpg");
//			itemMLVO.getPictures().add(picture);
//			itemMLVO.setListing_type_id(tipoDeListagemId);
//			itemMLVO.setCurrency_id("BRL");
//			long idEstabelecimento = 2L;
//			br.com.magmatecnologia.entities.ml.AccessToken accessTokenSavedInDB = accessTokenRepository.findFirstByIdEstabelecimento(idEstabelecimento);
//			Response retornoAnuncioPublicado = itemsMLClient.publicarAnuncio(itemMLVO, accessTokenSavedInDB.getAccess_token());
//			if(retornoAnuncioPublicado.status() == 401) {
//				gerarAccessToken(idEstabelecimento);
//				accessTokenSavedInDB = accessTokenRepository.findFirstByIdEstabelecimento(idEstabelecimento);
//				retornoAnuncioPublicado = itemsMLClient.publicarAnuncio(itemMLVO, accessTokenSavedInDB.getAccess_token());
//			}
//			
//			Body body = retornoAnuncioPublicado.body();
//			if(body != null) {
//				String bodyResponse = org.apache.commons.io.IOUtils.toString(body.asReader());
//				System.out.println("bodyResponse: " + bodyResponse);
//				ObjectMapper mapper = new ObjectMapper();
//				itemMLVO = mapper.readValue(bodyResponse, ItemMLVO.class);
//				
//			}
////			ItemResponse retornoPostarAnuncio = autenticacaoMLService.postarAnuncio(accessTokenSavedInDB.getAccess_token(), itemMLVO);
////			System.out.println(retornoPostarAnuncio);
//		}
//		
////		public UserTestML criarUsuarioTest() {
////			return null;
////		}
//
//		private void gerarAccessToken(Long idEstabelecimento) throws ApiException {
//			// necessário abrir url acima no browser
//			String urlDeAutenticacao = autenticacaoMLService.obterUrlDeAutenticacao();
//			System.out.println("aqui" + urlDeAutenticacao);
//			String token = "TG-5dc9a65b3f9f750006555ab7-132447678";
//			DadosAutenticacaoML dadosAutenticacaoML = dadosAutenticacaoMLService.obterPadrao(idEstabelecimento);
//			if(dadosAutenticacaoML != null) {
//			dadosAutenticacaoML.setToken(token);
//			dadosAutenticacaoMLRepository.save(dadosAutenticacaoML);
//			} else {
//				DadosAutenticacaoML dadosAutenticacaoML2 = new DadosAutenticacaoML();
//				dadosAutenticacaoML2.setIdEstabelecimento(idEstabelecimento);
//				dadosAutenticacaoML2.setFlagPadrao(Boolean.TRUE);
//				dadosAutenticacaoML2.setToken(token);
//				dadosAutenticacaoMLRepository.save(dadosAutenticacaoML2);
//			}
//			AccessToken accessToken = autenticacaoMLService.obterAccessToken(idEstabelecimento);
//			br.com.magmatecnologia.entities.ml.AccessToken accessTokenSavedInDB = accessTokenRepository.findFirstByIdEstabelecimento(idEstabelecimento);
//			br.com.magmatecnologia.entities.ml.AccessToken accessTokenCasted = br.com.magmatecnologia.entities.ml.AccessToken.cast(accessToken);
//			accessTokenCasted.setIdEstabelecimento(idEstabelecimento);
//			if(accessTokenSavedInDB != null) {
//				accessTokenSavedInDB.definirPropriedades(accessTokenCasted);
//				accessTokenRepository.save(accessTokenCasted);
//			} else {
//				accessTokenRepository.save(accessTokenCasted);
//			}
//			System.out.println(accessToken);
//		}
//
//	}

}
