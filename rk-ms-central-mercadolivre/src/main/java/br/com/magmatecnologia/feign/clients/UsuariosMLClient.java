package br.com.magmatecnologia.feign.clients;

import java.util.List;

import javax.ws.rs.QueryParam;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;

import br.com.magmatecnologia.feign.vos.SiteML;
import br.com.magmatecnologia.feign.vos.TipoPublicacaoMLVO;

@FeignClient(name="usuariosMLClient", url = "https://api.mercadolibre.com/users")
public interface UsuariosMLClient {
	 	@PostMapping("/test_user")
	    public List<TipoPublicacaoMLVO> criarUsuarioTest(@QueryParam("access_token") String access_token, SiteML siteML);
}