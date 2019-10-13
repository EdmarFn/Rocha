package br.com.magmatecnologia.utils;

public class UtilsSO {
	public static String getSistemaOperacional() {

		return System.getProperty("os.name").toUpperCase();

	}

}