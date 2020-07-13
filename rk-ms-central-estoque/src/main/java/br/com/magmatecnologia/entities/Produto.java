package br.com.magmatecnologia.entities;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.CascadeType;
import javax.persistence.ManyToOne;
import javax.persistence.Table;
import javax.persistence.Transient;
import javax.persistence.OneToMany;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonProperty.Access;

import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
public class Produto
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements Serializable {
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	
	private String nome;

	@ManyToOne
	@JoinColumn
	private Fabricante fabricante;
	
	@Column(nullable = true)
	private String descricao;
	
	@ManyToOne
	@JoinColumn
	private CategoriaProduto categoriaProduto;

//	private String codigoModelo;

	@OneToMany(mappedBy = "produto", orphanRemoval = true, cascade = CascadeType.ALL)
	private List<AtributoProduto> atributos = new ArrayList<>();

	// refere-se ao código do produto no fabricante
	@Column(nullable = true)
	private String codigo;

	@Transient
	@JsonProperty(access = Access.READ_ONLY)
	private String codigoENome;

	public String getCodigoENome() {
		return this.codigo + " - " + this.nome;
	}
		
}
