package br.com.magmatecnologia.utils;
import java.io.File;

public class UtilsFile {
	public static Long contador = 0L;

	public static File novaInstanciaDeFileComEnderecoSemUtilizacao(String nomeArquivo) {
		return new File("./" + contador + " - " + nomeArquivo);
	}

}