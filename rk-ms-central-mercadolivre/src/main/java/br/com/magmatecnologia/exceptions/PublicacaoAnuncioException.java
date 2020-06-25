package br.com.magmatecnologia.exceptions;

public class PublicacaoAnuncioException extends Exception {

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	public PublicacaoAnuncioException() {
		super();
	}

	public PublicacaoAnuncioException(String message) {
		super(message);
	}

	public PublicacaoAnuncioException(String message, Throwable cause) {
		super(message, cause);
	}

	public PublicacaoAnuncioException(Throwable cause) {
		super(cause);
	}

	protected PublicacaoAnuncioException(String message, Throwable cause, boolean enableSuppression,
			boolean writableStackTrace) {
		super(message, cause, enableSuppression, writableStackTrace);
	}

}
