package br.com.magmatecnologia.integration.vos.centralestoque;

import java.util.ArrayList;
import java.util.List;

import br.com.magmatecnologia.integration.enums.centralestoque.TipoAtributoProdutoEnum;
import lombok.Data;

@Data
public class ProdutoVO {
	private Long id;
	private String nome;
	private FabricanteVO fabricante;

	private String descricao;

	private CategoriaProdutoVO categoriaProduto;

	private List<AtributoProdutoVO> atributos = new ArrayList<>();

	// refere-se ao código do produto no fabricante
	private String codigo;

	private String codigoENome;

	public static String extractAtributo(ProdutoVO produto, TipoAtributoProdutoEnum modelo) {
		List<AtributoProdutoVO> atributos = produto.getAtributos();
		String value = null;
		for (AtributoProdutoVO atributoProdutoVO : atributos) {
			if (atributoProdutoVO.getTipoAtributoProdutoEnum().equals(modelo)) {
				value = atributoProdutoVO.getValue();
			}
		}
		return value;
	}

}
