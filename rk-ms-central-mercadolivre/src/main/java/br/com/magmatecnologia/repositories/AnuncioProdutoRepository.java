package br.com.magmatecnologia.repositories;

import java.util.List;

import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.feign.vos.AnuncioProduto;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;

@RestResource(path = "anunciosProdutos", rel = "objetos")
public interface AnuncioProdutoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<AnuncioProduto, Long>{
	List<AnuncioProduto> findByIdIsNull();
}