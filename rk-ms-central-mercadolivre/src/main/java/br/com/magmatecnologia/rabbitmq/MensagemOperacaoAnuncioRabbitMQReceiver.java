package br.com.magmatecnologia.rabbitmq;

import org.springframework.amqp.rabbit.annotation.RabbitHandler;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.beans.factory.annotation.Autowired;

import br.com.magmatecnologia.anuncios.rabbitmq.vos.MensagemOperacaoAnuncioRabbitMQ;
import br.com.magmatecnologia.anuncios.rabbitmq.vos.enums.TipoMensagemOperacaoAnuncioEnum;
import br.com.magmatecnologia.services.AnuncioMLService;
import br.com.magmatecnologia.utils.Constantes;

@RabbitListener(queues = Constantes.QUEUE_RK_MS_CENTRAL_MERCADO_LIVRE)
public class MensagemOperacaoAnuncioRabbitMQReceiver {

	@Autowired
	private AnuncioMLService anuncioMLService;

	@RabbitHandler
	public void receive(MensagemOperacaoAnuncioRabbitMQ mensagem) {
		TipoMensagemOperacaoAnuncioEnum tipoMensagemOperacaoAnuncioEnum = mensagem.getTipoMensagemOperacaoAnuncioEnum();
		switch (tipoMensagemOperacaoAnuncioEnum) {
		case NOVO_ANUNCIO:
			anuncioMLService.anunciar(mensagem.getIdAnuncioProduto());
			break;
		default:
			// TODO
		}
	}
}
