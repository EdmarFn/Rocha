package br.com.magmatecnologia.feign.vos;

import lombok.Data;

@Data
public class ShippingVO {
	private Boolean store_pick_up;
	private Boolean local_pick_up;

	public ShippingVO(Boolean store_pick_up, Boolean local_pick_up) {
		this.store_pick_up = store_pick_up;
		this.local_pick_up = local_pick_up;
	}

}
