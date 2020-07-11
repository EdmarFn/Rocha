package br.com.magmatecnologia.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.EntityGraph.EntityGraphType;
import org.springframework.data.rest.core.annotation.RestResource;

import br.com.magmatecnologia.entities.AnuncioProduto;
import br.com.magmatecnologia.entities.enums.StatusAnuncioProdutoEnum;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository;

@RestResource(path = "anunciosProdutos", rel = "objetos")
public interface AnuncioProdutoRepository extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelRepository<AnuncioProduto, Long>{
	List<AnuncioProduto> findByIdIsNullAndFlagAtivo(Boolean flagAtivo);

	@EntityGraph(value = AnuncioProduto.NG_FETCH_ALL, type = EntityGraphType.FETCH)
	AnuncioProduto findFirstByIdEntradaProdutoLikeOrderByDataHoraInclusaoDesc(String idEntradaProduto);

	public List<AnuncioProduto> findByFlagAtivoAndStatusAndDeleted(Boolean flagAtivo, StatusAnuncioProdutoEnum status,
			Boolean deleted);
	public List<AnuncioProduto> findByFlagAtivoAndStatus(Boolean flagAtivo, StatusAnuncioProdutoEnum status);

	public static String toParameterLikeIdEntradaProduto(Long idProduto) {
		return idProduto != null ? "%P" + idProduto.toString() : null;
	}
}