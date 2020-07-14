package br.com.magmatecnologia.services;

import java.io.IOException;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;
import java.util.stream.Collectors;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import br.com.magmatecnologia.db.entitys.PalavrasChavePesquisaPrecoMercado;
import br.com.magmatecnologia.db.repositories.PalavrasChavePesquisaPrecoMercadoRepository;
import br.com.magmatecnologia.integration.clients.ProdutosCentralEstoqueClient;
import br.com.magmatecnologia.integration.vos.centralestoque.ProdutoVO;
import br.com.magmatecnologia.utils.UtilsString;
import br.com.magmatecnologia.vos.RegistroZoomVO;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class ZoomIntegracaoService {
	public static final String CACHE_PRECOS_ZOOM = "cachePrecosZoom";

	@Autowired
	private ProdutosCentralEstoqueClient produtosCentralEstoqueClient;

	@Autowired
	private PalavrasChavePesquisaPrecoMercadoRepository palavrasChavePesquisaPrecoMercadoRepository;

	public List<RegistroZoomVO> obterRegistrosNoZoom(Long idProduto) throws IOException {
		PalavrasChavePesquisaPrecoMercado palavrasChave = palavrasChavePesquisaPrecoMercadoRepository
				.findByIdProduto(idProduto);
		String palavras = null;
		if (palavrasChave == null) {
			ProdutoVO produto = produtosCentralEstoqueClient.obterProduto(idProduto);
			palavras = produto.getCodigo();
		} else {
			palavras = palavrasChave.getPalavras();
		}

		List<RegistroZoomVO> registrosZoom = obterRegistrosNoZoom(palavras);
		return registrosZoom;

	}

	@Scheduled(cron = "0 0 * * *")
	@CacheEvict(value = CACHE_PRECOS_ZOOM, allEntries = true)
	private void limparCache() {
		log.info(CACHE_PRECOS_ZOOM + " foi limpo");

	}

	@Cacheable(CACHE_PRECOS_ZOOM)
	public List<RegistroZoomVO> obterRegistrosNoZoom(String textoPesquisa) throws IOException {
		final String textoPesquisaTrim = textoPesquisa.trim();
		List<RegistroZoomVO> registrosZoom = new ArrayList<RegistroZoomVO>();
		String enderecoPesquisa = "https://www.zoom.com.br/search?q=";
		String parametro = URLEncoder.encode(textoPesquisaTrim);
		enderecoPesquisa = enderecoPesquisa + parametro;
		Document doc = Jsoup.connect(enderecoPesquisa).get();
		Elements elementsCardBody = doc.select(".cardBody");
		for (Element element : elementsCardBody) {
			String nomeProduto = element.select("a.name").text();
			String mainValue = element.select("span.mainValue").text();
			String centsValue = element.select("span.centsValue").text();
			Double preco = Double
					.parseDouble((mainValue + centsValue).replace(".", "").replace("R$ ", "").replace(",", "."));
			String nomeLoja = element.select("a.merchantName").text();
			registrosZoom.add(new RegistroZoomVO(nomeProduto, preco, nomeLoja));
		}

		Predicate<? super RegistroZoomVO> predicato = rz -> {
			String nomeProduto = rz.getNomeProduto().toLowerCase();
			String textoPesquisaPredicado = textoPesquisaTrim.toLowerCase();
			String[] palavrasPesquisa = textoPesquisaPredicado.split(" ");

			return UtilsString.ifTextContainsAllWords(nomeProduto, palavrasPesquisa);
		};

		List<RegistroZoomVO> registrosRetorno = registrosZoom.stream().filter(predicato).collect(Collectors.toList());

		return registrosRetorno;
	}

}
