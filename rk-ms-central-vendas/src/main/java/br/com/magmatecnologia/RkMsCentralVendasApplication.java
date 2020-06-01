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

import br.com.magmatecnologia.converters.StringToCalculoEVariavelEOperacaoIDConverter;
import br.com.magmatecnologia.entitys.CalculoEVariavelEOperacaoID;
import br.com.magmatecnologia.repositories.CalculoEVariavelEOperacaoRepository;
import br.com.magmatecnologia.repositories.CalculoRepository;
import br.com.magmatecnologia.repositories.VariavelEOperacaoRepository;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class RkMsCentralVendasApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralVendasApplication.class, args);
	}
	
	@Component
	public class MyRunner implements CommandLineRunner {
		@Autowired
		private CalculoEVariavelEOperacaoRepository calculoEVariavelEOperacaoRepository;

		@Autowired
		private CalculoRepository calculoRepository;
		
		@Autowired
		private VariavelEOperacaoRepository variavelEOperacaoRepository;
		
		
		@Override
		public void run(String... args) throws Exception {
		}
	
	}
	
//	@Configuration
//	public class WebConfig implements WebMvcConfigurer {
//	 
//	    @Override
//	    public void addFormatters(FormatterRegistry registry) {
////	        registry.addConverterFactory(new StringToCalculoEVariavelEOperacaoIDConverterFactory());
////	        registry.addConverter(new StringToEmployeeConverter());
////	        registry.addConverterFactory(new StringToCalculoEVariavelEOperacaoIDConverterFactory());
//	    }
//	}
	
	@Configuration
	public class MyConfig {

	    @Autowired
	    void conversionService(GenericConversionService defaultConversionService) {
	    	defaultConversionService.addConverter(String.class, CalculoEVariavelEOperacaoID.class, StringToCalculoEVariavelEOperacaoIDConverter::convert);
//	        genericConversionService.addConverter(String.class, DateTime.class, DateTime::parse);
//	        genericConversionService.addConverter(String.class, EnumState.class, EnumState::valueOf);
	    }
	}
	
//	@Configuration
//	public class ConverterProvider {
//
//	    @Bean
//	    public ConversionService conversionService() {
//	        ConversionService conversionService = new GenericConversionService();
//	        return conversionService;
//	    }
//	}
	
	
	

}
