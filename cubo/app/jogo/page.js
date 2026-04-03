"use client";

import { useState } from "react";
import "./style.compile.css";

export default function JogoPage() {
  const [rodada, setRodada] = useState(1);
  const [jogadorAtual, setJogadorAtual] = useState(1);

  const [dados1, setDados1] = useState([1, 1]);
  const [dados2, setDados2] = useState([1, 1]);

  const [resultado, setResultado] = useState("");
  const [placar1, setPlacar1] = useState(0);
  const [placar2, setPlacar2] = useState(0);

  const [fim, setFim] = useState(false);

  function rolarDados() {
    const d1 = Math.ceil(Math.random() * 6);
    const d2 = Math.ceil(Math.random() * 6);

    if (jogadorAtual === 1) {
      setDados1([d1, d2]);
      setJogadorAtual(2);
    } else {
      setDados2([d1, d2]);
      calcularResultado(d1, d2);
    }
  }

  function calcularResultado(d1j2, d2j2) {
    const soma1 = dados1[0] + dados1[1];
    const soma2 = d1j2 + d2j2;

    if (soma1 > soma2) {
      setResultado("Jogador 1 venceu a rodada");
      setPlacar1((prev) => prev + 1);
    } else if (soma2 > soma1) {
      setResultado("Jogador 2 venceu a rodada");
      setPlacar2((prev) => prev + 1);
    } else {
      setResultado("Empate na rodada");
    }

    if (rodada === 5) {
      setFim(true);
    } else {
      setRodada((prev) => prev + 1);
      setJogadorAtual(1);
    }
  }

  function reiniciar() {
    setRodada(1);
    setJogadorAtual(1);
    setDados1([1, 1]);
    setDados2([1, 1]);
    setResultado("");
    setPlacar1(0);
    setPlacar2(0);
    setFim(false);
  }

  return (
    <main className="container-jogo">
      <div className="card-jogo">
        <h1 className="titulo-jogo">🎲 Jogo de Dados</h1>

        <h2>Rodada {rodada}</h2>

        <div className="jogadores">
            <div>
                <h3>Jogador 1</h3>
                <img src={`/dados/dado${dados1[0]}.png`} alt="dado1" width={60} />
                <img src={`/dados/dado${dados1[1]}.png`} alt="dado2" width={60} />
            </div>

            <div>
                <h3>Jogador 2</h3>
                <img src={`/dados/dado${dados1[0]}.png`} alt="dado1" width={60} />
                <img src={`/dados/dado${dados1[1]}.png`} alt="dado2" width={60} />
            </div>
        </div>

        <h3>{resultado}</h3>

        <div className="placar">
          <p>Placar:</p>
          <p>Jogador 1: {placar1}</p>
          <p>Jogador 2: {placar2}</p>
        </div>

        {!fim ? (
          <button className="botao" onClick={rolarDados}>
            Jogar (Jogador {jogadorAtual})
          </button>
        ) : (
          <div>
            <h2>
              {placar1 > placar2
                ? "🏆 Jogador 1 venceu!"
                : placar2 > placar1
                ? "🏆 Jogador 2 venceu!"
                : "🤝 Empate geral!"}
            </h2>

            <button className="botao" onClick={reiniciar}>
              Jogar novamente
            </button>
          </div>
        )}
      </div>
    </main>
  );
}