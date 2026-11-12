import { describe, expect, it } from "vitest";
import { monthlyRate, pmt, simulate } from "./finance";

describe("financiamento", () => {
  it("pmt da tabela Price", () => {
    expect(pmt(10000, 0.01, 12)).toBeCloseTo(888.49, 2);
  });
  it("entrada maior reduz a taxa", () => {
    expect(monthlyRate("bom", 0.5, 36)).toBeLessThan(monthlyRate("bom", 0.2, 36));
  });
  it("CET é maior que a taxa nominal por causa de tarifas e IOF", () => {
    const s = simulate({ preco: 80000, entrada: 20000, meses: 48, perfil: "bom", seguro: false });
    expect(s.cet).toBeGreaterThan(s.taxa);
    expect(s.tabela.at(-1)!.saldo).toBeCloseTo(0, 0);
  });
});
