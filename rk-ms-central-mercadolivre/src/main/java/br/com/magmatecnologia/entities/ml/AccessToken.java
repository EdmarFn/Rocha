package br.com.magmatecnologia.entities.ml;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import org.dozer.DozerBeanMapper;
import org.dozer.Mapper;

import com.fasterxml.jackson.annotation.JsonProperty;

import br.com.magmatecnologia.entities.superclasses.EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@Entity
@Table
public class AccessToken extends EntidadeVinculavelAEstabelecimentoELogicamenteDeletavelEAuditavelTemporalmenteESubjetivamente{
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	private String access_token;
	private String refresh_token;
	private String token_type;
	private Long expires_in;
	@JsonProperty("user_id")
	private Long userId;
	private String scope;
	private LocalDateTime instanteGeracao = LocalDateTime.now();
	 
	 public static AccessToken cast(Object accessToken) {
			Mapper mapper = new DozerBeanMapper();
			AccessToken accessTokenReturn =  
	            mapper.map(accessToken, AccessToken.class);
			return accessTokenReturn;
		}
	 
	 public void definirPropriedades(AccessToken novoAccessToken) {
		 this.access_token = novoAccessToken.access_token;
		 this.token_type = novoAccessToken.token_type;
		 this.expires_in = novoAccessToken.expires_in;
		this.userId = novoAccessToken.userId;
		 this.scope= novoAccessToken.scope;
	 }
	 
	 public Boolean isVigente() {
		 int tempoDeSobraParaExecucaoDoProcessamento = 3;
		 return instanteGeracao.plus(expires_in, ChronoUnit.SECONDS).isAfter(LocalDateTime.now().plus(tempoDeSobraParaExecucaoDoProcessamento, ChronoUnit.MINUTES));
	 }

	public Long getUser_id() {
		return this.userId;
	}

	public void setUser_id(Long user_id) {
		if (user_id != null) {
			this.userId = user_id;
		}
	}

}
