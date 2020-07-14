package br.com.magmatecnologia.db.repositories.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import br.com.magmatecnologia.db.repositories.handlers.AnuncioProdutoRepositoryHandler;

@Configuration
public class RepositoryConfiguration {

	@Bean
	AnuncioProdutoRepositoryHandler anuncioProdutoRepositoryHandler() {
		return new AnuncioProdutoRepositoryHandler();
	}

}
