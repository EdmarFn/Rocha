package br.com.magmatecnologia.schedulers;

import java.lang.reflect.InvocationTargetException;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.ConfiguracaoMultiplicadorAnuncioProduto;
import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.repositories.AnuncioProdutoRepository;
import br.com.magmatecnologia.services.AnuncioMLService;
import io.swagger.client.ApiException;

@Component
public class SchedulerPostAnuncioProdutoMercadoLivre {

	@Autowired
	private AnuncioProdutoRepository anuncioProdutoRepository;

	@Autowired
	private AnuncioMLService mlService;

//	@Scheduled(fixedRate = 300000)
	public void postAnunciosProdutosComIdNull() throws IntegrationMLException, ApiException {
		List<AnuncioProduto> anuncios = anuncioProdutoRepository.findByIdIsNullAndFlagAtivo(Boolean.TRUE);
		anuncios = anuncios.stream().filter(a -> {
			Boolean retorno = false;
			List<ConfiguracaoMultiplicadorAnuncioProduto> confs = a.getConfiguracoesMultiplicador();
			for (ConfiguracaoMultiplicadorAnuncioProduto conf : confs) {
				if (!conf.seJaPublicado()) {
					retorno = true;
					break;
				}
			}
			return retorno;
		}).collect(Collectors.toList());
		mlService.anunciar(anuncios);
		fecharDesativados();
	}

	private void fecharDesativados() throws IntegrationMLException, ApiException {
		List<AnuncioProduto> inativosNaoFechadosNoML = anuncioProdutoRepository
				.findByFlagAtivoAndStatus(Boolean.FALSE, null);
		try {
			mlService.alterarStatus(inativosNaoFechadosNoML, StatusAnuncioProdutoEnum.closed);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

	}

	public void excluirFechados() throws IntegrationMLException, ApiException {
		List<AnuncioProduto> inativosFechadosNoML = anuncioProdutoRepository
				.findByFlagAtivoAndStatusAndDeleted(Boolean.FALSE, StatusAnuncioProdutoEnum.closed, Boolean.FALSE);
		try {
			mlService.alterarDeleted(inativosFechadosNoML, Boolean.TRUE);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

	}


}
