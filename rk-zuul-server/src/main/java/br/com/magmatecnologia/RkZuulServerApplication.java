package br.com.magmatecnologia;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.netflix.zuul.EnableZuulProxy;
import org.springframework.context.annotation.Bean;

import br.com.magmatecnologia.filters.SimpleFilter;

@SpringBootApplication
@EnableZuulProxy
@EnableDiscoveryClient
public class RkZuulServerApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkZuulServerApplication.class, args);
	}
	
	 @Bean
	  public SimpleFilter simpleFilter() {
	    return new SimpleFilter();
	  }
	
//	@Bean
//	public WebMvcConfigurer corsConfigurer() {
//	    return new WebMvcConfigurer() {
//	        public void addCorsMappings(CorsRegistry registry) {
//	            registry.addMapping("/rk-ms-central-estoque/**")
//	                    .allowedOrigins("http://localhost:4200/*")
//	                    .allowedMethods("POST", "GET", "PUT", "DELETE");
//	        }
//	    };
//	}

}
