package br.com.magmatecnologia.utils;

import java.lang.reflect.Field;

public class UtilsValidation {
	public static Boolean seClasseDoObjetoTemOsCamposComNome(Object objeto, String... nomeCampos) throws Exception {
		for (String nomeCampo : nomeCampos) {
			try {
				Field field = objeto.getClass().getDeclaredField(nomeCampo);
				if(field == null) {
					throw new NoSuchFieldException("Campo: "+nomeCampo+ " não foi encontrado.");
				}
			} catch (NoSuchFieldException | SecurityException e) {
				throw new Exception("Houve um erro ao buscar o campo: " + nomeCampo, e.getCause());
			}
		}
		
		return Boolean.TRUE;
	}
}
