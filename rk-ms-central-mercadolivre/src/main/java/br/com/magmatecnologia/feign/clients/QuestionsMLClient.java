package br.com.magmatecnologia.feign.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.feign.vos.QuestionMLVO;

@FeignClient(name="questionsMLClient", url = "https://api.mercadolibre.com/questions")
public interface QuestionsMLClient {
	 	@GetMapping("/{question_id}")
	public QuestionMLVO obterQuestao(@PathVariable("question_id") String question_id,
			@RequestParam("access_token") String access_token) throws IntegrationMLException;
}