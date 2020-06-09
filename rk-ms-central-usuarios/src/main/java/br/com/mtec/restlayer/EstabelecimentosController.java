package br.com.mtec.restlayer;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.mtec.entities.Estabelecimento;
import br.com.mtec.repositorylayer.EstabelecimentoRepository;

@RestController
public class EstabelecimentosController {

	@Autowired
	private EstabelecimentoRepository estabelecimentoRepository;

	@GetMapping(path = "/estabelecimentos")
	public List<Estabelecimento> listRootCategories(@RequestParam("flagAtivo") Boolean flagAtivo) {
		if (flagAtivo == null) {
			return null;
		}
		return estabelecimentoRepository.findByFlagAtivo(flagAtivo);
	}

//	@ExceptionHandler({ ApiException.class })
//	public void handleException(HttpServletResponse response) {
//		response.setStatus(500);
//	}

}
