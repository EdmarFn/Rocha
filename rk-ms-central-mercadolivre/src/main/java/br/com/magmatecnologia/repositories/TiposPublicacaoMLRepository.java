package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
@RestResource(path = "categoriasML", rel = "objetos")
public interface TiposPublicacaoMLRepository
		extends EntidadeLogicamenteDeletavelRepository<TipoPublicacaoMLVO, String> {

}
