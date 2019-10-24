package br.com.mtec.restlayer.vos;

import lombok.Data;

@Data
public class EmailContainer {
	private String email;
	
	public EmailContainer(String email) {
		this.email = email;
	}
}
