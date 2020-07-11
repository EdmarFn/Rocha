package br.com.magmatecnologia.integration.vos.centralestoque;


import br.com.magmatecnologia.integration.enums.centralestoque.TipoAtributoProdutoEnum;
import lombok.Data;

@Data
public class AtributoProdutoVO {
	private Long id;

	private TipoAtributoProdutoEnum tipoAtributoProdutoEnum;
	private String value;
}
