package br.com.magmatecnologia.integration.vos.centralestoque;

import lombok.Data;

@Data
public class CategoriaProdutoVO {
	private Long id;
	private String nome;
	private String descricao;
	private CategoriaProdutoVO categoriaProdutoSuperior;
}
