package br.com.magmatecnologia.restlayer;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.services.ZoomIntegracaoService;
import br.com.magmatecnologia.utils.UtilsMath;
import br.com.magmatecnologia.vos.RegistroZoomVO;

@RestController
public class PesquisaPrecoMercadoController {

	@Autowired
	private ZoomIntegracaoService zoomIntegracaoService;


	@GetMapping(path = "/pesquisa-preco-mercado/{idProduto}/zoom/moda")
	public Double obterModa(@PathVariable("idProduto") Long idProduto) throws IOException {
		List<RegistroZoomVO> registrosZoom = zoomIntegracaoService.obterRegistrosNoZoom(idProduto);
		Double[] precosEncontradosArray = toArrayPrecosEncontrados(registrosZoom);
		Double moda = UtilsMath.toModa(precosEncontradosArray);
		return moda;
	}

	@GetMapping(path = "/pesquisa-preco-mercado/{idProduto}/zoom/lower")
	public Double obterLower(@PathVariable("idProduto") Long idProduto) throws IOException {
		Double[] precosEncontradosArray = obterPrecosEncontradosNoZoomOrdenados(idProduto);
		return precosEncontradosArray[0];
	}

	private Double[] obterPrecosEncontradosNoZoomOrdenados(Long idProduto) throws IOException {
		List<RegistroZoomVO> registrosZoom = zoomIntegracaoService.obterRegistrosNoZoom(idProduto);
		Double[] precosEncontradosArray = toArrayPrecosEncontrados(registrosZoom);
		Arrays.sort(precosEncontradosArray);
		return precosEncontradosArray;
	}

	@GetMapping(path = "/pesquisa-preco-mercado/{idProduto}/zoom/higher")
	public Double obterHigher(@PathVariable("idProduto") Long idProduto) throws IOException {
		Double[] precosEncontradosArray = obterPrecosEncontradosNoZoomOrdenados(idProduto);
		return precosEncontradosArray[precosEncontradosArray.length - 1];
	}

	private Double[] toArrayPrecosEncontrados(List<RegistroZoomVO> registrosZoom) {
		List<Double> precosEncontrados = toListPrecos(registrosZoom);
		Double[] precosEncontradosArray = (Double[]) precosEncontrados.toArray(new Double[precosEncontrados.size()]);
		return precosEncontradosArray;
	}

	private List<Double> toListPrecos(List<RegistroZoomVO> registrosZoom) {
		return registrosZoom.stream().map(rz -> rz.getPreco()).collect(Collectors.toList());
	}

	@ExceptionHandler({ Exception.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(500);
	}
}