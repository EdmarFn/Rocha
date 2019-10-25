package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.ClasseProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;


@RestResource(path = "classesProduto", rel = "objetos")
public interface ClasseProdutoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<ClasseProduto, Long>{

}
