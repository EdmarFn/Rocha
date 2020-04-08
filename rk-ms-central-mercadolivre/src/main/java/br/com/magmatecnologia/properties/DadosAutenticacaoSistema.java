package br.com.magmatecnologia.properties;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import com.netflix.discovery.EurekaClient;
import com.netflix.discovery.shared.Application;

import lombok.Data;

@Data
@Component
@ConfigurationProperties(prefix="meli-config")
public class DadosAutenticacaoSistema {
	@Autowired
	private EurekaClient discoveryClient;
	
	private Long clientId = 3816608507844777L;
	private String secretKey = "ZrswsnErkGZpZSwe3kRIr2Cedjwk6ESC";
	
	public String getRedirectUri() {
		Application application = discoveryClient.getApplication("RK-MF-CENTRAL-ESTOQUE");
		if(application == null || application.getInstances() == null || application.getInstances().size() == 0) {
			throw new NullPointerException();
		}
		String homePageUrl = application.getInstances().get(0).getHomePageUrl();
		return homePageUrl + "/configuracoes/ml";
	}
		
}
