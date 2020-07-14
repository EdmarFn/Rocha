package br.com.magmatecnologia.db.entitys;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import br.com.magmatecnologia.enums.OperacaoEnum;
import br.com.magmatecnologia.enums.TipoValorEnum;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
public class VariavelEOperacao extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeVinculavelAEstabelecimento {
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)	
	private Long id;
	
	@Column(nullable = false)
	private String nome;
	
	@Enumerated(EnumType.STRING)
	private OperacaoEnum operacao;

	@Enumerated(EnumType.STRING)
	private TipoValorEnum tipoValorEmQueIncide;
	
	private Double valor;
	
	@Column(nullable = true)
	private String descricao;
	
}
