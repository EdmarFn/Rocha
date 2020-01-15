export class UtilsConstructors {
  private static utilsConstructors: UtilsConstructors = new UtilsConstructors();
  private instanciadores: Array<Instanciador> = new Array<Instanciador>();
  seExisteUmInstanciadorParaEsseTipo(nomeConstructor): boolean {
    for (let index = 0; index < this.instanciadores.length; index++) {
      const instanciador = this.instanciadores[index];
      if(instanciador.nomeTipo === nomeConstructor) {
        return true;
      }
    }
    return false;
  }

  obterInstanciaDesseTipo(nomeConstructor): any {
    for (let index = 0; index < this.instanciadores.length; index++) {
      const instanciador = this.instanciadores[index];
      if(instanciador.nomeTipo === nomeConstructor) {
        return instanciador.criarNovaInstancia();
      }
    }
    return null;
  }

  carregarInstanciadores() {
  }
  public static get(): UtilsConstructors {
    if (this.utilsConstructors) {
      return this.utilsConstructors;
    } else {
      this.utilsConstructors = new UtilsConstructors();
      this.utilsConstructors.carregarInstanciadores();
      return this.utilsConstructors;
    }
  }
}

interface Instanciador {
  nomeTipo: string;
  criarNovaInstancia: () => any;
}
