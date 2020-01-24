package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.Produto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;


@RestResource(path = "produtos", rel = "objetos")
public interface ProdutoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<Produto, Long>{

}
