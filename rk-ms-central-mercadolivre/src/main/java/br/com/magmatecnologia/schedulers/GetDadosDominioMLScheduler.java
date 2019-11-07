package br.com.magmatecnologia.schedulers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.feign.clients.CategoriasMLClient;
import br.com.magmatecnologia.feign.clients.TiposPublicacaoMLClient;
import br.com.magmatecnologia.feign.vos.CategoriaMLVO;
import br.com.magmatecnologia.repositories.CategoriasMLRepository;
import br.com.magmatecnologia.repositories.TiposPublicacaoMLRepository;

@Component
public class GetDadosDominioMLScheduler {

	@Autowired
	private CategoriasMLClient categoriasMLClient;

	@Autowired
	private TiposPublicacaoMLClient tiposPublicacaoMLClient;

	@Autowired
	private CategoriasMLRepository categoriasMLRepository;

	@Autowired
	private TiposPublicacaoMLRepository tiposPublicacaoMLRepository;

	@Scheduled(fixedRate = 300000)
	public void reportCurrentTime() {
		categoriasMLClient.listRootCategories().forEach(rootCategory -> {
			CategoriaMLVO category = categoriasMLClient.findById(rootCategory.getId());
			salvarCategoriaMLVO(category);
		});
		tiposPublicacaoMLClient.list().forEach(tpml -> {
			tiposPublicacaoMLRepository.save(tpml);
		});

	}

	public void salvarCategoriaMLVO(CategoriaMLVO category) {
		List<CategoriaMLVO> children_categories = category.getChildren_categories();
		if (children_categories != null && children_categories.size() > 0) {
			categoriasMLRepository.save(category);
			for (CategoriaMLVO categorySobIterate : children_categories) {
				categorySobIterate.setCategoriaSuperior(category);
				salvarCategoriaMLVO(categorySobIterate);
			}
//			children_categories.forEach(categorySobIterate -> {
//			});
		} else {
			categoriasMLRepository.save(category);
		}
	}

}
