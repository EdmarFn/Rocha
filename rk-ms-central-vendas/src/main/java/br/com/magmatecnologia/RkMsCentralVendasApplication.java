package br.com.magmatecnologia;

import java.util.List;
import java.util.function.Predicate;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.support.GenericConversionService;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.converters.StringToCalculoEVariavelEOperacaoIDConverter;
import br.com.magmatecnologia.entitys.CalculoEVariavelEOperacaoID;
import br.com.magmatecnologia.services.ZoomIntegracaoService;
import br.com.magmatecnologia.vos.RegistroZoomVO;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
@EnableCaching
public class RkMsCentralVendasApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralVendasApplication.class, args);
	}
	
	@Component
	public class MyRunner implements CommandLineRunner {
//		@Autowired
//		private CalculoEVariavelEOperacaoRepository calculoEVariavelEOperacaoRepository;
//
//		@Autowired
//		private CalculoRepository calculoRepository;
//		
//		@Autowired
//		private VariavelEOperacaoRepository variavelEOperacaoRepository;
//		@Autowired
//		private ZoomIntegracaoService zoomIntegracaoService;
		
		@Override
		public void run(String... args) throws Exception {

//			String pesquisa = "sr971";
//			List<RegistroZoomVO> registrosZoom = zoomIntegracaoService.obterProdutosEPrecosNoZoom(pesquisa);
//
//			Predicate<? super RegistroZoomVO> predicato = rz -> rz.getNomeProduto().indexOf(pesquisa) != -1
//					|| rz.getNomeProduto().indexOf(pesquisa.toUpperCase()) != -1;
//
//			List<RegistroZoomVO> registros = registrosZoom.stream()
//					.filter(predicato)
//					.collect(Collectors.toList());
//			System.out.println(registrosZoom);
		}
	
	}
	
	@Configuration
	public class MyConfig {

	    @Autowired
	    void conversionService(GenericConversionService defaultConversionService) {
	    	defaultConversionService.addConverter(String.class, CalculoEVariavelEOperacaoID.class, StringToCalculoEVariavelEOperacaoIDConverter::convert);
	    }
	}
	
	
	
	

}
