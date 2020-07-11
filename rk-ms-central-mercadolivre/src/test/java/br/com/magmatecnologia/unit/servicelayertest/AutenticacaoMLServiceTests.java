package br.com.magmatecnologia.unit.servicelayertest;

import static org.mockito.ArgumentMatchers.anyLong;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.mockito.Mockito;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Bean;
import org.springframework.test.context.junit4.SpringRunner;

//import br.com.magmatecnologia.entities.DadosAutenticacaoML;
import br.com.magmatecnologia.services.MLService;
import br.com.magmatecnologia.services.DadosAutenticacaoMLService;

@RunWith(SpringRunner.class)
//@SpringBootTest
public class AutenticacaoMLServiceTests {
	
	 @TestConfiguration
	    static class EmployeeServiceImplTestContextConfiguration {
	  
	        @Bean
	        public MLService autenticacaoMLService() {
	            return new MLService();
	        }
	    }
	 
	@MockBean
	private DadosAutenticacaoMLService dadosAutenticacaoMLService;
//	
//	@Autowired
//	private AutenticacaoMLService autenticacaoMLService;
	
	@Before
	public void setUp() {
//	    DadosAutenticacaoML dados = new DadosAutenticacaoML();
	 
//	    Mockito.when(dadosAutenticacaoMLService.obterPadrao(anyLong()))
//	      .thenReturn(dados);
	}
	
	
	@Test
	public void obterAccessToken() {
//		String urlDeAutenticacao = autenticacaoMLService.obterUrlDeAutenticacao();
//		assertThat(accessToken).isNotNull();
//		assertThat(accessToken.getAccess_token()).isNotNull();
	}

}
