package br.com.magmatecnologia.entities;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.OneToMany;
import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;
import javax.persistence.Table;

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
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;

	@OneToMany(mappedBy = "entrada")
	private List<GrupoItens> gruposDeItens = new ArrayList<GrupoItens>();

	@Column(nullable = true)
	private String informacoes;

	@PrePersist
	@PreUpdate
	public void updateGruposDeitensAssociation() {
		if (getGruposDeItens() == null) {
			setGruposDeItens(new ArrayList<GrupoItens>());
		}
		for (GrupoItens grupoItem : getGruposDeItens()) {
			grupoItem.setEntrada(this);
		}
	}

	public List<GrupoItens> getGruposDeItens() {
		return gruposDeItens;
	}

}
