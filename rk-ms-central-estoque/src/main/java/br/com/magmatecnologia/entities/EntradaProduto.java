package br.com.magmatecnologia.entities;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import javax.persistence.EmbeddedId;
import javax.persistence.Entity;
import javax.persistence.EntityListeners;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.MapsId;
import javax.persistence.Table;
import javax.persistence.Transient;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty.Access;
import com.fasterxml.jackson.annotation.JsonProperty;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.listeners.EntradaProdutoListener;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Entity
@Data
@Table
@EntityListeners(EntradaProdutoListener.class)
public class EntradaProduto
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {
	@EmbeddedId
	private EntradaProdutoID entradaProdutoID;

	@JsonIgnore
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

	@Transient
	@JsonProperty(access = Access.READ_ONLY)
	private String id;

	@Transient
	@JsonProperty(access = Access.READ_ONLY)
	private String nomeEntrada;

	public String getId() {
		return "E" + entradaProdutoID.getIdEntrada() + "P" + entradaProdutoID.getIdProduto();
	}

	public static EntradaProdutoID toEntradaProdutoID(String entradaProdutoID) {
		Matcher matcher = Pattern.compile("E([0-9]+)P([0-9]+)").matcher(entradaProdutoID);
		if (!matcher.find()) {
			return null;
		}

		EntradaProdutoID entradaProdutoIDRetorno = new EntradaProdutoID();
		entradaProdutoIDRetorno.setIdEntrada(Long.parseLong(matcher.group(1)));
		entradaProdutoIDRetorno.setIdProduto(Long.parseLong(matcher.group(2)));
		return entradaProdutoIDRetorno;
	}

	public String getNomeEntrada() {
		return getEntrada().getNome() + " : " + this.getId();
	}


}
