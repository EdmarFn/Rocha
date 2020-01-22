package br.com.magmatecnologia.config;

import java.io.IOException;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpServletResponseWrapper;

import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class CorsFilter implements Filter {
	private static final String ACCESS_CONTROL_ALLOW_ORIGIN = "Access-Control-Allow-Origin";

	public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
			throws IOException, ServletException {
		
		HttpServletResponse response = (HttpServletResponse) res;
//		response.get
		HttpServletRequest request = (HttpServletRequest) req;
//		response.setHeader(ACCESS_CONTROL_ALLOW_ORIGIN, "*");
//		response.setHeader("Access-Control-Allow-Methods", "POST, PUT, GET, OPTIONS, DELETE, PATCH");
//		response.setHeader("Access-Control-Allow-Headers",
//				"*");
		
//		response.setHeader("Access-Control-Allow-Credentials",
//				"true");
		
//		response.setHeader("Access-Control-Max-Age", "3600");
		
		System.out.println("Passou filter..");
		
		
		HttpServletResponse responseNew = new HttpServletResponseWrapper((HttpServletResponse) response) {
	        public void setHeader(String name, String value) {
	            if (!name.equalsIgnoreCase(ACCESS_CONTROL_ALLOW_ORIGIN)) {
	            	System.out.println("Set Header: " + name + "; Value: " + value);
	                super.setHeader(name, value);
	            } else {
	            	try {
	            		System.out.println(ACCESS_CONTROL_ALLOW_ORIGIN + " tentou ser definida ");
						dispararExcecao();
					} catch (Exception e) {
						// TODO Auto-generated catch block
						e.printStackTrace();
					}
	            }
	        }

			private void dispararExcecao() throws Exception {
				throw new Exception();
			}
	    };
		
		if (request.getMethod().equalsIgnoreCase("OPTIONS")) {
			response.setStatus(HttpServletResponse.SC_OK);
		} else {
			chain.doFilter(request, responseNew);
		}
	}
}