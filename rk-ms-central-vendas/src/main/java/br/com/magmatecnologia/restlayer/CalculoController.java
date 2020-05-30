package br.com.magmatecnologia.restlayer;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.enums.OperacaoEnum;
import br.com.magmatecnologia.enums.TipoValorEnum;
import br.com.magmatecnologia.utils.UtilsEnum;

@RestController
public class CalculoController {

	@GetMapping(path = "/calculos/tiposValor")
	public List<String> listTiposValor(){
		return UtilsEnum.toArrayOfString(TipoValorEnum.class);
	}
	
	@GetMapping(path = "/calculos/operacoes")
	public List<String> listOperacoes(){
		return UtilsEnum.toArrayOfString(OperacaoEnum.class);
	}

//	@ExceptionHandler({ ApiException.class })
//	public void handleException(HttpServletResponse response) {
//		response.setStatus(500);
//	}

}