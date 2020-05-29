package br.com.magmatecnologia;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class RkMsCentralVendasApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralVendasApplication.class, args);
	}

}
