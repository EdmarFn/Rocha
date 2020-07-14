package br.com.magmatecnologia.rabbitmq;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.anuncios.rabbitmq.vos.MensagemOperacaoAnuncioRabbitMQ;
import br.com.magmatecnologia.utils.Constantes;

@Component
public class SenderMensagemOperacaoAnuncioRabbitMQ {
	private final RabbitTemplate rabbitTemplate;

	public SenderMensagemOperacaoAnuncioRabbitMQ(RabbitTemplate rabbitTemplate) {
		this.rabbitTemplate = rabbitTemplate;
		this.rabbitTemplate.setMessageConverter(new Jackson2JsonMessageConverter());
	}

	public void send(MensagemOperacaoAnuncioRabbitMQ mensagemOperacaoAnuncioRabbitMQ) {
		rabbitTemplate.convertAndSend(Constantes.TOPIC_EXCHANGE_ANUNCIO_OPERACOES, "foo.bar.baz",
				mensagemOperacaoAnuncioRabbitMQ);

	}
}
