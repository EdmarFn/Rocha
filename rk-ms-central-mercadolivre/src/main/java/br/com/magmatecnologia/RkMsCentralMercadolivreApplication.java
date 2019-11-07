package br.com.magmatecnologia;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.feign.clients.ItemsMLClient;
import br.com.magmatecnologia.feign.vos.DescriptionItemMLVO;
import br.com.magmatecnologia.feign.vos.ItemMLVO;
import br.com.magmatecnologia.feign.vos.PictureItemMLVO;
import br.com.magmatecnologia.repositories.AccessTokenRepository;
import br.com.magmatecnologia.repositories.DadosAutenticacaoMLRepository;
import br.com.magmatecnologia.schedulers.GetDadosDominioMLScheduler;
import br.com.magmatecnologia.services.AutenticacaoMLService;
import br.com.magmatecnologia.services.DadosAutenticacaoMLService;
import feign.Response;
import io.swagger.client.ApiException;
import io.swagger.client.model.AccessToken;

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
		private GetDadosDominioMLScheduler getDadosDominioMLScheduler;
		
		@Autowired
		private AutenticacaoMLService autenticacaoMLService;
		
		@Autowired
		private DadosAutenticacaoMLRepository dadosAutenticacaoMLRepository;
		
		@Autowired
		private DadosAutenticacaoMLService dadosAutenticacaoMLService;
		
		@Autowired
		private AccessTokenRepository accessTokenRepository;
		
		@Autowired
		private ItemsMLClient itemsMLClient;
		
		@Override
		public void run(String... args) throws Exception {
//			gerarAccessToken(2L);
//			getDadosDominioMLScheduler.reportCurrentTime();
			ItemMLVO itemMLVO = new ItemMLVO();
			String category_id = "MLB5802";
			itemMLVO.setCategory_id(category_id);
			itemMLVO.setPrice(10.0);
			itemMLVO.setTitle("Item de test - No Ofertar");
			itemMLVO.setAvailable_quantity(1L);
			itemMLVO.setBuying_mode("buy_it_now");
			DescriptionItemMLVO description = new DescriptionItemMLVO();
			description.setPlain_text("Teste novo anúncio");
			itemMLVO.setDescription(description);
			PictureItemMLVO picture = new PictureItemMLVO();
			picture.setSource("https://www.usinainfo.com.br/1008811-thickbox_default/mini-termo-higrometro-digital-com-sensor-de-temperatura-e-umidade.jpg");
			itemMLVO.getPictures().add(picture);
			itemMLVO.setListing_type_id("MLB");
			itemMLVO.setCurrency_id("BRL");
			long idEstabelecimento = 2L;
			br.com.magmatecnologia.entities.ml.AccessToken accessTokenSavedInDB = accessTokenRepository.findFirstByIdEstabelecimento(idEstabelecimento);
			Response retornoAnuncioPublicado = itemsMLClient.publicarAnuncio(itemMLVO, accessTokenSavedInDB.getAccess_token());
			System.out.println(retornoAnuncioPublicado);
//			ItemResponse retornoPostarAnuncio = autenticacaoMLService.postarAnuncio(accessTokenSavedInDB.getAccess_token(), itemMLVO);
//			System.out.println(retornoPostarAnuncio);
		}
		
//		public UserTestML criarUsuarioTest() {
//			return null;
//		}

		private void gerarAccessToken(Long idEstabelecimento) throws ApiException {
			// necessário abrir url acima no browser
			String urlDeAutenticacao = autenticacaoMLService.obterUrlDeAutenticacao();
			System.out.println("aqui" + urlDeAutenticacao);
			String token = "TG-5dc46fdb1b7a0e000611dde9-132447678";
			DadosAutenticacaoML dadosAutenticacaoML = dadosAutenticacaoMLService.obterPadrao(idEstabelecimento);
			if(dadosAutenticacaoML != null) {
			dadosAutenticacaoML.setToken(token);
			dadosAutenticacaoMLRepository.save(dadosAutenticacaoML);
			} else {
				DadosAutenticacaoML dadosAutenticacaoML2 = new DadosAutenticacaoML();
				dadosAutenticacaoML2.setIdEstabelecimento(idEstabelecimento);
				dadosAutenticacaoML2.setFlagPadrao(Boolean.TRUE);
				dadosAutenticacaoML2.setToken(token);
				dadosAutenticacaoMLRepository.save(dadosAutenticacaoML2);
			}
			AccessToken accessToken = autenticacaoMLService.obterAccessToken(idEstabelecimento);
			br.com.magmatecnologia.entities.ml.AccessToken accessTokenSavedInDB = accessTokenRepository.findFirstByIdEstabelecimento(idEstabelecimento);
			br.com.magmatecnologia.entities.ml.AccessToken accessTokenCasted = br.com.magmatecnologia.entities.ml.AccessToken.cast(accessToken);
			accessTokenCasted.setIdEstabelecimento(idEstabelecimento);
			if(accessTokenSavedInDB != null) {
				accessTokenSavedInDB.definirPropriedades(accessTokenCasted);
				accessTokenRepository.save(accessTokenCasted);
			} else {
				accessTokenRepository.save(accessTokenCasted);
			}
			System.out.println(accessToken);
		}

	}

}
