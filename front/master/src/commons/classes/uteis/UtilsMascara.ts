export class UtilsMascara {
  public static removerMascaraCpf(cpf: string): string {
    if (
      /[0-9][0-9][0-9][.][0-9][0-9][0-9][.][0-9][0-9][0-9][-][0-9][0-9]/g.test(
        cpf
      )
    ) {
      return cpf
        .replace(".", "")
        .replace(".", "")
        .replace("-", "");
    }
    return cpf;
  }

  public static removerMascaraCnpj(cnpj: string) {
    if (
      /[0-9][0-9][.][0-9][0-9][0-9][.][0-9][0-9][0-9][/][0-9][0-9][0-9][0-9][-][0-9][0-9]/g.test(
        cnpj
      )
    ) {
      return cnpj
        .replace("/", "")
        .replace(".", "")
        .replace(".", "")
        .replace("-", "");
    }
    return cnpj;
  }
}
