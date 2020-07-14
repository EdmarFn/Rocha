package br.com.magmatecnologia.db.repositories.anuncios;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.db.entitys.anuncios.AnuncioProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;
import br.com.magmatecnologia.utils.Constantes;

@RestResource(path = "anunciosProdutos", rel = Constantes.NOME_REL_OF_REPOSITORY)
public interface AnuncioProdutoRepository
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<AnuncioProduto, Long> {

}