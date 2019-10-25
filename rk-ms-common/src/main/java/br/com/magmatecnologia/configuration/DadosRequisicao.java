package br.com.magmatecnologia.configuration;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import br.com.magmatecnologia.vos.UserVO;
import lombok.Data;
import lombok.ToString;

@Component(value = "dadosRequisicao")
@RequestScope
@ToString
@Data
public class DadosRequisicao {
	private UserVO user;
	private Long idEstabelecimentoAtivo;
	private String authorizationHeader;
	
	
	
}
