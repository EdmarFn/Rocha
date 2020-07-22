package br.com.magmatecnologia.utils;

import java.io.IOException;
import java.util.stream.Collectors;

import javax.servlet.http.HttpServletRequest;

import org.apache.commons.io.IOUtils;


import feign.Response;

public class UtilsHttp {
	public static String extractBody(Response response) throws IOException {
		if (response.body() == null && response.reason() != null) {
			return response.reason();
		} else if (response.body() == null) {
			return null;
		}

		String body = IOUtils.toString(response.body().asInputStream(), "UTF-8");
		return body;
		
	}

	public static String getBody(HttpServletRequest request) throws IOException {
		String requestData = request.getReader().lines().collect(Collectors.joining());
		return requestData;
	}
}
