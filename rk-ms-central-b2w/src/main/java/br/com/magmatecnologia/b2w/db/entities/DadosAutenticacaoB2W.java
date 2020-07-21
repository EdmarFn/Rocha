package br.com.magmatecnologia.b2w.db.entities;


import java.util.Base64;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.interfaces.EntidadeVinculavelAEstabelecimento;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@Entity
@Table
@EqualsAndHashCode(callSuper = false)
@Data
@FieldNameConstants
public class DadosAutenticacaoB2W
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente
		implements EntidadeVinculavelAEstabelecimento {

	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	private String login;
	private String senha;

	public String toAuthorizationParameter() {
		byte[] apiKey = Base64.getEncoder().encode((this.getLogin() + ":" + this.getSenha()).getBytes());
		return new String(apiKey);
	}
}
