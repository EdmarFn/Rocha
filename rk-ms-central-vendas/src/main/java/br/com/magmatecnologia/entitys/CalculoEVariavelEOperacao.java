package br.com.magmatecnologia.entitys;

import javax.persistence.Column;
import javax.persistence.EmbeddedId;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.MapsId;
import javax.persistence.Table;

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
public class CalculoEVariavelEOperacao extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeVinculavelAEstabelecimento{
	
	
	@EmbeddedId
	private CalculoEVariavelEOperacaoID calculoEVariavelEOperacaoID = new CalculoEVariavelEOperacaoID(); 
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)	
	private Long id;
	
	@ManyToOne
    @MapsId("idCalculo")
    @JoinColumn
    private Calculo calculo;
 
    @ManyToOne
    @MapsId("idVariavelEOperacao")
    @JoinColumn
    private VariavelEOperacao variavelEOperacao;
 
    private Integer posicao;
	
}
