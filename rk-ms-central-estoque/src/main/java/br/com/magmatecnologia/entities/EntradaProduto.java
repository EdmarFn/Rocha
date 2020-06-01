package br.com.magmatecnologia.entities;

import javax.persistence.EmbeddedId;
import javax.persistence.Entity;
import javax.persistence.EntityListeners;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.MapsId;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.listeners.EntradaProdutoListener;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
@EntityListeners(EntradaProdutoListener.class)
public class EntradaProduto
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {
	@EmbeddedId
	private EntradaProdutoID entradaProdutoID;
	@ManyToOne
	@MapsId("idEntrada")
	@JoinColumn
	private Entrada entrada;

	@ManyToOne
    @MapsId("idProduto")
    @JoinColumn
	private Produto produto;
	
	private Double valorTotal;

	private Long quantidade;

}
