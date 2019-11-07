package br.com.magmatecnologia.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import lombok.Data;

@Data
@Component
@ConfigurationProperties(prefix="meli-config")
public class DadosAutenticacaoSistema {
	private Long clientId = 3816608507844777L;
	private String secretKey = "ZrswsnErkGZpZSwe3kRIr2Cedjwk6ESC";
	private String redirectUri = "http://localhost:8180/rk-ms-central-mercadolivre/redirectUriML";
}
