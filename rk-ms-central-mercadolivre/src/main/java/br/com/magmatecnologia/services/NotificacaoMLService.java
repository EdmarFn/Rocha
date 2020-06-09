package br.com.magmatecnologia.services;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.entities.NotificacaoML;
import br.com.magmatecnologia.entities.ml.AccessToken;
import br.com.magmatecnologia.entities.ml.enums.TipoNotificacaoEnum;
import br.com.magmatecnologia.exceptions.IntegrationMLException;
import br.com.magmatecnologia.exceptions.ProcessamentoNotificacaoMLException;
import br.com.magmatecnologia.feign.clients.QuestionsMLClient;
import br.com.magmatecnologia.feign.vos.QuestionMLVO;
import br.com.magmatecnologia.repositories.AccessTokenRepository;
import br.com.magmatecnologia.utils.UtilsHttp;
import feign.Response;
import io.swagger.client.api.DefaultApi;

@Service
public class NotificacaoMLService {

	@Autowired
	private QuestionsMLClient questionsMLClient;

	@Autowired
	private AccessTokenRepository accessTokenRepository;

	public void processarNotificacao(NotificacaoML notificacaoML) throws ProcessamentoNotificacaoMLException {
		TipoNotificacaoEnum topico = notificacaoML.getTopic();

		switch (topico) {
		case items:
			break;
		case orders:
			break;
		case created_orders:
			break;
		case questions:
			processarNotificacaoDeQuestions(notificacaoML);
			break;
		case payments:
			System.out.println("TGIF ");
			break;

		case messages:
			break;
		default:
			throw new ProcessamentoNotificacaoMLException("Não há tratamento definido para notificação deste tipo");
		}
	}

	private void processarNotificacaoDeQuestions(NotificacaoML notificacaoML)
			throws ProcessamentoNotificacaoMLException {
		AccessToken accessToken = accessTokenRepository
				.findFirstByUserIdOrderByInstanteGeracaoDesc(notificacaoML.getUser_id());
		if (accessToken == null) {
			throw new ProcessamentoNotificacaoMLException("Nenhum access_token para o user_id foi encontrado",
					new NullPointerException());
		}
		try {
			QuestionMLVO questao = questionsMLClient.obterQuestao(notificacaoML.idOfResource(),
					accessToken.getAccess_token());
		} catch (IntegrationMLException e) {
			throw new ProcessamentoNotificacaoMLException(e.getMessage(), e);
		}

	}
}
