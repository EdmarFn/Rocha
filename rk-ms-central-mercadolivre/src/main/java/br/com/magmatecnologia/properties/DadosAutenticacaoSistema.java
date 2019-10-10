package br.com.magmatecnologia.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import lombok.Data;

@Data
@Component
@ConfigurationProperties(prefix="meli-config")
public class DadosAutenticacaoSistema {
	private Long clientId;
	private String secretKey;
	private String redirectUri;
}
