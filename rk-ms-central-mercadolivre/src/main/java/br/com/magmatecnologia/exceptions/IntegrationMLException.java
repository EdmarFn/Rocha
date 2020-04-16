package br.com.magmatecnologia.exceptions;

public class IntegrationMLException extends Exception {
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;


	public IntegrationMLException() {
		
	}
	
	public IntegrationMLException(String message) {
		super(message);
	}
	
	
	public IntegrationMLException(Throwable e) {
		super(e);
	}
}
