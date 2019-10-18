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
	 
//	 @RequestMapping(value= "/**", method=RequestMethod.OPTIONS)
//	 public void corsHeaders(HttpServletResponse response) {
//	     response.addHeader("Access-Control-Allow-Origin", "*");
//	     response.addHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
//	     response.addHeader("Access-Control-Allow-Headers", "origin, content-type, accept, x-requested-with");
//	     response.addHeader("Access-Control-Max-Age", "3600");
//	 }
	
//	 @Bean
//	    public WebMvcConfigurer corsConfigurer() {
//	        return new WebMvcConfigurerAdapter() {
//	            @Override
//	            public void addCorsMappings(CorsRegistry registry) {
//	                registry.addMapping("/**")
//	                        .allowedMethods("*");
//	            }
//	        };
//	    }
	 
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
