# Como publicar este repositório (passo a passo)

> Nada é publicado sozinho. Você faz cada passo. Troque `ReinhardTDT/gacha-translation-hub` pelo nome real
> que você criar no GitHub (ex.: `ReinhardTDT/gacha-translation-hub`).

## 1. Criar o repositório no GitHub
- Crie um repositório **novo e separado** da tradução, público.
- Sugestão de nome: `gacha-translation-hub`.

## 2. Subir o conteúdo (README + imagens + privacidade)
Dentro desta pasta `launcher-repo`:

```powershell
git init
git add README.md PRIVACIDADE.md COMO-PUBLICAR.md imagens .gitignore
git commit -m "Tutorial e primeira versão do launcher"
git branch -M main
git remote add origin https://github.com/ReinhardTDT/gacha-translation-hub.git
git push -u origin main
```

> O `.gitignore` já evita subir o `.exe` para dentro do repositório. O instalador vai
> **anexado na Release** (passo 3), que é o lugar certo para arquivos grandes.

## 3. Publicar a Release com o instalador (como BETA, por enquanto)

```powershell
gh release create v0.1.0 `
  "Gacha-Translation-Hub-0.1.0-setup.exe" `
  --repo ReinhardTDT/gacha-translation-hub `
  --title "Gacha Translation Hub v0.1.0 (beta)" `
  --notes-file "RELEASE-NOTES-0.1.0.md" `
  --prerelease
```

- `--prerelease` marca como **beta** — bom para soltar primeiro para um grupo pequeno.
- Quando for para o público geral, publique uma nova release **sem** o `--prerelease`.

## 4. Conferir
- Abra a página da Release e veja se o `.exe` está anexado.
- O **SHA-256** nas notas tem que bater com o do arquivo. Para conferir:
  ```powershell
  Get-FileHash "Gacha-Translation-Hub-0.1.0-setup.exe" -Algorithm SHA256
  ```

## A cada versão nova do launcher
1. Gerar o instalador: `scripts\publicar-launcher.ps1` (na pasta do projeto).
2. Copiar o novo `.exe` e as `RELEASE-NOTES` para esta pasta.
3. `gh release create vX.Y.Z "...setup.exe" --repo ReinhardTDT/gacha-translation-hub --notes-file "RELEASE-NOTES-X.Y.Z.md"`.
