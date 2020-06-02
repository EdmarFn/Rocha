package br.com.magmatecnologia.entities;

import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.OneToMany;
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
public class Entrada
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;

	@Column(nullable = true)
	private String nome;

	@Column(nullable = true)
	private String descricao;

	@OneToMany(mappedBy = "entrada", orphanRemoval = true, cascade = CascadeType.ALL)
	private List<EntradaProduto> produtos;

}
