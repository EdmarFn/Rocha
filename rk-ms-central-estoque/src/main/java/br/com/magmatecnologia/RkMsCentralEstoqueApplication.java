package br.com.magmatecnologia;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class RkMsCentralEstoqueApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralEstoqueApplication.class, args);
	}

}
