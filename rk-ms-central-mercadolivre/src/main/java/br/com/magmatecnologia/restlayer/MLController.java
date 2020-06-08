package br.com.magmatecnologia.restlayer;

import java.io.IOException;
import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.entities.NotificacaoML;
import br.com.magmatecnologia.exceptions.ProcessamentoNotificacaoMLException;
import br.com.magmatecnologia.feign.clients.CategoriasMLClient;
import br.com.magmatecnologia.feign.clients.TiposPublicacaoMLClient;
import br.com.magmatecnologia.feign.vos.CategoriaMLVO;
import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;
import br.com.magmatecnologia.services.NotificacaoService;
import io.swagger.client.ApiException;

@RestController
public class MLController {
	
	@Autowired
	private CategoriasMLClient categoriasMLClient;

	
	@Autowired
	private NotificacaoService notificacaoService;

	@Autowired
	private TiposPublicacaoMLClient tiposPublicacaoMLClient;

	@GetMapping(path = "/ml/categorias/{category_id}/listing_types")
	public List<TipoPublicacaoMLVO> listByCategories(@PathVariable("category_id") String category_id) throws ApiException {
		return tiposPublicacaoMLClient.listByCategories(category_id);
	}
	
	@GetMapping(path = "/ml/categoriasRaiz")
	public List<CategoriaMLVO> listRootCategories(HttpServletResponse httpServletResponse) throws ApiException {
		return categoriasMLClient.listRootCategories();
	}
	
	@GetMapping(path = "/ml/categorias/{category_id_root}")
	public List<CategoriaMLVO> listRootCategories(@PathVariable("category_id_root") String category_id) throws ApiException {
		CategoriaMLVO categorias = categoriasMLClient.findById(category_id);
		return categorias.getChildren_categories();
	}

	@PostMapping(path = "/ml/notificacoes")
	public @ResponseBody ResponseEntity<String> queueNotifications(@RequestBody NotificacaoML notificacaoML)
			throws ApiException, IOException, ProcessamentoNotificacaoMLException {
		notificacaoService.processarNotificacao(notificacaoML);
		return new ResponseEntity<String>("POST Response", HttpStatus.OK);
	}

	@ExceptionHandler({ ApiException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(500);
	}

}
