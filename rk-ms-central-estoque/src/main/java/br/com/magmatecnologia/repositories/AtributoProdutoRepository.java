package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.AtributoProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;


@RestResource(path = "atributosProduto", rel = "objetos")
public interface AtributoProdutoRepository extends EntidadeLogicamenteDeletavelRepository<AtributoProduto, Long> {

}
