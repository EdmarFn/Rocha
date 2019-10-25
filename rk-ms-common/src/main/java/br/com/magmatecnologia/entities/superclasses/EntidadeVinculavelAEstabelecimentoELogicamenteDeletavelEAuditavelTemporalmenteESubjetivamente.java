package br.com.magmatecnologia.entities.superclasses;

import javax.persistence.Column;
import javax.persistence.EntityListeners;
import javax.persistence.MappedSuperclass;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.listeners.EntidadeVinculavelAEstabelecimentoListener;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@MappedSuperclass
@EntityListeners(EntidadeVinculavelAEstabelecimentoListener.class)
//@FilterDef(name = EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente.NM_FILTER_BY_ID_ESTABELECIMENTO, parameters = {
//		@ParamDef(name = "email", type = "string") })
//@Filters({
//		@Filter(name = EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente.NM_FILTER_BY_ID_ESTABELECIMENTO, condition = ":idEstabelecimento = email") })
public class EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {

	static final String NM_FILTER_BY_ID_ESTABELECIMENTO = "filterByIdEstabelecimento";
	
	@Column(nullable = false)
	private Long idEstabelecimento;

}
