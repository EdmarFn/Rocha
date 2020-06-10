package br.com.magmatecnologia.feign.vos;

import lombok.Data;

@Data
public class AtributoVO {
	public String id;
	public String value_name;

	public AtributoVO(String id, String value_name) {
		this.id = id;
		// TODO Auto-generated constructor stub
		this.value_name = value_name;
	}

}
