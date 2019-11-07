package br.com.magmatecnologia.repositories;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.feign.vos.CategoriaMLVO;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
@RestResource(path = "categoriasML", rel = "objetos")
public interface CategoriasMLRepository
		extends EntidadeLogicamenteDeletavelRepository<CategoriaMLVO, String> {

}
