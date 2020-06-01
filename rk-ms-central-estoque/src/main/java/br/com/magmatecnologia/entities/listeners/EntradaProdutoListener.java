package br.com.magmatecnologia.entities.listeners;

import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;

import org.springframework.beans.factory.ObjectFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Configurable;

import br.com.magmatecnologia.entities.Entrada;
import br.com.magmatecnologia.entities.EntradaProduto;
import br.com.magmatecnologia.entities.Produto;
import br.com.magmatecnologia.repositories.EntradaRepository;
import br.com.magmatecnologia.repositories.ProdutoRepository;

@Configurable
public class EntradaProdutoListener {
	
	@Autowired
    private ObjectFactory<EntradaRepository> entradaRepositoryBeanProvider;
	
	@Autowired
    private ObjectFactory<ProdutoRepository> produtoRepositoryBeanProvider;
	
	@PrePersist
	@PreUpdate
	public void updateAddressAssociation(EntradaProduto entradaProduto) {
		EntradaRepository entradaRepository = entradaRepositoryBeanProvider.getObject();
		ProdutoRepository produtoRepository = produtoRepositoryBeanProvider.getObject();
		Entrada entrada = entradaRepository.findById(entradaProduto.getEntradaProdutoID().getIdEntrada()).get();
		Produto produto = produtoRepository.findById(entradaProduto.getEntradaProdutoID().getIdProduto()).get();
		if (entrada != null && produto != null) {
			entradaProduto.setEntrada(entrada);
			entradaProduto.setProduto(produto);
		}
		
	}
}