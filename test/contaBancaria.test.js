const ContaBancaria = require("../src/contaBancaria");

describe("ContaBancaria", () => {
  let contaBancaria;
  let conta;

  beforeEach(() => {
    conta = {
      id: 1,
      titular: "João Silva",
      saldo: 1000,
      limite: 500,
      status: "ativa",
      atualizadaEm: new Date(),
    };
    contaBancaria = new ContaBancaria(conta);
  });

  describe("Construtor", () => {
    test("deve criar uma instância com os dados fornecidos", () => {
      expect(contaBancaria.conta).toEqual(conta);
    });
  });

  describe("obterSaldo", () => {
    test("deve retornar o saldo atual", () => {
      expect(contaBancaria.obterSaldo()).toBe(1000);
    });
  });

  describe("obterTitular", () => {
    test("deve retornar o titular da conta", () => {
      expect(contaBancaria.obterTitular()).toBe("João Silva");
    });
  });

  describe("obterStatus", () => {
    test("deve retornar o status da conta", () => {
      expect(contaBancaria.obterStatus()).toBe("ativa");
    });
  });

  describe("estaAtiva", () => {
    test("deve retornar true quando a conta está ativa", () => {
      expect(contaBancaria.estaAtiva()).toBe(true);
    });

    test("deve retornar false quando a conta não está ativa", () => {
      contaBancaria.bloquearConta();
      expect(contaBancaria.estaAtiva()).toBe(false);
    });
  });

  describe("obterLimite", () => {
    test("deve retornar o limite da conta", () => {
      expect(contaBancaria.obterLimite()).toBe(500);
    });
  });

  describe("depositar", () => {
    test("deve aumentar o saldo ao depositar um valor positivo", () => {
      contaBancaria.depositar(200);
      expect(contaBancaria.obterSaldo()).toBe(1200);
    });

    test("deve retornar true ao depositar com sucesso", () => {
      const resultado = contaBancaria.depositar(200);
      expect(resultado).toBe(true);
    });

    test("deve retornar false ao tentar depositar valor zerado", () => {
      const resultado = contaBancaria.depositar(0);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar depositar valor negativo", () => {
      const resultado = contaBancaria.depositar(-100);
      expect(resultado).toBe(false);
    });

    test("deve atualizar a data de atualização ao depositar", () => {
      const dataAntes = contaBancaria.conta.atualizadaEm.getTime();
      contaBancaria.depositar(100);
      const dataDepois = contaBancaria.conta.atualizadaEm.getTime();
      expect(dataDepois).toBeGreaterThanOrEqual(dataAntes);
    });
  });

  describe("sacar", () => {
    test("deve diminuir o saldo ao sacar um valor válido", () => {
      contaBancaria.sacar(200);
      expect(contaBancaria.obterSaldo()).toBe(800);
    });

    test("deve retornar true ao sacar com sucesso", () => {
      const resultado = contaBancaria.sacar(200);
      expect(resultado).toBe(true);
    });

    test("deve retornar false ao sacar valor zerado", () => {
      const resultado = contaBancaria.sacar(0);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao sacar valor negativo", () => {
      const resultado = contaBancaria.sacar(-100);
      expect(resultado).toBe(false);
    });

    test("deve considerar o limite ao sacar", () => {
      const resultado = contaBancaria.sacar(1300);
      expect(resultado).toBe(true);
      expect(contaBancaria.obterSaldo()).toBe(-300);
    });

    test("deve retornar false quando o valor supera saldo + limite", () => {
      const resultado = contaBancaria.sacar(2000);
      expect(resultado).toBe(false);
    });

    test("deve atualizar a data de atualização ao sacar", () => {
      const dataAntes = contaBancaria.conta.atualizadaEm.getTime();
      contaBancaria.sacar(100);
      const dataDepois = contaBancaria.conta.atualizadaEm.getTime();
      expect(dataDepois).toBeGreaterThanOrEqual(dataAntes);
    });
  });

  describe("alterarTitular", () => {
    test("deve alterar o titular com sucesso", () => {
      const resultado = contaBancaria.alterarTitular("Maria Santos");
      expect(resultado).toBe(true);
      expect(contaBancaria.obterTitular()).toBe("Maria Santos");
    });

    test("deve retornar false ao tentar alterar para undefined", () => {
      const resultado = contaBancaria.alterarTitular(undefined);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar alterar para null", () => {
      const resultado = contaBancaria.alterarTitular(null);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar alterar para string vazia", () => {
      const resultado = contaBancaria.alterarTitular("");
      expect(resultado).toBe(false);
    });
  });

  describe("bloquearConta", () => {
    test("deve bloquear uma conta ativa", () => {
      const resultado = contaBancaria.bloquearConta();
      expect(resultado).toBe(true);
      expect(contaBancaria.obterStatus()).toBe("bloqueada");
    });

    test("deve retornar false ao tentar bloquear uma conta já bloqueada", () => {
      contaBancaria.bloquearConta();
      const resultado = contaBancaria.bloquearConta();
      expect(resultado).toBe(false);
    });
  });

  describe("ativarConta", () => {
    test("deve ativar uma conta bloqueada", () => {
      contaBancaria.bloquearConta();
      const resultado = contaBancaria.ativarConta();
      expect(resultado).toBe(true);
      expect(contaBancaria.obterStatus()).toBe("ativa");
    });

    test("deve retornar false ao tentar ativar uma conta já ativa", () => {
      const resultado = contaBancaria.ativarConta();
      expect(resultado).toBe(false);
    });
  });

  describe("encerrarConta", () => {
    test("deve encerrar uma conta com saldo zero", () => {
      contaBancaria.conta.saldo = 0;
      const resultado = contaBancaria.encerrarConta();
      expect(resultado).toBe(true);
      expect(contaBancaria.obterStatus()).toBe("encerrada");
    });

    test("deve retornar false ao tentar encerrar com saldo positivo", () => {
      const resultado = contaBancaria.encerrarConta();
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar encerrar com saldo negativo", () => {
      contaBancaria.conta.saldo = -500;
      const resultado = contaBancaria.encerrarConta();
      expect(resultado).toBe(false);
    });
  });

  describe("podeSacar", () => {
    test("deve retornar true para valor válido dentro do saldo", () => {
      expect(contaBancaria.podeSacar(500)).toBe(true);
    });

    test("deve retornar true para valor válido usando limite", () => {
      expect(contaBancaria.podeSacar(1300)).toBe(true);
    });

    test("deve retornar false para valor superior a saldo + limite", () => {
      expect(contaBancaria.podeSacar(2000)).toBe(false);
    });

    test("deve retornar false para valor zerado", () => {
      expect(contaBancaria.podeSacar(0)).toBe(false);
    });

    test("deve retornar false para valor negativo", () => {
      expect(contaBancaria.podeSacar(-100)).toBe(false);
    });
  });

  describe("aplicarTarifa", () => {
    test("deve diminuir o saldo ao aplicar uma tarifa", () => {
      contaBancaria.aplicarTarifa(50);
      expect(contaBancaria.obterSaldo()).toBe(950);
    });

    test("deve retornar true ao aplicar tarifa com sucesso", () => {
      const resultado = contaBancaria.aplicarTarifa(50);
      expect(resultado).toBe(true);
    });

    test("deve retornar false ao tentar aplicar tarifa zerada", () => {
      const resultado = contaBancaria.aplicarTarifa(0);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar aplicar tarifa negativa", () => {
      const resultado = contaBancaria.aplicarTarifa(-50);
      expect(resultado).toBe(false);
    });
  });

  describe("ajustarLimite", () => {
    test("deve ajustar o limite com sucesso", () => {
      const resultado = contaBancaria.ajustarLimite(1000);
      expect(resultado).toBe(true);
      expect(contaBancaria.obterLimite()).toBe(1000);
    });

    test("deve ajustar o limite para zero", () => {
      const resultado = contaBancaria.ajustarLimite(0);
      expect(resultado).toBe(true);
      expect(contaBancaria.obterLimite()).toBe(0);
    });

    test("deve retornar false ao tentar ajustar para limite negativo", () => {
      const resultado = contaBancaria.ajustarLimite(-100);
      expect(resultado).toBe(false);
    });
  });

  describe("saldoNegativo", () => {
    test("deve retornar false quando o saldo é positivo", () => {
      expect(contaBancaria.saldoNegativo()).toBe(false);
    });

    test("deve retornar false quando o saldo é zero", () => {
      contaBancaria.conta.saldo = 0;
      expect(contaBancaria.saldoNegativo()).toBe(false);
    });

    test("deve retornar true quando o saldo é negativo", () => {
      contaBancaria.conta.saldo = -100;
      expect(contaBancaria.saldoNegativo()).toBe(true);
    });
  });

  describe("transferir", () => {
    let contaDestino;
    let contaBancariaDestino;

    beforeEach(() => {
      contaDestino = {
        id: 2,
        titular: "Maria Santos",
        saldo: 500,
        limite: 200,
        status: "ativa",
        atualizadaEm: new Date(),
      };
      contaBancariaDestino = new ContaBancaria(contaDestino);
    });

    test("deve transferir valor com sucesso", () => {
      const resultado = contaBancaria.transferir(200, contaBancariaDestino);
      expect(resultado).toBe(true);
      expect(contaBancaria.obterSaldo()).toBe(800);
      expect(contaBancariaDestino.obterSaldo()).toBe(700);
    });

    test("deve retornar false ao tentar transferir valor zerado", () => {
      const resultado = contaBancaria.transferir(0, contaBancariaDestino);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar transferir valor negativo", () => {
      const resultado = contaBancaria.transferir(-100, contaBancariaDestino);
      expect(resultado).toBe(false);
    });

    test("deve retornar false ao tentar transferir mais do que permite o saldo + limite", () => {
      const resultado = contaBancaria.transferir(2000, contaBancariaDestino);
      expect(resultado).toBe(false);
    });

    test("deve permitir transferência usando limite", () => {
      const resultado = contaBancaria.transferir(1300, contaBancariaDestino);
      expect(resultado).toBe(true);
      expect(contaBancaria.obterSaldo()).toBe(-300);
      expect(contaBancariaDestino.obterSaldo()).toBe(1800);
    });
  });

  describe("calcularSaldoDisponivel", () => {
    test("deve retornar a soma do saldo + limite", () => {
      expect(contaBancaria.calcularSaldoDisponivel()).toBe(1500);
    });

    test("deve retornar saldo disponível negativo se saldo for muito negativo", () => {
      contaBancaria.conta.saldo = -600;
      expect(contaBancaria.calcularSaldoDisponivel()).toBe(-100);
    });
  });

  describe("gerarResumo", () => {
    test("deve gerar um resumo com todas as informações", () => {
      const resumo = contaBancaria.gerarResumo();
      expect(resumo).toEqual({
        titular: "João Silva",
        saldo: 1000,
        limite: 500,
        disponivel: 1500,
        status: "ativa",
      });
    });

    test("resumo deve refletir mudanças na conta", () => {
      contaBancaria.depositar(200);
      const resumo = contaBancaria.gerarResumo();
      expect(resumo.saldo).toBe(1200);
      expect(resumo.disponivel).toBe(1700);
    });
  });

  describe("validarConta", () => {
    test("deve retornar true para uma conta válida", () => {
      expect(contaBancaria.validarConta()).toBe(true);
    });

    test("deve retornar false quando falta o id", () => {
      contaBancaria.conta.id = null;
      expect(contaBancaria.validarConta()).toBe(false);
    });

    test("deve retornar false quando falta o titular", () => {
      contaBancaria.conta.titular = null;
      expect(contaBancaria.validarConta()).toBe(false);
    });

    test("deve retornar false quando o saldo não é número", () => {
      contaBancaria.conta.saldo = "mil";
      expect(contaBancaria.validarConta()).toBe(false);
    });

    test("deve retornar false quando o limite é negativo", () => {
      contaBancaria.conta.limite = -100;
      expect(contaBancaria.validarConta()).toBe(false);
    });

    test("deve retornar false quando o status é inválido", () => {
      contaBancaria.conta.status = "suspensa";
      expect(contaBancaria.validarConta()).toBe(false);
    });

    test("deve aceitar os status válidos: ativa, bloqueada, encerrada", () => {
      contaBancaria.conta.status = "ativa";
      expect(contaBancaria.validarConta()).toBe(true);

      contaBancaria.conta.status = "bloqueada";
      expect(contaBancaria.validarConta()).toBe(true);

      contaBancaria.conta.status = "encerrada";
      expect(contaBancaria.validarConta()).toBe(true);
    });
  });

  describe("resetarConta", () => {
    test("deve resetar todos os valores para padrão", () => {
      contaBancaria.depositar(500);
      contaBancaria.ajustarLimite(1000);
      contaBancaria.bloquearConta();

      contaBancaria.resetarConta();

      expect(contaBancaria.obterSaldo()).toBe(0);
      expect(contaBancaria.obterLimite()).toBe(0);
      expect(contaBancaria.obterStatus()).toBe("ativa");
    });

    test("deve atualizar a data de atualização ao resetar", () => {
      const dataAntes = contaBancaria.conta.atualizadaEm.getTime();
      contaBancaria.resetarConta();
      const dataDepois = contaBancaria.conta.atualizadaEm.getTime();
      expect(dataDepois).toBeGreaterThanOrEqual(dataAntes);
    });
  });
});
