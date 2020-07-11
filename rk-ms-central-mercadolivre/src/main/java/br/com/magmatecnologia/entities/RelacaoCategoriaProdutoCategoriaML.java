package br.com.magmatecnologia.entities;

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
public class RelacaoCategoriaProdutoCategoriaML
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {
	@Id
	private Long idCategoriaProduto;
	private String category_id_root;
	private String category_after_root;
	private String category_before_leaf;
	private String category_id;
}
