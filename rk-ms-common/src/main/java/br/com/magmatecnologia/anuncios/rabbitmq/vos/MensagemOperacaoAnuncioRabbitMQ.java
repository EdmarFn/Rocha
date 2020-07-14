package br.com.magmatecnologia.anuncios.rabbitmq.vos;

import br.com.magmatecnologia.anuncios.rabbitmq.vos.enums.TipoMensagemOperacaoAnuncioEnum;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MensagemOperacaoAnuncioRabbitMQ {
	private TipoMensagemOperacaoAnuncioEnum tipoMensagemOperacaoAnuncioEnum;
	private Long idAnuncioProduto;

}
