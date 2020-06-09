package br.com.magmatecnologia.feign.vos;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class QuestionFromMLVO {
	private Long id;
	private Integer answered_questions;
}
