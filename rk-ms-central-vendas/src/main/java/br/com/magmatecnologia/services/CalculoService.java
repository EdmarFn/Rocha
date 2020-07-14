package br.com.magmatecnologia.services;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.db.entitys.Calculo;
import br.com.magmatecnologia.db.entitys.CalculoEVariavelEOperacao;
import br.com.magmatecnologia.db.entitys.VariavelEOperacao;
import br.com.magmatecnologia.db.repositories.CalculoRepository;
import br.com.magmatecnologia.enums.OperacaoEnum;
import br.com.magmatecnologia.enums.TipoValorEnum;
import br.com.magmatecnologia.exceptions.ItemNaoEncontradoException;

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
		List<CalculoEVariavelEOperacao> listaCvosSemRepetidos = toListWithMergeDosComMesmaOrdemTipoEOperacao(
				calculo.getVariaveisEOperacoes());
		List<CalculoEVariavelEOperacao> calculosVariaveisEOperacoesOrdenado = listaCvosSemRepetidos.stream()
				.sorted((cvo1, cvo2) -> cvo1.getPosicao().compareTo(cvo2.getPosicao())).collect(Collectors.toList());

		for (CalculoEVariavelEOperacao calculoEVariavelEOperacao : calculosVariaveisEOperacoesOrdenado) {
			VariavelEOperacao variavelEOperacao = calculoEVariavelEOperacao.getVariavelEOperacao();
			TipoValorEnum tipoValorEmQueIncide = variavelEOperacao.getTipoValorEmQueIncide();
			switch (tipoValorEmQueIncide) {
			case FINAL:
				valorRetorno += toResultadoValorFinal(variavelEOperacao, valorRetorno);
				break;
			case PRINCIPAL:
				valorRetorno += toResultado(variavelEOperacao, valorBase);
				break;
			}

		}

		return valorRetorno;
	}

	private List<CalculoEVariavelEOperacao> toListWithMergeDosComMesmaOrdemTipoEOperacao(
			List<CalculoEVariavelEOperacao> calculosVariaveisEOperacoes) {
		List<CalculoEVariavelEOperacao> listaCvosSemRepetidos = new ArrayList<CalculoEVariavelEOperacao>();
		for (CalculoEVariavelEOperacao calculoEVariavelEOperacao : calculosVariaveisEOperacoes) {
			Integer posicaoCvo = obterPosicaoDeVariavelEOperacaoComPosicao(listaCvosSemRepetidos,
					calculoEVariavelEOperacao.getPosicao());
			VariavelEOperacao variavelEOperacaoCandidataInclusao = calculoEVariavelEOperacao.getVariavelEOperacao();

			if (posicaoCvo != -1
					&& calculosVariaveisEOperacoes.get(posicaoCvo).getVariavelEOperacao()
							.getTipoValorEmQueIncide() == variavelEOperacaoCandidataInclusao.getTipoValorEmQueIncide()
					&& calculosVariaveisEOperacoes.get(posicaoCvo).getVariavelEOperacao()
							.getOperacao() == variavelEOperacaoCandidataInclusao.getOperacao()) {
				VariavelEOperacao variavelEOperacaoJaInclusa = calculosVariaveisEOperacoes.get(posicaoCvo)
						.getVariavelEOperacao();
				variavelEOperacaoJaInclusa.setValor(
						variavelEOperacaoJaInclusa.getValor() + variavelEOperacaoCandidataInclusao.getValor());

			} else {
				listaCvosSemRepetidos.add(calculoEVariavelEOperacao);
			}
		}
		return listaCvosSemRepetidos;
	}

	public Integer obterPosicaoDeVariavelEOperacaoComPosicao(List<CalculoEVariavelEOperacao> listaCvo,
			Integer posicao) {
		for (int i = 0; i < listaCvo.size(); i++) {
			CalculoEVariavelEOperacao cvo = listaCvo.get(i);
			if (cvo.getPosicao() == posicao) {
				return i;
			}
		}
		return -1;

	}

	private Double toResultadoValorFinal(VariavelEOperacao variavelEOperacao, Double valorUtilizadoNaOperacao) {

		Double valorRetorno = 0.0;
		OperacaoEnum operacao = variavelEOperacao.getOperacao();
		switch (operacao) {
		case MULTIPLICACAO:
			valorRetorno = (valorUtilizadoNaOperacao / (1 - variavelEOperacao.getValor())) - valorUtilizadoNaOperacao;
			break;
		case SOMA:
			valorRetorno = variavelEOperacao.getValor();
			break;
		case DIVISAO:
			valorRetorno = valorUtilizadoNaOperacao / variavelEOperacao.getValor();
			break;
		case SUBTRACAO:
			valorRetorno = variavelEOperacao.getValor() * (-1);
			break;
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
			valorRetorno = variavelEOperacao.getValor();
			break;
		case DIVISAO:
			valorRetorno = valorUtilizadoNaOperacao / variavelEOperacao.getValor();
			break;
		case SUBTRACAO:
			valorRetorno = variavelEOperacao.getValor() * (-1);
			break;
		}
		return valorRetorno;
	}
}
