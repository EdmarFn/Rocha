package br.com.magmatecnologia.entities;

import java.time.LocalDateTime;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import br.com.magmatecnologia.entities.ml.enums.TipoNotificacaoEnum;
import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@Data
@EqualsAndHashCode(callSuper = false)
@FieldNameConstants
@Entity
@Table
public class NotificacaoML
		extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente {

	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;

	@Column
	private String resource;
	@Column
	private Long user_id;
	@Column
	@Enumerated(EnumType.STRING)
	private TipoNotificacaoEnum topic;
	@Column
	private Long application_id;
	@Column
	private Integer attempts;
	@Column
	private LocalDateTime sent;
	@Column
	private LocalDateTime received;

	public String idOfResource() {
		return this.resource != null ? this.resource.substring(this.resource.lastIndexOf("/") + 1) : null;
	}

}
