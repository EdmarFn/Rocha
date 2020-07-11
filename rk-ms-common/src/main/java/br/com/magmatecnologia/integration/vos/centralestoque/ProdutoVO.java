package br.com.magmatecnologia.integration.vos.centralestoque;

import java.util.ArrayList;
import java.util.List;

import lombok.Data;

@Data
public class ProdutoVO {
	private Long id;
	private String nome;
	private FabricanteVO fabricante;

	private String descricao;

	private CategoriaProdutoVO categoriaProduto;

	private String codigoModelo;

	private List<AtributoProdutoVO> atributos = new ArrayList<>();

	// refere-se ao código do produto no fabricante
	private String codigo;

	private String codigoENome;

}
