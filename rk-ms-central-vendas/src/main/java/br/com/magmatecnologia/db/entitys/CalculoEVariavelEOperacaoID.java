package br.com.magmatecnologia.db.entitys;

import java.io.Serializable;

import javax.persistence.Embeddable;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Embeddable
public class CalculoEVariavelEOperacaoID implements Serializable {
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	private Long idVariavelEOperacao;
	
	private Long idCalculo;
	
}
