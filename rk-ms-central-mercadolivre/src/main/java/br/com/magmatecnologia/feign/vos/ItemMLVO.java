package br.com.magmatecnologia.feign.vos;

import java.util.ArrayList;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import lombok.Data;

@Data
@Entity
@Table
public class ItemMLVO {
	
	@Column(name = "idMl")
	private String id;
	private String title;
	@Id
	@Column(name = "id")
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private String idRK;
	private String category_id;
	private Double price;
	private String currency_id;
	private Long available_quantity;
	private String buying_mode;
	private String condition;

	// TipoPublicacaoMLVO
	private String listing_type_id;
	private DescriptionItemMLVO description;
	private String video_id;
	private String warranty;
	private ArrayList<Object> tags = new ArrayList<Object>();
	private ArrayList<Object> attributes = new ArrayList<Object>();
	private ArrayList<Object> sale_terms = new ArrayList<Object>();
	private ArrayList<PictureItemMLVO> pictures = new ArrayList<PictureItemMLVO>();

}
