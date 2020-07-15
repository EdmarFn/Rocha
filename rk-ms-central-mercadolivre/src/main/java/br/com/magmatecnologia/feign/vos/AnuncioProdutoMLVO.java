package br.com.magmatecnologia.feign.vos;

import java.util.ArrayList;
import java.util.List;

import br.com.magmatecnologia.entities.OpcoesEnvioAnuncioProdutoML;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@Builder
@AllArgsConstructor
public class AnuncioProdutoMLVO {
//	private String id;
	private String title;
//	private Long idRK;
	private String category_id;
	private Double price;
	private String currency_id;
	private Long available_quantity;
	private String buying_mode;
	private String condition;
	private String listing_type_id;
	private DescriptionItemMLVO description;
	private String video_id;
	private String warranty;
	private List<PictureItemMLVO> pictures = new ArrayList<PictureItemMLVO>();
	private ShippingVO shipping;
	private List<AtributoVO> attributes = new ArrayList<AtributoVO>();
	
	
}
