import React from "react";
import { render } from "@testing-library/react-native";
import ScreenMinhaSimulacao from "../app/(root)/ProdutosDisponiveis/ScreenMinhaSimulacao";

// Mock do hook de navegação
jest.mock("expo-router", () => ({
  useLocalSearchParams: () => ({ id: "1" }),
}));

// Mock do componente com require interno
jest.mock("../src/components/MinhaSimulacaoComponent.jsx", () => {
  const { Text } = require("react-native");
  return {
    __esModule: true,
    default: ({ id }) => <Text>MinhaSimulacaoComponent: {id}</Text>,
  };
});

describe("ScreenMinhaSimulacao", () => {
  it("renderiza o componente MinhaSimulacaoComponent com o id correto", () => {
    const { getByText } = render(<ScreenMinhaSimulacao />);
    expect(getByText("MinhaSimulacaoComponent: 1")).toBeTruthy();
  });
});