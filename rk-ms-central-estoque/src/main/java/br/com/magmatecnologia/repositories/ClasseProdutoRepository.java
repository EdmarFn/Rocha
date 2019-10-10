package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.ClasseProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;


@RestResource(path = "classesProduto", rel = "classesProduto")
public interface ClasseProdutoRepository extends EntidadeLogicamenteDeletavelRepository<ClasseProduto, Long>{

}
