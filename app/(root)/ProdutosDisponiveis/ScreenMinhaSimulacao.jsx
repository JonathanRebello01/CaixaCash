import { useLocalSearchParams } from "expo-router";
import MinhaSimulacaoComponent from "../../../src/components/MinhaSimulacaoComponent";

export default function ScreenMinhaSimulacao() {
  const { id } = useLocalSearchParams();

  return (
    <MinhaSimulacaoComponent id={id} />
  )
}
