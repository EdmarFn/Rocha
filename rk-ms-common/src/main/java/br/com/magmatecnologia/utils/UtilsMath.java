package br.com.magmatecnologia.utils;


public class UtilsMath {
	public static Double toMediana(Double... valores) {
		int esq = 0;
		int dir = valores.length - 1;
		int meio;
		meio = (esq + dir) / 2;
		Double mediana = valores[meio];
		return mediana;
	}

	public static Double toMedia(Double... valores) {
		Double soma = 0.0;
		for (int i = 0; i < valores.length - 1; i++) {
			soma = soma + valores[i];
		}

		Double media = (soma / valores.length);
		return media;
	}

	public static Double toModa(Double... valores) {

		int maximoNumRepeticiones = 0;
		double moda = 0;

		for (int i = 0; i < valores.length; i++) {
			int numRepeticiones = 0;
			for (int j = 0; j < valores.length; j++) {
				if (valores[i] == valores[j]) {
					numRepeticiones++;
				} // fin if
				if (numRepeticiones > maximoNumRepeticiones) {
					moda = valores[i];
					maximoNumRepeticiones = numRepeticiones;
				} // fin if
			}
		} // fin for
		return moda;
	}
}
