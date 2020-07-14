package br.com.magmatecnologia.db.entitys.listeners;

import javax.persistence.PrePersist;
import javax.persistence.PreUpdate;

import org.springframework.beans.factory.ObjectFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Configurable;

import br.com.magmatecnologia.db.entitys.Calculo;
import br.com.magmatecnologia.db.entitys.CalculoEVariavelEOperacao;
import br.com.magmatecnologia.db.entitys.VariavelEOperacao;
import br.com.magmatecnologia.db.repositories.CalculoRepository;
import br.com.magmatecnologia.db.repositories.VariavelEOperacaoRepository;
@Configurable
public class CalculoEVariavelEOperacaoListener {
	
	@Autowired
    private ObjectFactory<CalculoRepository> calculoRepositoryBeanProvider;
	
	@Autowired
    private ObjectFactory<VariavelEOperacaoRepository> variavelEOperacaoRepositoryBeanProvider;
	
	@PrePersist
	@PreUpdate
	public void updateAddressAssociation(CalculoEVariavelEOperacao calc){
		CalculoRepository calculoRepository = calculoRepositoryBeanProvider.getObject();
		VariavelEOperacaoRepository variavelEOperacaoRepository = variavelEOperacaoRepositoryBeanProvider.getObject();
		Calculo calculo = calculoRepository.findById(calc.getCalculoEVariavelEOperacaoID().getIdCalculo()).get();
		VariavelEOperacao variavelEOperacao = variavelEOperacaoRepository.findById(calc.getCalculoEVariavelEOperacaoID().getIdVariavelEOperacao()).get();
		if(calculo != null && variavelEOperacao != null) {
			calc.setCalculo(calculo);
			calc.setVariavelEOperacao(variavelEOperacao);
		}
		
	}
}
