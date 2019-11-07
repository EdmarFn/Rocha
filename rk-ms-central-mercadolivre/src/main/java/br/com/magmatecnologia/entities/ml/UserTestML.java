package br.com.magmatecnologia.entities.ml;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Data
@Entity
@Table
public class UserTestML {
	@Id
	private Long id;
	private String nickname;
	private String password;
	private String site_status;
}
