class AbrigoAnimais {
  constructor() {
    this.listaAnimais = {
      Rex: { especie: "cão", favoritos: ["RATO", "BOLA"] },
      Mimi: { especie: "gato", favoritos: ["BOLA", "LASER"] },
      Fofo: { especie: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
      Zero: { especie: "gato", favoritos: ["RATO", "BOLA"] },
      Bola: { especie: "cão", favoritos: ["CAIXA", "NOVELO"] },
      Bebe: { especie: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
      Loco: { especie: "jabuti", favoritos: ["SKATE", "RATO"] },
    };
  }

  encontraPessoas(itensPessoa1, itensPessoa2, filaAnimais) {
    try {
      let p1 = itensPessoa1.split(",").map((x) => x.trim());
      let p2 = itensPessoa2.split(",").map((x) => x.trim());
      let fila = filaAnimais.split(",").map((x) => x.trim());

      // brinquedos duplicados
      if (new Set(p1).size !== p1.length || new Set(p2).size !== p2.length) {
        return { erro: "Brinquedo inválido" };
      }

      // animais inválidos ou repetidos
      if (new Set(fila).size !== fila.length) return { erro: "Animal inválido" };
      for (let nome of fila) if (!this.listaAnimais[nome]) return { erro: "Animal inválido" };

      let resultado = [];
      let adotados = { pessoa1: 0, pessoa2: 0 };

      for (let nome of fila) {
        let dados = this.listaAnimais[nome];
        let dono = "abrigo";

        const combina = (lista, favoritos, nomeAnimal) => {
          if (nomeAnimal === "Loco") return favoritos.every((b) => lista.includes(b));
          let i = 0;
          for (let item of lista) {
            if (item === favoritos[i]) i++;
            if (i === favoritos.length) return true;
          }
          return false;
        };

        let p1Serve = combina(p1, dados.favoritos, nome);
        let p2Serve = combina(p2, dados.favoritos, nome);

        if (nome === "Loco") {
          if (p1Serve && adotados.pessoa1 > 0 && adotados.pessoa1 < 3) {
            dono = "pessoa 1";
            adotados.pessoa1++;
          } else if (p2Serve && adotados.pessoa2 > 0 && adotados.pessoa2 < 3) {
            dono = "pessoa 2";
            adotados.pessoa2++;
          }
        } else if (p1Serve && !p2Serve && adotados.pessoa1 < 3) {
          dono = "pessoa 1";
          adotados.pessoa1++;
        } else if (p2Serve && !p1Serve && adotados.pessoa2 < 3) {
          dono = "pessoa 2";
          adotados.pessoa2++;
        } else if (p1Serve && p2Serve) {
          dono = "abrigo"; // se os dois servem, ninguém leva
        }

        resultado.push(`${nome} - ${dono}`);
      }

      return { lista: resultado.sort() };
    } catch (err) {
      return { erro: "Erro inesperado" };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
