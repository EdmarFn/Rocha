package br.com.magmatecnologia.vos;

import java.util.List;

import lombok.Data;
import lombok.ToString;
import lombok.experimental.FieldNameConstants;
@Data
@FieldNameConstants
@ToString
public class UserVO {
    private String email;
    private String name;
    private List<EstabelecimentoVO> estabelecimentos;
}
