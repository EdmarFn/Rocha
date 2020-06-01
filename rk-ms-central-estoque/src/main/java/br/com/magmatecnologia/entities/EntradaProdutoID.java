package br.com.magmatecnologia.entities;

import java.io.Serializable;

import javax.persistence.Embeddable;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Embeddable
public class EntradaProdutoID implements Serializable {
	private static final long serialVersionUID = 1L;

	private Long idEntrada;

	private Long idProduto;
}