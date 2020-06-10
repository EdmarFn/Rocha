package br.com.magmatecnologia.vos;

import lombok.Data;

@Data
public class RegistroZoomVO {

		private String nomeLoja;
		private String nomeProduto;
		private Double preco;

		public RegistroZoomVO(String nomeProduto, Double preco, String nomeLoja) {
			this.nomeProduto = nomeProduto;
			this.preco = preco;
			this.nomeLoja = nomeLoja;
		}
	}