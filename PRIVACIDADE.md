# Privacidade e segurança — Gacha Translation Hub

Este launcher foi feito para ser **limpo e verificável**. Em resumo:

## O que ele NÃO faz
- ❌ **Não coleta dados seus.** Nenhum dado pessoal, nenhum identificador, nada.
- ❌ **Não tem telemetria.** Ele não manda relatório de uso para lugar nenhum.
- ❌ **Não guarda segredos.** Não há chave de API, senha nem token dentro do programa.
- ❌ **Não pede permissão de administrador.** Instala só para o seu usuário.
- ❌ **Não injeta código em outros programas nem no jogo.** Só usa funções normais de arquivo do Windows.

## O que ele faz, e com quem fala
- ✅ Fala com o **GitHub** para ler as *releases* públicas da tradução (a mesma página que qualquer pessoa abre no navegador) e baixar o pacote `.json.gz`.
- ✅ No banner, carrega uma **imagem de fundo estática** do jogo (a mesma que o launcher oficial usa, do CDN da Yostar). É só uma imagem; nenhum dado seu é enviado.
- ✅ Confere o **SHA-256** de cada pacote baixado, para garantir que veio inteiro.
- ✅ Entrega o pacote ao **launcher da CPDD**, que é quem aplica a tradução no jogo. O hub nunca altera os arquivos do jogo sozinho.
- ✅ Guarda só no **seu PC** (`%LocalAppData%\GachaTranslationHub\`): qual versão está instalada, a pasta do jogo e um backup para restaurar. Nada disso sai do seu computador.

## Como conferir que o download é o original
Toda *release* traz o **SHA-256** do instalador. Para conferir no Windows:

```powershell
Get-FileHash "Gacha Translation Hub_0.1.0_x64-setup.exe" -Algorithm SHA256
```

O valor tem que bater com o publicado na *release*.

## Sobre o aviso do Windows (SmartScreen)
O instalador **ainda não tem assinatura digital** (um certificado custa por ano). Por isso o Windows pode mostrar *"editor desconhecido"*. É esperado. Para instalar: **Mais informações → Executar assim mesmo**.

> Nota técnica: de propósito, o programa **não** é "ofuscado" nem "empacotado". Isso é de caso pensado: empacotar um `.exe` é justamente o que faz o antivírus marcá-lo como suspeito — ruim para um programa que fica perto de um jogo com anti-cheat. A segurança aqui vem de **não ter segredo e não enviar dados** (dá para verificar), não de esconder o código.
