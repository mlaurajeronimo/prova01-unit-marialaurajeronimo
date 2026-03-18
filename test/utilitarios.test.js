const Utilitarios = require("../src/utilitarios");

const util = new Utilitarios();

describe("Utilitarios", () => {
  describe("Manipulação de Strings", () => {
    test("inverterString deve inverter uma string", () => {
      expect(util.inverterString("hello")).toBe("olleh");
    });

    test("contarCaracteres deve retornar o número de caracteres", () => {
      expect(util.contarCaracteres("hello")).toBe(5);
    });

    test("paraMaiusculas deve converter para maiúsculas", () => {
      expect(util.paraMaiusculas("hello")).toBe("HELLO");
    });

    test("paraMinusculas deve converter para minúsculas", () => {
      expect(util.paraMinusculas("HELLO")).toBe("hello");
    });

    test("primeiraLetraMaiuscula deve capitalizar a primeira letra", () => {
      expect(util.primeiraLetraMaiuscula("hello")).toBe("Hello");
    });

    test("removerEspacos deve remover espaços em branco", () => {
      expect(util.removerEspacos("  hello  ")).toBe("hello");
    });

    test("repetirTexto deve repetir o texto", () => {
      expect(util.repetirTexto("hi", 3)).toBe("hihihi");
    });

    test("contarPalavras deve contar as palavras", () => {
      expect(util.contarPalavras("hello world")).toBe(2);
    });

    test("ehPalindromo deve verificar se é palíndromo", () => {
      expect(util.ehPalindromo("radar")).toBe(true);
      expect(util.ehPalindromo("hello")).toBe(false);
    });
  });

  describe("Operações Matemáticas", () => {
    test("somar deve somar dois números", () => {
      expect(util.somar(5, 10)).toBe(15);
    });

    test("subtrair deve subtrair dois números", () => {
      expect(util.subtrair(20, 10)).toBe(10);
    });

    test("multiplicar deve multiplicar dois números", () => {
      expect(util.multiplicar(5, 10)).toBe(50);
    });

    test("dividir deve dividir dois números", () => {
      expect(util.dividir(20, 10)).toBe(2);
    });

    test("dividir deve lançar erro para divisão por zero", () => {
      expect(() => util.dividir(20, 0)).toThrow("Divisão por zero");
    });

    test("ehPar deve verificar se é par", () => {
      expect(util.ehPar(4)).toBe(true);
      expect(util.ehPar(5)).toBe(false);
    });

    test("ehNumero deve verificar se é número", () => {
      expect(util.ehNumero(5)).toBe(true);
      expect(util.ehNumero("5")).toBe(false);
    });

    test("mediaArray deve calcular a média", () => {
      expect(util.mediaArray([1, 2, 3, 4, 5])).toBe(3);
    });

    test("mediaArray deve retornar 0 para array vazio", () => {
      expect(util.mediaArray([])).toBe(0);
    });
  });

  describe("Manipulação de Arrays", () => {
    test("primeiroElemento deve retornar o primeiro elemento", () => {
      expect(util.primeiroElemento([1, 2, 3])).toBe(1);
    });

    test("ultimoElemento deve retornar o último elemento", () => {
      expect(util.ultimoElemento([1, 2, 3])).toBe(3);
    });

    test("tamanhoArray deve retornar o tamanho", () => {
      expect(util.tamanhoArray([1, 2, 3])).toBe(3);
    });

    test("ordenarArray deve ordenar o array", () => {
      expect(util.ordenarArray([3, 1, 2])).toEqual([1, 2, 3]);
    });

    test("inverterArray deve inverter o array", () => {
      expect(util.inverterArray([1, 2, 3])).toEqual([3, 2, 1]);
    });

    test("juntarArray deve juntar elementos com separador", () => {
      expect(util.juntarArray([1, 2, 3], "-")).toBe("1-2-3");
    });

    test("removerDuplicados deve remover duplicados", () => {
      expect(util.removerDuplicados([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });
  });

  describe("Outros", () => {
    test("gerarNumeroAleatorio deve gerar um número entre 0 e max", () => {
      const num = util.gerarNumeroAleatorio(10);
      expect(num).toBeGreaterThanOrEqual(0);
      expect(num).toBeLessThan(10);
    });

    test("mesclarObjetos deve mesclar dois objetos", () => {
      const obj1 = { a: 1 };
      const obj2 = { b: 2 };
      expect(util.mesclarObjetos(obj1, obj2)).toEqual({ a: 1, b: 2 });
    });
  });
});
