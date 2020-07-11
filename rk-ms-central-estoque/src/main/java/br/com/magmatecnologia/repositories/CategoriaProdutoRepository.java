package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.CategoriaProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;


@RestResource(path = "categoriasProdutos", rel = "objetos")
public interface CategoriaProdutoRepository
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<CategoriaProduto, Long> {

}
