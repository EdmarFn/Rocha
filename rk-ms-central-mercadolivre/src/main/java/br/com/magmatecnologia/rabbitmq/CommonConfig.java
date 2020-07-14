package br.com.magmatecnologia.rabbitmq;

import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.rabbit.annotation.EnableRabbit;
import org.springframework.amqp.rabbit.config.SimpleRabbitListenerContainerFactory;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.amqp.core.Queue;


import br.com.magmatecnologia.utils.Constantes;

@EnableRabbit
@Configuration
public class CommonConfig {

    @Autowired
    private ConnectionFactory connectionFactory;

    @Bean
    public AmqpAdmin amqpAdmin() {
        return new RabbitAdmin(this.connectionFactory);
    }

	@Bean
	public MessageConverter messageConverter() {
		final Jackson2JsonMessageConverter converter = new Jackson2JsonMessageConverter();
		return converter;
	}

    @Bean
    public SimpleRabbitListenerContainerFactory rabbitListenerContainerFactory() {
        final SimpleRabbitListenerContainerFactory factory = new SimpleRabbitListenerContainerFactory();
        factory.setConnectionFactory(this.connectionFactory);
		factory.setMessageConverter(messageConverter());
        factory.setConcurrentConsumers(3);
        factory.setMaxConcurrentConsumers(10);
        return factory;
    }

    @Bean
    public RabbitTemplate rabbitTemplate() {
        final RabbitTemplate template = new RabbitTemplate(this.connectionFactory);
		template.setMessageConverter(messageConverter());
        return template;
    }

    @Bean
    public Queue helloQueue() {
		return new Queue(Constantes.QUEUE_RK_MS_CENTRAL_MERCADO_LIVRE, true, false, false);
    }

    @Bean
	public MensagemOperacaoAnuncioRabbitMQReceiver receiver() {
		return new MensagemOperacaoAnuncioRabbitMQReceiver();
    }
}