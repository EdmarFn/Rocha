package br.com.magmatecnologia.restlayer;

import java.util.List;

import javax.servlet.http.HttpServletResponse;
import javax.websocket.server.PathParam;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.magmatecnologia.configuration.DadosRequisicao;
import br.com.magmatecnologia.db.entitys.Calculo;
import br.com.magmatecnologia.db.repositories.CalculoRepository;
import br.com.magmatecnologia.enums.OperacaoEnum;
import br.com.magmatecnologia.enums.TipoValorEnum;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.services.CalculoService;
import br.com.magmatecnologia.utils.UtilsEnum;

@RestController
public class CalculoController {

	@Autowired
	private DadosRequisicao dadosRequisicao;

	@Autowired
	private CalculoRepository calculoRepository;

	@Autowired
	private CalculoService calculoService;

	@GetMapping(path = "/calculos/tiposValor")
	public List<String> listTiposValor() {
		return UtilsEnum.toArrayOfString(TipoValorEnum.class);
	}

	@GetMapping(path = "/calculos/operacoes")
	public List<String> listOperacoes() {
		return UtilsEnum.toArrayOfString(OperacaoEnum.class);
	}

	@GetMapping(path = "/calculos")
	public List<Calculo> listCalculos() {
		Long idEstabelecimentoAtivo = dadosRequisicao.getIdEstabelecimentoAtivo();
		if (idEstabelecimentoAtivo == null) {
		}
		List<Calculo> calculos = idEstabelecimentoAtivo == null ? calculoRepository.findByFlagAtivo(Boolean.TRUE)
				: calculoRepository.findByFlagAtivoAndIdEstabelecimento(Boolean.TRUE, idEstabelecimentoAtivo);

		return calculos;
	}

	@GetMapping(path = "/calculos/{idCalculo}/resultado")
	public Double getValorVenda(@PathVariable("idCalculo") Long idCalculo, @RequestParam("valor") Double valor)
			throws ItemNaoEncontradoException {
		Double resultado = calculoService.calcular(idCalculo, valor);
		resultado = new java.math.BigDecimal(resultado).setScale(2, java.math.RoundingMode.CEILING).doubleValue();
		return resultado;
	}

	@ExceptionHandler({ ItemNaoEncontradoException.class })
	public void handleException(HttpServletResponse response) {
		response.setStatus(404);
	}

}