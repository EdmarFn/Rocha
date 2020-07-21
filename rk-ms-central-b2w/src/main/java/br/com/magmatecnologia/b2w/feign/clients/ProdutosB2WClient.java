package br.com.magmatecnologia.b2w.feign.clients;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import br.com.magmatecnologia.b2w.feign.vos.ProdutoB2W;
import br.com.magmatecnologia.b2w.utils.ConstantesB2W;
import feign.Headers;
import feign.Param;
import feign.Response;

@FeignClient(name = "produtosB2WClient", url = ConstantesB2W.ENDERECO_API)
public interface ProdutosB2WClient {
	@Headers("Authorization: {authorizationValue}")
	@PostMapping("/product")
	public Response obterQuestao(ProdutoB2W produtoB2W,
			@RequestParam("persist") Boolean persist, @Param("authorizationValue") String authorizationValue);
}