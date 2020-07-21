package br.com.magmatecnologia.repositories;

import java.util.List;

import br.com.magmatecnologia.feign.vos.DadosProdutoAnunciado;
import br.com.magmatecnologia.repositories.superinterfaces.EntidadeLogicamenteDeletavelRepository;
//@RestResource(path = "accessToken", rel = "objetos")
public interface DadosProdutoAnunciadoRepository
		extends EntidadeLogicamenteDeletavelRepository<DadosProdutoAnunciado, Long>
{
	List<DadosProdutoAnunciado> findByIdAnuncioProduto(Long idAnuncioProduto);

//	AccessToken findFirstByIdEstabelecimentoOrderByInstanteGeracaoDesc(Long idEstabelecimento);
//
//	AccessToken findFirstByUserIdOrderByInstanteGeracaoDesc(Long userId);
}
