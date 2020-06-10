package br.com.magmatecnologia.utils;

public class UtilsString {
	public static String toPrimeiraLetraMaiscula(String texto) {
		return texto.length() > 0 ? texto.substring(0, 1).toUpperCase() + texto.substring(1, texto.length()) : texto;
	}

	public static String toPrimeiraLetraMinuscula(String texto) {
		return texto.length() > 0 ? texto.substring(0, 1).toLowerCase() + texto.substring(1, texto.length()) : texto;
	}

	public static String toSemPrefixo(String texto, String prefixo) {
		return texto.length() > 0 && texto.indexOf(prefixo) == 0 ? texto.substring(prefixo.length(), texto.length())
				: texto;
	}
	
	public static String toComPrefixo(String texto, String prefixo) {
		return prefixo + texto;
	}
	
	public static boolean seIsNullOrEmpty(String cpfCnpjClienteDealer) {
		return cpfCnpjClienteDealer == null || cpfCnpjClienteDealer.equals("");
	}

	public static Boolean ifTextContainsAllWords(String texto, String... words) {
		for (int i = 0; i < words.length; i++) {
			String word = words[i];
			if (texto.indexOf(word) == -1) {
				return Boolean.FALSE;
			}
		}
		return Boolean.TRUE;
	}


}
