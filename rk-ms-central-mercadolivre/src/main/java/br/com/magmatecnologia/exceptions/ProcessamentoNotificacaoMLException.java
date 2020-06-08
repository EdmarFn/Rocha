package br.com.magmatecnologia.exceptions;

public class ProcessamentoNotificacaoMLException extends Exception {
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;


	public ProcessamentoNotificacaoMLException() {
		
	}
	
	public ProcessamentoNotificacaoMLException(String message) {
		super(message);
	}
	
	public ProcessamentoNotificacaoMLException(String message, Throwable e) {
		super(message, e);
	}
	
	public ProcessamentoNotificacaoMLException(Throwable e) {
		super(e);
	}
}
