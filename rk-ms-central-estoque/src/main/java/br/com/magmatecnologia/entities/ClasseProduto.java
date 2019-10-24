package br.com.magmatecnologia.entities;


import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.PrePersist;
import javax.persistence.Table;

import org.springframework.beans.factory.annotation.Autowired;

import br.com.magmatecnologia.entities.interfaces.EntidadeAuditavelTemporalmente;
import br.com.magmatecnologia.entities.superclasses.EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import br.com.magmatecnologia.integration.microservices.clients.UserClient;
import br.com.magmatecnologia.vos.UserVO;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.FieldNameConstants;

@FieldNameConstants
@EqualsAndHashCode(callSuper = false)
@Data
@Entity
@Table
public class ClasseProduto extends EntidadeLogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente implements EntidadeAuditavelTemporalmente{
	
	@Autowired
	private UserClient userClient;
	
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)	
	private Long id;
	
	@Column(nullable = false)
	private Long idEstabelecimento;
	
	
	@Column(nullable = false)
	private String nome;
	
	@ManyToOne
	@JoinColumn(nullable = true)
	private ClasseProduto classeProdutoSuperior;
	
	@PrePersist
	public void definirEstabelecimento() {
		UserVO userVO = userClient.getCurrentUser();
//		this.idEstabelecimento
	}
	
}
