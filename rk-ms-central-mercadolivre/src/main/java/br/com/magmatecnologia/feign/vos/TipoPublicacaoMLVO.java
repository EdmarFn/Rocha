package br.com.magmatecnologia.feign.vos;

import javax.persistence.Id;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
//@Entity
//@Table
public class TipoPublicacaoMLVO {
	private String site_id;
	@Id
	private String id;
	private String name;

	public TipoPublicacaoMLVO(String id) {
		this.id = id;

	}

	public TipoPublicacaoMLVO() {

	}
}