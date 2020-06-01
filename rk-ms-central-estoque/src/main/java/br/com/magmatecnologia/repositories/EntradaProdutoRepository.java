package br.com.magmatecnologia.repositories;


import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.EntradaProduto;
import br.com.magmatecnologia.entities.EntradaProdutoID;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;


@RestResource(path = "entradaProduto", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface EntradaProdutoRepository
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<EntradaProduto, EntradaProdutoID> {

}
