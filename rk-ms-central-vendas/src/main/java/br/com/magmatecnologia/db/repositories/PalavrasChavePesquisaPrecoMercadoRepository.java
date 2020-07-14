package br.com.magmatecnologia.db.repositories;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.db.entitys.PalavrasChavePesquisaPrecoMercado;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
import br.com.magmatecnologia.services.ZoomIntegracaoService;

@RestResource(path = "palavrasChavePesquisaPrecoMercado", rel = "objetos")
public interface PalavrasChavePesquisaPrecoMercadoRepository extends
		EntidadeLogicamenteDeletavelRepository<PalavrasChavePesquisaPrecoMercado, Long> {

	PalavrasChavePesquisaPrecoMercado findByIdProduto(Long idProduto);

	@Override
	@CacheEvict(value = ZoomIntegracaoService.CACHE_PRECOS_ZOOM, allEntries = true)
	<S extends PalavrasChavePesquisaPrecoMercado> S save(S entity);

	@Override
	@CacheEvict(value = ZoomIntegracaoService.CACHE_PRECOS_ZOOM, allEntries = true)
	void deleteById(Long id);

	@Override
	@CacheEvict(value = ZoomIntegracaoService.CACHE_PRECOS_ZOOM, allEntries = true)
	void delete(PalavrasChavePesquisaPrecoMercado entity);

	@Override
	@CacheEvict(value = ZoomIntegracaoService.CACHE_PRECOS_ZOOM, allEntries = true)
	void deleteAll();

	@Override
	@CacheEvict(value = ZoomIntegracaoService.CACHE_PRECOS_ZOOM, allEntries = true)
	<S extends PalavrasChavePesquisaPrecoMercado> Iterable<S> saveAll(Iterable<S> entities);

}