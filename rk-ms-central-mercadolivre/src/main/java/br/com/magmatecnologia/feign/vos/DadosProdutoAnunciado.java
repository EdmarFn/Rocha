package br.com.magmatecnologia.feign.vos;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import com.fasterxml.jackson.annotation.JsonProperty;

import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;

@Data
@Entity
@Table
public class DadosProdutoAnunciado extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	@JsonProperty("pk")
	private Long id;
	@JsonProperty("id")
	private String idMl;
	private String site_id;
	private String title;
	private Long idAnuncioProduto;
}