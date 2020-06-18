package br.com.magmatecnologia.schedulers;

import java.lang.reflect.InvocationTargetException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.feign.vos.CategoriaMLVO;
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
		List<AnuncioProduto> anuncios = anuncioProdutoRepository.findByIdIsNull();
		mlService.anunciar(anuncios);
		fecharDesativados();
	}

	private void fecharDesativados() throws IntegrationMLException, ApiException {
		List<AnuncioProduto> inativosNaoFechadosNoML = anuncioProdutoRepository
				.findByFlagAtivoAndStatus(Boolean.FALSE, null);
		try {
			mlService.alterarStatusParaClosed(inativosNaoFechadosNoML);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

	}


	public void salvarCategoriaMLVO(CategoriaMLVO category) {
//		List<CategoriaMLVO> children_categories = category.getChildren_categories();
//		if (children_categories != null && children_categories.size() > 0) {
//			categoriasMLRepository.save(category);
//			for (CategoriaMLVO categorySobIterate : children_categories) {
//				categorySobIterate.setCategoriaSuperior(category);
//				salvarCategoriaMLVO(categorySobIterate);
//			}
////			children_categories.forEach(categorySobIterate -> {
////			});
//		} else {
//			categoriasMLRepository.save(category);
//		}
	}

}
