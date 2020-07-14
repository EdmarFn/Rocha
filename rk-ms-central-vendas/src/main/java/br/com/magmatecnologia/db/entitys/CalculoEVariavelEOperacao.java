package br.com.magmatecnologia.db.entitys;

import javax.persistence.EmbeddedId;
import javax.persistence.Entity;
import javax.persistence.EntityListeners;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.MapsId;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonIgnore;

import br.com.magmatecnologia.db.entitys.listeners.CalculoEVariavelEOperacaoListener;
import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
@EntityListeners(CalculoEVariavelEOperacaoListener.class)
public class CalculoEVariavelEOperacao extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeVinculavelAEstabelecimento{
	
	
	@EmbeddedId
	private CalculoEVariavelEOperacaoID calculoEVariavelEOperacaoID = new CalculoEVariavelEOperacaoID(); 
	
	@JsonIgnore
	@ManyToOne
    @MapsId("idCalculo")
    @JoinColumn
    private Calculo calculo;
 
    @ManyToOne
    @MapsId("idVariavelEOperacao")
    @JoinColumn
    private VariavelEOperacao variavelEOperacao;
 
    private Integer posicao;

    
//    
//    @JsonProperty(access = Access.WRITE_ONLY)
//    private Long idVariavelEOperacao;
//	
//    @JsonProperty(access = Access.WRITE_ONLY)
//	private Long idCalculo;

//	public void setIdVariavelEOperacao(Long idVariavelEOperacao) {
//		this.calculoEVariavelEOperacaoID.setIdVariavelEOperacao(idVariavelEOperacao);
//	}
//
//	public void setIdCalculo(Long idCalculo) {
//		this.calculoEVariavelEOperacaoID.setIdCalculo(idCalculo);
//	}

	
	
	
	
	
	
	
    
    
	
}
