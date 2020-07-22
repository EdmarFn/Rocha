package br.com.magmatecnologia;

import java.io.IOException;
import java.util.Base64;
import java.util.List;

import javax.annotation.PostConstruct;

import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.b2w.exceptions.IntegrationB2wException;
import br.com.magmatecnologia.b2w.feign.clients.CategoryB2WClient;
import br.com.magmatecnologia.b2w.feign.vos.category.CategoryVO;
import br.com.magmatecnologia.b2w.services.AnuncioProdutoB2WService;
import br.com.magmatecnologia.utils.Constantes;
import br.com.magmatecnologia.utils.UtilsHttp;
import feign.Response;
import feign.codec.ErrorDecoder;

//@ComponentScan({ "br.com.magmatecnologia.anuncios.feign.clients.*" })
@SpringBootApplication
@EnableFeignClients
public class RkMsCentralB2WApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralB2WApplication.class, args);
	}

	@Component
	public class QueueConfig {

		private AmqpAdmin amqpAdmin;

		public QueueConfig(AmqpAdmin amqpAdmin) {
			this.amqpAdmin = amqpAdmin;
		}

		@PostConstruct
		public void createQueues() {
			amqpAdmin.declareQueue(new Queue(Constantes.QUEUE_RK_MS_CENTRAL_B2W, true, false, false));
			amqpAdmin.declareExchange(new TopicExchange(Constantes.TOPIC_EXCHANGE_ANUNCIO_OPERACOES, true, false));
		}
	}

	@Component
	public class MyRunner implements CommandLineRunner {

		@Autowired
		private AnuncioProdutoB2WService anuncioProdutoB2WService;

		@Autowired
		private CategoryB2WClient categoryB2WClient;

		@Override
		public void run(String... args) throws Exception {
//			anuncioProdutoB2WService.anunciar(20L);
			byte[] result = Base64.getEncoder().encode("MAGMA:Junior@1014".getBytes());
			String authorization = "Basic " + new String(result);
			List<CategoryVO> categorias = categoryB2WClient.listCategorys(authorization);
			System.out.println(categorias);
		}
	}

	@Component
	public class FeignErrorDecoder implements ErrorDecoder {

		@Override
		public Exception decode(String methodKey, Response response) {
			System.out.println(response.status());
			switch (response.status()) {
			case 100: {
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
					return new IntegrationB2wException(textoBody);
				} catch (IOException e) {
					// TODO Auto-generated catch block
					return new IntegrationB2wException(e);
				}
			}
		}

	}

}
