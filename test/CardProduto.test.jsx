// CardProduto.test.jsx
import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { CardProduto } from "../src/components/CardProduto.jsx";
import { CATEGORIES } from "../utils/CONSTANTS";
import { Dimensions } from "react-native";

// Mock do Ionicons
jest.mock("@expo/vector-icons", () => ({
  Ionicons: ({ name }) => <>{name}</>,
}));

describe("CardProduto", () => {
  const item = {
    id: "1",
    title: "Empréstimo Teste",
    category: "FINANCIAMENTO",
    prazo: 12,
    juros: "1.5",
  };

  const onDelete = jest.fn();
  const onSimular = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza corretamente em tela grande", () => {
    Dimensions.get = jest.fn(() => ({ width: 900, height: 800 }));

    const { getByText } = render(
      <CardProduto item={item} prazoCliente={6} onDelete={onDelete} onSimular={onSimular} />
    );

    expect(getByText("Empréstimo Teste")).toBeTruthy();
    expect(getByText("Prazo: 12 meses")).toBeTruthy();
    expect(getByText("Categoria: FINANCIAMENTO")).toBeTruthy();
    expect(getByText("Juros: 1.50%")).toBeTruthy();
    expect(getByText("Simular Empréstimo")).toBeTruthy();
  });

  it("renderiza corretamente em tela pequena", () => {
    Dimensions.get = jest.fn(() => ({ width: 700, height: 800 }));

    const { getByText } = render(
      <CardProduto item={item} prazoCliente={6} onDelete={onDelete} onSimular={onSimular} />
    );

    expect(getByText("Empréstimo Teste")).toBeTruthy();
    expect(getByText("Prazo: 12 meses")).toBeTruthy();
    expect(getByText("Categoria: FINANCIAMENTO")).toBeTruthy();
  });

  it("desabilita botão de simulação se prazoCliente > item.prazo", () => {
    Dimensions.get = jest.fn(() => ({ width: 900, height: 800 }));

    const { getByText } = render(
      <CardProduto item={item} prazoCliente={24} onDelete={onDelete} onSimular={onSimular} />
    );

    const simularButton = getByText("Simular Empréstimo");
    expect(simularButton.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ color: "white" })])
    );
  });

  it("chama onDelete ao clicar no botão delete", () => {
    Dimensions.get = jest.fn(() => ({ width: 900, height: 800 }));

    const { getByText } = render(
      <CardProduto item={item} prazoCliente={6} onDelete={onDelete} onSimular={onSimular} />
    );

    fireEvent.press(getByText("trash-outline"));
    expect(onDelete).toHaveBeenCalledWith("1");
  });

  it("chama onSimular ao clicar no botão simular", () => {
    Dimensions.get = jest.fn(() => ({ width: 900, height: 800 }));

    const { getByText } = render(
      <CardProduto item={item} prazoCliente={6} onDelete={onDelete} onSimular={onSimular} />
    );

    fireEvent.press(getByText("Simular Empréstimo"));
    expect(onSimular).toHaveBeenCalledWith(item);
  });

  it("exibe ícone correto baseado na categoria", () => {
    Dimensions.get = jest.fn(() => ({ width: 900, height: 800 }));

    const { getByText } = render(
      <CardProduto item={item} prazoCliente={6} onDelete={onDelete} onSimular={onSimular} />
    );

    const category = CATEGORIES.find((c) => c.id === item.category);
    expect(getByText(category.icon)).toBeTruthy();
  });
});
