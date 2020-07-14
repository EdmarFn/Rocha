package br.com.magmatecnologia.db.repositories.handlers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.rest.core.annotation.HandleAfterCreate;
import org.springframework.data.rest.core.annotation.HandleAfterSave;
import org.springframework.data.rest.core.annotation.RepositoryEventHandler;

import br.com.magmatecnologia.anuncios.rabbitmq.vos.MensagemOperacaoAnuncioRabbitMQ;
import br.com.magmatecnologia.anuncios.rabbitmq.vos.enums.TipoMensagemOperacaoAnuncioEnum;
import br.com.magmatecnologia.db.entitys.anuncios.AnuncioProduto;
import br.com.magmatecnologia.rabbitmq.SenderMensagemOperacaoAnuncioRabbitMQ;

@RepositoryEventHandler(AnuncioProduto.class)
public class AnuncioProdutoRepositoryHandler {
	@Autowired
	private SenderMensagemOperacaoAnuncioRabbitMQ sender;

	@HandleAfterCreate
	public void handleAnuncioProdutoAfterSave(AnuncioProduto anuncioProduto) {
		MensagemOperacaoAnuncioRabbitMQ moarmq = MensagemOperacaoAnuncioRabbitMQ.builder()
				.idAnuncioProduto(anuncioProduto.getId())
				.tipoMensagemOperacaoAnuncioEnum(TipoMensagemOperacaoAnuncioEnum.NOVO_ANUNCIO).build();
		sender.send(moarmq);
	}
}
