package br.com.magmatecnologia;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.entities.ClasseProduto;
import br.com.magmatecnologia.entities.Entrada;
import br.com.magmatecnologia.entities.GrupoItens;
import br.com.magmatecnologia.repositories.ClasseProdutoRepository;
import br.com.magmatecnologia.repositories.EntradaRepository;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class RkMsCentralEstoqueApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralEstoqueApplication.class, args);
	}
	
	@Component
	public class MyRunner implements CommandLineRunner {

		@Autowired
		private ClasseProdutoRepository classeProdutoRepository;
		
		@Autowired
		private EntradaRepository entradaRepository;
		
		@Override
		public void run(String... args) throws Exception {
			log.info("Incluindo classes produto");
			inserirClasseProduto("Teste1");
			inserirClasseProduto("Teste2");
			inserirClasseProduto("Teste3");
			inserirClasseProduto("Teste4");
			inserirClasseProduto("Teste5");
			inserirClasseProduto("Teste6");
			inserirClasseProduto("Teste7");
			inserirClasseProduto("Teste8");
			inserirClasseProduto("Teste9");
			inserirClasseProduto("Teste10");
			inserirClasseProduto("Teste11");
			inserirClasseProduto("Teste12");
			inserirClasseProduto("Teste13");
			inserirClasseProduto("Teste14");
			inserirClasseProduto("Teste15");
			inserirClasseProduto("Teste10");
			inserirClasseProduto("Teste11");
			inserirClasseProduto("Teste12");
			inserirClasseProduto("Teste13");
			inserirClasseProduto("Teste14");
			inserirClasseProduto("Teste15");
			inserirEntrada(12L);
		}

		private void inserirClasseProduto(String nome) {
			ClasseProduto classe = new ClasseProduto();
			classe.setIdEstabelecimento(1L);
			classe.setNome(nome);;
			classeProdutoRepository.save(classe);
		}
		
		private void inserirEntrada(Long quantidadeItens) {
			Entrada entrada = new Entrada();
			GrupoItens gi = new GrupoItens();
			gi.setClasseProduto(classeProdutoRepository.findAll().get(0));
			entrada.setIdEstabelecimento(1L);
			gi.setQuantidadeItens(quantidadeItens);
			entrada.getGruposDeItens().add(gi);
			entradaRepository.save(entrada);
		}
	}

}
