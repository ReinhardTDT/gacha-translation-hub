# Gacha Translation Hub

Um launcher simples para **instalar, manter atualizada e abrir** a tradução pt-BR do
**Azur Promilia**. Ele baixa a tradução mais recente, entrega ao patcher da comunidade
(CPDD) e abre o jogo — tudo por aqui.

## 📺 Vídeo-tutorial

<video src="https://github.com/ReinhardTDT/gacha-translation-hub/raw/main/video-tutorial.mp4" controls width="720"></video>

> Prefere ler? O passo a passo com imagens está logo abaixo.

- ✅ Acha o jogo no seu PC sozinho
- ✅ Baixa e atualiza a tradução automaticamente
- ✅ Mostra as novidades de cada versão e quantos downloads já teve
- ✅ **Não coleta dados, não tem telemetria** — veja [PRIVACIDADE.md](PRIVACIDADE.md)

---

## Antes de começar

Você precisa de **duas coisas instaladas**:

1. **Azur Promilia** (versão japonesa para PC, da Yostar).
2. **O patcher da comunidade CPDD** (o mesmo que aplica o inglês). Abra ele **uma vez** e
   escolha a pasta do jogo nele. É a CPDD quem aplica a tradução; o launcher só facilita.

> Não sabe instalar o jogo ou o patcher? Veja o tutorial da tradução:
> **https://github.com/ReinhardTDT/azur-promilia-ptbr**

---

## Etapa 1 — Baixar e instalar o launcher

1. Vá em **[Releases](../../releases)** (aqui no GitHub) e baixe o
   **`Gacha-Translation-Hub-…-setup.exe`**.
2. Abra o instalador.
3. Se o Windows mostrar **"editor desconhecido"**, clique em **Mais informações →
   Executar assim mesmo**. É normal: o programa ainda não tem assinatura paga. Ele é
   aberto e não coleta nada (dá para conferir o SHA-256 na própria release).
4. Pronto: cria atalho no **Menu Iniciar** e na **Área de Trabalho**.

---

## Etapa 2 — Abrir o launcher

Abra o **Gacha Translation Hub**. Ele acha o jogo sozinho e mostra a tradução, os
downloads e as novidades.

<p align="center"><img src="imagens/01-launcher.png" width="680" alt="Launcher aberto"></p>

> Se ele não achar o jogo (por exemplo, instalado em outro drive), clique em
> **"Escolher outra pasta…"** e aponte o `AzurPromiliaJP.exe`.

---

## Etapa 3 — Instalar a tradução

Clique no botão principal:

- Primeira vez: **"Instalar tradução"**.
- Quando sair uma versão nova: o botão vira **"Atualizar tradução"**.

O launcher baixa a tradução, confere o arquivo e **abre a CPDD** para aplicar.

---

## Etapa 4 — Aplicar na CPDD

Quando a CPDD abrir, clique **só no botão "Apply translation"**.

> ⚠️ **Não precisa clicar em "Update and launch".** É só o **"Apply translation"**.

<p align="center"><img src="imagens/03-cpdd-apply.png" width="680" alt="Botão Apply translation na CPDD"></p>

Espere a CPDD terminar de aplicar. O launcher **fecha a CPDD sozinho** quando ela acaba.

---

## Etapa 5 — Jogar

Aparece **"Tradução aplicada com sucesso!"**. Escolha como abrir:

- **Abrir pelo nosso launcher** (recomendado): abre o jogo direto, já traduzido.
- **Abrir pelo launcher da CPDD**: abre a CPDD para você clicar em "Launch game".

<p align="center"><img src="imagens/04-aplicada.png" width="680" alt="Pop-up de tradução aplicada"></p>

Da próxima vez, é só clicar em **Jogar** aqui no launcher. 🎮

---

## Quando sair uma atualização

O launcher checa sozinho e avisa. Depende do tipo:

- **Só a tradução mudou** (o jogo não atualizou): o botão vira **"Atualizar tradução"**.
  Clique, deixe aplicar na CPDD, e depois jogue.
- **O jogo atualizou**: o launcher mostra **"Restaurar para japonês"** primeiro. Faça esse
  passo (ele devolve o jogo ao original japonês com segurança), deixe o jogo se atualizar,
  e só então aplique a tradução nova. O próprio launcher te guia nessa ordem.

---

## Configurações

No rodapé da barra lateral, em **Configurações**, você pode escolher o **tema** (Sistema,
Claro ou Escuro) e ligar/desligar a **atualização automática** da tradução.

<p align="center"><img src="imagens/05-configuracoes.png" width="560" alt="Configurações"></p>

---

## Perguntas comuns

**O launcher traduz o jogo sozinho?**
Não. Quem aplica a tradução é a CPDD. O launcher baixa a tradução, entrega para a CPDD e
organiza tudo. Por isso você precisa da CPDD instalada.

**Ele mexe nos arquivos do jogo?**
Não. Para restaurar o japonês, ele usa as cópias originais que a própria CPDD guardou, e
confere cada uma pelo SHA-256 antes de copiar.

**Ele coleta meus dados?**
Não. Sem coleta, sem telemetria, sem segredos. Ele só fala com o GitHub para baixar a
tradução. Veja [PRIVACIDADE.md](PRIVACIDADE.md).

**O Windows disse que é de "editor desconhecido".**
É por não ter assinatura digital paga. Clique em **Mais informações → Executar assim
mesmo**. Confira o **SHA-256** na release se quiser ter certeza de que baixou o original.
