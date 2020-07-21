package br.com.magmatecnologia.b2w.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;


import lombok.Data;

@Data
@Component
@ConfigurationProperties(prefix = "b2w-config")
public class Configuracoes {

	private Boolean flagPersistApi = Boolean.FALSE;

}
