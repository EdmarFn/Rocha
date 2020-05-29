package br.com.magmatecnologia.entitys;

import javax.persistence.Embeddable;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Embeddable
public class CalculoEVariavelEOperacaoID {
	
	private Long idVariavelEOperacao;
	
	private Long idCalculo;
	
}
