package br.com.magmatecnologia.vos;

import java.util.List;

import lombok.Data;
import lombok.experimental.FieldNameConstants;
@Data
@FieldNameConstants
public class UserVO {
    private String email;
    private String name;
    private List<EstabelecimentoVO> estabelecimentos;
}
