package br.com.mtec;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.stereotype.Component;

import lombok.extern.slf4j.Slf4j;

@SpringBootApplication
@EnableConfigurationProperties(AppProperties.class)
@EnableCaching
@EnableDiscoveryClient
@Slf4j
public class CentralUsuariosApplication {

	public static void main(String[] args) {
		SpringApplication.run(CentralUsuariosApplication.class, args);
	}

	@Component
	public class MyRunner implements CommandLineRunner {

		@Override
		public void run(String... args) throws Exception {
			log.info("teste");
		}
	}

}
