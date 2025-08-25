import { useLocalSearchParams } from "expo-router";
import DetalhesSimulacaoComponent from "../../../src/components/DetalhesSimulacaoComponent.jsx";

export default function ScreenDetalhesSimulacao() {
  const { id } = useLocalSearchParams();

  return (
    <DetalhesSimulacaoComponent id={id} />
  )
}
