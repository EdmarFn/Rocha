package br.com.magmatecnologia.b2w.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.anuncios.feign.clients.AnuncioProdutoClient;
import br.com.magmatecnologia.anuncios.vos.AnuncioProdutoVO;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
public class AnuncioProdutoB2WService {
	@Autowired
	private AnuncioProdutoClient anuncioProdutoClient;

	public void anunciar(Long idAnuncioProduto) {
		AnuncioProdutoVO anuncioProduto = anuncioProdutoClient.getById(idAnuncioProduto);
		System.out.println(anuncioProduto);
		throw new RuntimeException();
	}

}
