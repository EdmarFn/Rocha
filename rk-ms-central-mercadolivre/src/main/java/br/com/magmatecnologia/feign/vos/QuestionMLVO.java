package br.com.magmatecnologia.feign.vos;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class QuestionMLVO {
	private Long id;
	private Long seller_id;
	private String text;
	private String status;
	private String item_id;
	private String date_created;
	private Boolean hold;
	private Boolean deleted_from_listing;
	private String answer;
	private QuestionFromMLVO from;
}
