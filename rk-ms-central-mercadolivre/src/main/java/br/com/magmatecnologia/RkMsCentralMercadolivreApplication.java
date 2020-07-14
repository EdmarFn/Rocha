package br.com.magmatecnologia;

import java.io.IOException;

import javax.annotation.PostConstruct;

import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.utils.Constantes;
import br.com.magmatecnologia.utils.UtilsHttp;
import feign.Response;
import feign.codec.ErrorDecoder;

@SpringBootApplication
@EnableFeignClients
public class RkMsCentralMercadolivreApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralMercadolivreApplication.class, args);
	}
	
	@Component
	public class QueueConfig {

		private AmqpAdmin amqpAdmin;

		public QueueConfig(AmqpAdmin amqpAdmin) {
			this.amqpAdmin = amqpAdmin;
		}

		@PostConstruct
		public void createQueues() {
			amqpAdmin.declareQueue(new Queue(Constantes.QUEUE_RK_MS_CENTRAL_MERCADO_LIVRE, true, false, false));
			amqpAdmin.declareExchange(new TopicExchange(Constantes.TOPIC_EXCHANGE_ANUNCIO_OPERACOES, true, false));
		}
	}

//	@Component
//	public class Receiver {
//
//		private CountDownLatch latch = new CountDownLatch(1);
//
//		public void receiveMessage(String message) {
//			System.out.println("Received <" + message + ">");
//			latch.countDown();
//		}
//
//		public CountDownLatch getLatch() {
//			return latch;
//		}
//
//	}
//
//	@Bean
//	Binding binding(Queue queue, TopicExchange exchange) {
//		return BindingBuilder.bind(queue).to(exchange).with("foo.bar.#");
//	}
//
//	@Bean
//	Queue queue() {
//		return new Queue(Constantes.QUEUE_RK_MS_CENTRAL_MERCADO_LIVRE, true, false, false);
//	}
//
//	@Bean
//	TopicExchange exchange() {
//		return new TopicExchange(Constantes.TOPIC_EXCHANGE_NOVO_ANUNCIO, true, false);
//	}

//	@Bean
//	SimpleMessageListenerContainer container(ConnectionFactory connectionFactory,
//			MessageListenerAdapter listenerAdapter) {
//		SimpleMessageListenerContainer container = new SimpleMessageListenerContainer();
//		container.setConnectionFactory(connectionFactory);
//		container.setQueueNames(Constantes.QUEUE_RK_MS_CENTRAL_MERCADO_LIVRE);
//		container.setMessageListener(listenerAdapter);
//		return container;
//	}
//
//	@Bean
//	MessageListenerAdapter listenerAdapter(Receiver receiver) {
//		return new MessageListenerAdapter(receiver, "receiveMessage");
//	}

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

}
