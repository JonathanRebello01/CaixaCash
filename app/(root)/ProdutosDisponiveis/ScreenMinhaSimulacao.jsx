import { useLocalSearchParams } from "expo-router";
import MinhaSimulacaoCompoent from "../../../src/components/MinhaSimulacaoCompoent.jsx";

export default function ScreenMinhaSimulacao() {
  const { id } = useLocalSearchParams();

  return (
    <MinhaSimulacaoCompoent id={id} />
  )
}
