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
	 private String token_type;
	 private Long expires_in;
	 private Long user_id;
	 private String scope;
	 private LocalDateTime instanteGeracao = LocalDateTime.now();
	 
	 public static AccessToken cast(io.swagger.client.model.AccessToken accessToken) {
			Mapper mapper = new DozerBeanMapper();
			AccessToken accessTokenReturn =  
	            mapper.map(accessToken, AccessToken.class);
			return accessTokenReturn;
		}
	 
	 public void definirPropriedades(AccessToken novoAccessToken) {
		 this.access_token = novoAccessToken.access_token;
		 this.token_type = novoAccessToken.token_type;
		 this.expires_in = novoAccessToken.expires_in;
		 this.user_id= novoAccessToken.user_id;
		 this.scope= novoAccessToken.scope;
	 }
	 
	 public Boolean isVigente() {
		 int tempoDeSobraParaExecucaoDoProcessamento = 3;
		 return instanteGeracao.plus(expires_in, ChronoUnit.MILLIS).isAfter(LocalDateTime.now().plus(tempoDeSobraParaExecucaoDoProcessamento, ChronoUnit.MINUTES));
	 }
}
