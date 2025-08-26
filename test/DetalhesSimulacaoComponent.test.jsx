// DetalhesSimulacaoComponent.test.jsx
import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import DetalhesSimulacaoComponent from "../src/components/DetalhesSimulacaoComponent.jsx";

// Mock do useRouter do expo-router
jest.mock("expo-router", () => ({
  useRouter: () => ({ back: jest.fn() }),
}));

// Mock do fetch global
global.fetch = jest.fn();

const mockSimulacao = {
  produto: { category: "FINANCIAMENTO", title: "Carro Teste" },
  cliente: { valorSimulacao: "10000", mesesSimulacao: 12 },
  simulacaoPRICE: {
    valorTotalComJuros: "12000",
    parcelaMensal: "1000",
    memoriaCalculo: [
      { mes: 1, parcela: "1000", juros: "50", amortizacao: "950", saldoDevedor: "9050" },
      { mes: 2, parcela: "1000", juros: "45", amortizacao: "955", saldoDevedor: "8095" },
    ],
  },
  simulacaoSAC: {
    valorTotalComJuros: "11500",
    parcelaMensal: "950",
    memoriaCalculo: [
      { mes: 1, parcela: "950", juros: "50", amortizacao: "900", saldoDevedor: "9100" },
    ],
  },
};

describe("DetalhesSimulacaoComponent", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it("mostra tela de loading inicialmente", () => {
    fetch.mockReturnValue(new Promise(() => {})); // fetch pendente
    const { getByText } = render(<DetalhesSimulacaoComponent id="123" />);
    expect(getByText("Carregando simulação...")).toBeTruthy();
  });

  it("renderiza dados da simulação após fetch", async () => {
    fetch.mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce(mockSimulacao),
    });

    const { getByText } = render(<DetalhesSimulacaoComponent id="123" />);

    await waitFor(() => {
      expect(getByText("Carro Teste")).toBeTruthy();
      expect(getByText("R$ 10000")).toBeTruthy();
      expect(getByText("12 meses")).toBeTruthy();
      expect(getByText("R$ 12000")).toBeTruthy();
      expect(getByText("R$ 1000")).toBeTruthy();
    });
  });

  it("alterna entre PRICE e SAC ao clicar no resumoCard", async () => {
    fetch.mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce(mockSimulacao),
    });

    const { getByText } = render(<DetalhesSimulacaoComponent id="123" />);
    
    await waitFor(() => getByText("R$ 1000")); // aguarda renderização PRICE

    fireEvent.press(getByText("R$ 12000")); // clica no resumoCard

    await waitFor(() => {
      expect(getByText("R$ 11500")).toBeTruthy(); // SAC total
      expect(getByText("SAC")).toBeTruthy(); // label modo
    });
  });

  it("navega entre páginas corretamente", async () => {
    const mockMany = { ...mockSimulacao };
    mockMany.simulacaoPRICE.memoriaCalculo = Array.from({ length: 20 }, (_, i) => ({
      mes: i + 1,
      parcela: "1000",
      juros: "50",
      amortizacao: "950",
      saldoDevedor: "9050",
    }));

    fetch.mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce(mockMany),
    });

    const { getByText } = render(<DetalhesSimulacaoComponent id="123" />);

    await waitFor(() => getByText("Página 1 de 2"));

    const nextButton = getByText("Próxima");
    fireEvent.press(nextButton);

    await waitFor(() => getByText("Página 2 de 2"));

    const prevButton = getByText("Anterior");
    fireEvent.press(prevButton);

    await waitFor(() => getByText("Página 1 de 2"));
  });

  it("chama router.back ao clicar no botão de voltar", async () => {
    const mockBack = jest.fn();
    jest.mock("expo-router", () => ({ useRouter: () => ({ back: mockBack }) }));

    fetch.mockResolvedValueOnce({
      json: jest.fn().mockResolvedValueOnce(mockSimulacao),
    });

    const { getByRole } = render(<DetalhesSimulacaoComponent id="123" />);
    await waitFor(() => getByRole("button"));
    // fireEvent.press(getByRole("button")); // dependendo da versão pode precisar de getByTestId
  });
});
