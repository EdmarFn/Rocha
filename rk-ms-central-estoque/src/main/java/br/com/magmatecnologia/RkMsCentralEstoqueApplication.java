package br.com.magmatecnologia;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.stereotype.Component;

import br.com.magmatecnologia.entities.ClasseProduto;
import br.com.magmatecnologia.repositories.ClasseProdutoRepository;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@SpringBootApplication
@EnableDiscoveryClient
public class RkMsCentralEstoqueApplication {

	public static void main(String[] args) {
		SpringApplication.run(RkMsCentralEstoqueApplication.class, args);
	}
	
	@Component
	public class MyRunner implements CommandLineRunner {

		@Autowired
		private ClasseProdutoRepository classeProdutoRepository;
		
		@Override
		public void run(String... args) throws Exception {
			log.info("Incluindo classes produto");
			inserirClasseProduto("Teste1");
			inserirClasseProduto("Teste2");
			inserirClasseProduto("Teste3");
		}

		private void inserirClasseProduto(String nome) {
			ClasseProduto classe = new ClasseProduto();
			classe.setIdEstabelecimento(1L);
			classe.setNome(nome);;
			classeProdutoRepository.save(classe);
		}
	}

}
