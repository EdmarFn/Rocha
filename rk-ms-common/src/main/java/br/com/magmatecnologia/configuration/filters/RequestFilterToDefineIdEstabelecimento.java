package br.com.magmatecnologia.configuration.filters;

import java.io.IOException;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.configuration.DadosRequisicao;
import br.com.magmatecnologia.integration.clients.UserClient;
import br.com.magmatecnologia.vos.UserVO;
import lombok.extern.slf4j.Slf4j;

@Component
@Order(1)
@Slf4j
public class RequestFilterToDefineIdEstabelecimento implements Filter {
	
	@Autowired
	private DadosRequisicao dadosRequisicao;
	
	@Autowired
	private UserClient userClient;
	
	
	@Override
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
			throws IOException, ServletException {
		System.out.println("Passou");
		if(request instanceof HttpServletRequest) {
			HttpServletRequest requestHttp = (HttpServletRequest) request;
			String authorizationHeader = requestHttp.getHeader("Authorization");
			String idEstabelecimentoAtivo = requestHttp.getHeader("idEstabelecimentoAtivo");
			if(idEstabelecimentoAtivo == null) {
				idEstabelecimentoAtivo = "1";
				log.warn("idEstabelecimentoAtivo sendo definido estaticamente");
			}
			dadosRequisicao.setIdEstabelecimentoAtivo(idEstabelecimentoAtivo != null ? Long.parseLong(idEstabelecimentoAtivo) : null);
			if(authorizationHeader != null && getFullURL(requestHttp).indexOf("/user/me") == -1) {
				dadosRequisicao.setAuthorizationHeader(authorizationHeader);
				UserVO user = userClient.getCurrentUser(authorizationHeader);
				dadosRequisicao.setUser(user);
			}
			log.info("dadosRequisicao: "+ dadosRequisicao);
		}
		
		chain.doFilter(request, response);
		
	}
	
	public static String getFullURL(HttpServletRequest request) {
	    StringBuilder requestURL = new StringBuilder(request.getRequestURL().toString());
	    String queryString = request.getQueryString();

	    if (queryString == null) {
	        return requestURL.toString();
	    } else {
	        return requestURL.append('?').append(queryString).toString();
	    }
	}

}
