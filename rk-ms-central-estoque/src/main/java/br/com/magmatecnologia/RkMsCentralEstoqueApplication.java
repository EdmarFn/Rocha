package br.com.magmatecnologia;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.support.GenericConversionService;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.converters.StringToEntradaProdutoIDConverter;
import br.com.magmatecnologia.entities.EntradaProdutoID;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class RkMsCentralEstoqueApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralEstoqueApplication.class, args);
	}
	
	@Component
	public class MyRunner implements CommandLineRunner {
		
		@Override
		public void run(String... args) throws Exception {
		}
	}

	@Configuration
	public class MyConfig {

		@Autowired
		void conversionService(GenericConversionService defaultConversionService) {
			defaultConversionService.addConverter(String.class, EntradaProdutoID.class,
					StringToEntradaProdutoIDConverter::convert);
		}
	}

}
