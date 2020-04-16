package br.com.magmatecnologia.utils;

import java.io.IOException;

import org.apache.commons.io.IOUtils;

import feign.Response;

public class UtilsHttp {
	public static String extractBody(Response response) throws IOException {
		String body = IOUtils.toString(response.body().asInputStream(), "UTF-8");
		return body;
		
	}
}
