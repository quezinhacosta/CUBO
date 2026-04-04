"use client";

import { useState } from "react";
import "./style.compile.css";

export default function JogoPage() {
  const [rodada, setRodada] = useState(1);

  const [dados1, setDados1] = useState([1, 1]);
  const [dados2, setDados2] = useState([1, 1]);

  const [resultado, setResultado] = useState("");
  const [placar1, setPlacar1] = useState(0);
  const [placar2, setPlacar2] = useState(0);

  const [fim, setFim] = useState(false);

  function rolarDados() {
    const d1j1 = Math.ceil(Math.random() * 6);
    const d2j1 = Math.ceil(Math.random() * 6);

    const d1j2 = Math.ceil(Math.random() * 6);
    const d2j2 = Math.ceil(Math.random() * 6);

    setDados1([d1j1, d2j1]);
    setDados2([d1j2, d2j2]);

    const soma1 = d1j1 + d2j1;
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
    }
  }

  function reiniciar() {
    setRodada(1);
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
        <h1 className="titulo-jogo">Jogo de Dados</h1>

        <h2>Rodada {rodada}</h2>

        <div className="jogadores">
          <div>
            <h3>Jogador 1</h3>
            <img src={`/dado/dado${dados1[0]}.png`} width={60} />
            <img src={`/dado/dado${dados1[1]}.png`} width={60} />
          </div>

          <div>
            <h3>Jogador 2</h3>
            <img src={`/dado/dado${dados2[0]}.png`} width={60} />
            <img src={`/dado/dado${dados2[1]}.png`} width={60} />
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
            Jogar rodada
          </button>
        ) : (
          <div>
            <h2>
              {placar1 > placar2
                ? "Jogador 1 venceu"
                : placar2 > placar1
                ? "Jogador 2 venceu"
                : "Empate geral"}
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