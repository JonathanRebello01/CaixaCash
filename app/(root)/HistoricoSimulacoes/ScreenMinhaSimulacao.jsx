import { useLocalSearchParams } from "expo-router";
import MinhaSimulacaoComponent from "../../../src/components/MinhaSimulacaoComponent.jsx";

export default function ScreenMinhaSimulacao() {
  const { id } = useLocalSearchParams();

  return (
    <MinhaSimulacaoComponent id={id} />
  )
}
