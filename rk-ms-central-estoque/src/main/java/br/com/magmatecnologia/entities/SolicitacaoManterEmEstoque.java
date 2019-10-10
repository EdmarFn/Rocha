package br.com.magmatecnologia.entities;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.MapsId;
import javax.persistence.OneToOne;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.experimental.FieldNameConstants;

@Entity
@Table
@FieldNameConstants
public class SolicitacaoManterEmEstoque extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements Serializable{
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
	@OneToOne
	@JoinColumn
	@MapsId
	private ClasseProduto classeProduto;
	
	@Column(nullable = false)
	private Integer quantidade;
	
	@Column(nullable = true)
	private String motivo;
	
	@Column(nullable = true)
	private String origem;

	@Column(nullable = false)
	private Long  idEstabelecimento;
	
}
