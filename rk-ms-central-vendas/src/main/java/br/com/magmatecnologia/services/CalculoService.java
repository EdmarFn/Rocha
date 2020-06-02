package br.com.magmatecnologia.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entitys.Calculo;
import br.com.magmatecnologia.entitys.CalculoEVariavelEOperacao;
import br.com.magmatecnologia.entitys.VariavelEOperacao;
import br.com.magmatecnologia.enums.OperacaoEnum;
import br.com.magmatecnologia.enums.TipoValorEnum;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;
import br.com.magmatecnologia.repositories.CalculoRepository;

@Service
public class CalculoService {

	@Autowired
	private CalculoRepository calculoRepository;

	public Double calcular(Long idCalculo, Double valorBase) throws ItemNaoEncontradoException {
		Double valorRetorno = valorBase;

		Calculo calculo = calculoRepository.findById(idCalculo).get();
		if (calculo == null) {
			throw new ItemNaoEncontradoException();
		}
		List<CalculoEVariavelEOperacao> calculosVariaveisEOperacoes = calculo.getVariaveisEOperacoes();
		List<CalculoEVariavelEOperacao> calculosVariaveisEOperacoesOrdenado = calculosVariaveisEOperacoes.stream()
				.sorted((cvo1, cvo2) -> cvo1.getPosicao().compareTo(cvo2.getPosicao())).collect(Collectors.toList());
		for (CalculoEVariavelEOperacao calculoEVariavelEOperacao : calculosVariaveisEOperacoesOrdenado) {
			VariavelEOperacao variavelEOperacao = calculoEVariavelEOperacao.getVariavelEOperacao();
			Double valorUtilizadoNaOperacao = null;
			TipoValorEnum tipoValorEmQueIncide = variavelEOperacao.getTipoValorEmQueIncide();
			switch (tipoValorEmQueIncide) {
			case FINAL:
				valorUtilizadoNaOperacao = valorRetorno;
				break;
			case PRINCIPAL:
				valorUtilizadoNaOperacao = valorBase;
				break;
			}

			valorRetorno = toResultado(variavelEOperacao, valorUtilizadoNaOperacao);

		}

		return valorRetorno;
	}

	private Double toResultado(VariavelEOperacao variavelEOperacao, Double valorUtilizadoNaOperacao) {
		Double valorRetorno = 0.0;
		OperacaoEnum operacao = variavelEOperacao.getOperacao();
		switch (operacao) {
		case MULTIPLICACAO:
			valorRetorno = valorUtilizadoNaOperacao * variavelEOperacao.getValor();
			break;
		case SOMA:
			valorRetorno = valorUtilizadoNaOperacao + variavelEOperacao.getValor();
			break;
		case DIVISAO:
			valorRetorno = valorUtilizadoNaOperacao / variavelEOperacao.getValor();
			break;
		case SUBTRACAO:
			valorRetorno = valorUtilizadoNaOperacao - variavelEOperacao.getValor();
			break;
		}
		return valorRetorno;
	}
}
