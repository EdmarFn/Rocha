package br.com.magmatecnologia.b2w.exceptions;
public class IntegrationB2wException extends Exception {
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;


	public IntegrationB2wException() {
		
	}
	
	public IntegrationB2wException(String message) {
		super(message);
	}
	
	
	public IntegrationB2wException(Throwable e) {
		super(e);
	}
}