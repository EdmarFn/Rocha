package br.com.magmatecnologia;

import javax.annotation.PostConstruct;

import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.support.GenericConversionService;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.converters.StringToCalculoEVariavelEOperacaoIDConverter;
import br.com.magmatecnologia.db.entitys.CalculoEVariavelEOperacaoID;
import br.com.magmatecnologia.utils.Constantes;
import lombok.extern.slf4j.Slf4j;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
@EnableCaching
public class RkMsCentralVendasApplication {

//	@Bean
//	Queue queue() {
//		return new Queue(Constantes.QUEUE_RK_MS_CENTRAL_VENDAS, true, false, false);
//	}

//	@Bean
//	Queue queue() {
//		return new Queue(Constantes.QUEUE_RK_MS_CENTRAL_MERCADO_LIVRE, true, false, false);
//	}
//
//	@Bean
//	TopicExchange exchange() {
//		return new TopicExchange(Constantes.TOPIC_EXCHANGE_NOVO_ANUNCIO, true, false);
//	}
//
//	@Bean
//	Binding binding(Queue queue, TopicExchange exchange) {
//		return BindingBuilder.bind(queue).to(exchange).with("*.*");
//	}

//	@Bean
//	SimpleMessageListenerContainer container(ConnectionFactory connectionFactory,
//			MessageListenerAdapter listenerAdapter) {
//		SimpleMessageListenerContainer container = new SimpleMessageListenerContainer();
//		container.setConnectionFactory(connectionFactory);
//		container.setQueueNames(Constantes.QUEUE_RK_MS_CENTRAL_VENDAS);
//		container.setMessageListener(listenerAdapter);
//		return container;
//	}

//	@Bean
//	MessageListenerAdapter listenerAdapter(Object receiver) {
//		return new MessageListenerAdapter(receiver, "receiveMessage");
//	}

	@Component
	public class QueueConfig {

		private AmqpAdmin amqpAdmin;

		public QueueConfig(AmqpAdmin amqpAdmin) {
			this.amqpAdmin = amqpAdmin;
		}

		@PostConstruct
		public void createQueues() {
			amqpAdmin.declareExchange(new TopicExchange(Constantes.TOPIC_EXCHANGE_ANUNCIO_OPERACOES, true, false));
		}
	}

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralVendasApplication.class, args);
	}
	

//	@Component
//	public class MyRunner implements CommandLineRunner {
//
//		@Autowired
//		private SenderNovoAnuncio senderNovoAnuncio;
//		@Override
//		public void run(String... args) throws Exception {
////			rabbitTemplate.setMessageConverter(new Jackson2JsonMessageConverter());
//			AnuncioProdutoVO anuncioProdutoVO = new AnuncioProdutoVO();
//			anuncioProdutoVO.setTitle("teste teste");
//			senderNovoAnuncio.send(anuncioProdutoVO);
////		    receiver.getLatch().await(10000, TimeUnit.MILLISECONDS);
////			String pesquisa = "sr971";
////			List<RegistroZoomVO> registrosZoom = zoomIntegracaoService.obterProdutosEPrecosNoZoom(pesquisa);
////
////			Predicate<? super RegistroZoomVO> predicato = rz -> rz.getNomeProduto().indexOf(pesquisa) != -1
////					|| rz.getNomeProduto().indexOf(pesquisa.toUpperCase()) != -1;
////
////			List<RegistroZoomVO> registros = registrosZoom.stream()
////					.filter(predicato)
////					.collect(Collectors.toList());
////			System.out.println(registrosZoom);
//		}
//
//		static final String topicExchangeName = "spring-boot-exchange";
//
//
//
//	
//	}
	
	@Configuration
	public class MyConfig {

	    @Autowired
	    void conversionService(GenericConversionService defaultConversionService) {
	    	defaultConversionService.addConverter(String.class, CalculoEVariavelEOperacaoID.class, StringToCalculoEVariavelEOperacaoIDConverter::convert);
	    }
	}
	
	
	
	

}
