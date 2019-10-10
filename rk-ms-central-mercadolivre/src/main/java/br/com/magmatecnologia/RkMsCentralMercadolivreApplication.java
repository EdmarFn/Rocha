package br.com.magmatecnologia;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

import br.com.magmatecnologia.properties.DadosAutenticacaoSistema;

@SpringBootApplication
@EnableDiscoveryClient
@EnableConfigurationProperties(DadosAutenticacaoSistema.class)
public class RkMsCentralMercadolivreApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralMercadolivreApplication.class, args);
	}

}
