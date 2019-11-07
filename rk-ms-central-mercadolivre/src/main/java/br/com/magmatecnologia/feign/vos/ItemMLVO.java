package br.com.magmatecnologia.feign.vos;

import java.util.ArrayList;

import lombok.Data;

@Data
public class ItemMLVO {
 private String title;
 private String category_id;
 private Double price;
 private String currency_id;
 private Long available_quantity;
 private String buying_mode;
 
 //TipoPublicacaoMLVO
 private String listing_type_id;
 private DescriptionItemMLVO description;
 private String video_id;
 private String warranty;
 private ArrayList < Object > tags = new ArrayList < Object > ();
 private ArrayList < Object > attributes = new ArrayList < Object > ();
 private ArrayList < Object > sale_terms = new ArrayList < Object > ();
 private ArrayList < PictureItemMLVO > pictures = new ArrayList < PictureItemMLVO > ();


}
