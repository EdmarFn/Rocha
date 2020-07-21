package br.com.magmatecnologia.b2w.db.entities;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Entity
@Table
@Data
public class RelacaoCategoriaProdutoCategoriaB2W
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {
	@Id
	private Long idCategoriaProduto;
	private String categoryId;
	private String subCategoryId;
	private String familyId;
	private String subFamilyId;
}
