// CardCompareSimulacoes.test.jsx
import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import CardCompareSimulacoes from "../src/components/CardCompareSimulacoes.jsx";

// Mock do Ionicons
jest.mock("@expo/vector-icons", () => ({
  Ionicons: ({ name }) => <>{name}</>,
}));

// Mock do useWindowDimensions
jest.mock("react-native", () => {
  const RN = jest.requireActual("react-native");
  return {
    ...RN,
    useWindowDimensions: jest.fn(() => ({ width: 800, height: 600 })),
  };
});

const sim1 = {
  produto: { title: "Produto 1" },
  cliente: { valorSimulacao: "10000", mesesSimulacao: 12 },
  simulacaoPRICE: { parcelaMensal: "1000", valorTotalComJuros: "12000" },
  jurosMensal: "1.5",
};

const sim2 = {
  produto: { title: "Produto 2" },
  cliente: { valorSimulacao: "20000", mesesSimulacao: 24 },
  simulacaoPRICE: { parcelaMensal: "2000", valorTotalComJuros: "24000" },
  jurosMensal: "1.2",
};

describe("CardCompareSimulacoes", () => {
  let comparar, setComparar, selectingSide, setSelectingSide;

  beforeEach(() => {
    comparar = { sim1: null, sim2: null };
    setComparar = jest.fn((fn) => (comparar = fn(comparar)));
    selectingSide = null;
    setSelectingSide = jest.fn((val) => (selectingSide = val));
  });

  it("renderiza placeholders quando não há simulações selecionadas", () => {
    const { getByText } = render(
      <CardCompareSimulacoes
        comparar={comparar}
        setComparar={setComparar}
        selectingSide={selectingSide}
        setSelectingSide={setSelectingSide}
      />
    );

    expect(getByText("Selecione simulação à esquerda")).toBeTruthy();
    expect(getByText("Selecione simulação à direita")).toBeTruthy();
  });

  it("seleciona lado esquerdo quando clica no botão esquerdo", () => {
    const { getByText } = render(
      <CardCompareSimulacoes
        comparar={comparar}
        setComparar={setComparar}
        selectingSide={selectingSide}
        setSelectingSide={setSelectingSide}
      />
    );

    fireEvent.press(getByText("Selecione simulação à esquerda"));
    expect(setSelectingSide).toHaveBeenCalledWith("left");
  });

  it("mostra BoxSimulacao quando simulação está presente", () => {
    comparar.sim1 = sim1;
    const { getByText } = render(
      <CardCompareSimulacoes
        comparar={comparar}
        setComparar={setComparar}
        selectingSide={selectingSide}
        setSelectingSide={setSelectingSide}
      />
    );

    expect(getByText("Produto 1")).toBeTruthy();
    expect(getByText("R$ 10.000,00")).toBeTruthy();
    expect(getByText("12 meses")).toBeTruthy();
    expect(getByText("R$ 1.000,00")).toBeTruthy();
    expect(getByText("R$ 12.000,00")).toBeTruthy();
    expect(getByText("1.50%")).toBeTruthy();
  });

  it("remove simulação selecionada ao clicar novamente", () => {
    comparar.sim1 = sim1;
    selectingSide = "left";

    const { getByText } = render(
      <CardCompareSimulacoes
        comparar={comparar}
        setComparar={setComparar}
        selectingSide={selectingSide}
        setSelectingSide={setSelectingSide}
      />
    );

    fireEvent.press(getByText("Produto 1"));
    expect(setComparar).toHaveBeenCalled();
    expect(setSelectingSide).toHaveBeenCalledWith(null);
  });
});
