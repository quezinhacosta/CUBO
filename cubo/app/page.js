"use client";

import { useRouter } from "next/navigation";
import "./globals.css"; 

export default function Home() {
  const router = useRouter();

  function iniciarJogo() {
    router.push("/jogo");
  }

  return (
    <main className="container">
      <div className="card">

        <h1 className="titulo">Jogo de Dados</h1>

        <p className="descricao">
          Bem-vindo ao jogo de dados! Prepare-se para uma disputa emocionante entre dois jogadores.
        </p>

        <div className="regras">
          <p><strong>Como funciona:</strong></p>
          <ul>
            <li>O jogo possui 5 rodadas</li>
            <li>Cada jogador lança 2 dados</li>
            <li>A soma dos dados define o resultado</li>
            <li>Quem tiver a maior soma vence a rodada</li>
            <li>No final, quem vencer mais rodadas ganha</li>
          </ul>
        </div>

        <button className="botao" onClick={iniciarJogo}>
          Iniciar Jogo
        </button>

      </div>
    </main>
  );
}