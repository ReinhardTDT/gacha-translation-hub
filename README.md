# Gacha Translation Hub

Um launcher simples para **instalar, manter atualizada e abrir** a tradução pt-BR do
**Azur Promilia**. Ele baixa a tradução mais recente, entrega ao patcher da comunidade
(CPDD) e abre o jogo — tudo por aqui.

## 📺 Vídeo-tutorial

[<img src="imagens/video-thumb.png" width="640" alt="Assista ao vídeo-tutorial">](https://github.com/ReinhardTDT/gacha-translation-hub/raw/main/video-tutorial.mp4)

**▶ Clique na imagem acima para assistir** (1 min, sem áudio). Prefere ler? O passo a passo
com imagens está logo abaixo.

### O que acontece no vídeo (explicação)

O vídeo é **sem áudio**, então aqui vai o que está sendo mostrado, por partes:

1. **O jogo está sendo restaurado para o japonês.** Isso só é preciso **quando o jogo recebe
   uma atualização oficial**. Por quê? Quando a Yostar atualiza o jogo, ela troca alguns
   arquivos — justamente os que a tradução tinha alterado. Se você aplicasse a tradução por
   cima de um jogo atualizado pela metade, os textos ficariam **misturados** (parte traduzida,
   parte não). Restaurar devolve o jogo ao original japonês, limpo, antes de qualquer coisa.

2. **Abrir o jogo para atualizar — só se tiver atualização.** Depois de restaurar, se havia
   uma atualização do jogo, você abriria o jogo, deixaria ele baixar a atualização e fecharia.
   **No vídeo não havia atualização do jogo**, então esse passo foi pulado: não precisei abrir
   o jogo para atualizar.

3. **Aplicar a tradução.** Como não tinha atualização, foi só clicar direto em **"Aplicar
   tradução"**. O launcher entrega a tradução ao launcher da CPDD; nele, clica-se só em
   **"Apply translation"** (não precisa do "Update and launch"). O launcher fecha a CPDD
   sozinho quando termina.

4. **A tela final de sucesso**, igual à do vídeo: *"Tradução aplicada com sucesso!"* — e aí é
   só jogar pelo botão **Jogar**.

> **Resumindo:** restaurar só é preciso quando o **jogo** atualiza. Se for só a **tradução**
> que mudou, o botão vira direto **"Atualizar tradução"** — nem passa pela restauração.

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

O launcher checa sozinho e avisa. São dois casos:

**1. Só a tradução mudou (o jogo NÃO atualizou)** — o caso mais comum.
- O botão **"Jogar"** vira **"Atualizar tradução"**.
- Clique, deixe aplicar na CPDD ("Apply translation"), e pronto: é só **Jogar**.
- Não passa por restauração nenhuma.

**2. O jogo (oficial) atualizou.**
- O launcher mostra **"Restaurar para japonês"**. Clique — ele devolve o jogo ao original,
  com segurança (usando as cópias que a CPDD guardou).
- Depois de restaurar, o botão principal já fica em **"Aplicar tradução"**. Então:
  - se o jogo tinha atualização pendente, clique em **"O jogo tinha atualização? Abra o
    jogo"**, deixe o jogo atualizar, feche, e então **"Aplicar tradução"**;
  - se não tinha atualização, é só clicar direto em **"Aplicar tradução"**.
- O launcher te mostra esses passos na tela.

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
