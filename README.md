# iScanner

APLICATIVO DE SCANNER 100% GRATUITO!

Aplicativo de scanner para iOS em React Native + Expo (SDK 54). Design do front-end com duas seções principais: **Dashboard** e **Histórico**.

## Estrutura

- **Dashboard** – Tela principal com área de preview do scanner (placeholder), botão "Escanear" e atalhos para Galeria e Flash.
- **Histórico** – Lista de escaneamentos com cards de exemplo (dados mock; sem funcionalidade real).

## Requisitos

- **Node.js 20.19+** (obrigatório para Expo SDK 54 — Node 18 causa o erro `configs.toReversed is not a function`)
- iOS: Xcode 16.1+ e simulador ou dispositivo
- [Expo Go](https://expo.dev/go) no dispositivo (opcional)

### Se aparecer `TypeError: configs.toReversed is not a function`

O Metro (bundler do Expo) usa um recurso do Node 20+. Atualize o Node:

**Com nvm:**
```bash
nvm install 20
nvm use 20
nvm alias default 20
```

**Com fnm:**
```bash
fnm install 20
fnm use 20
```

Depois confira: `node -v` deve ser 20.19.x ou superior. Em seguida rode `npm install` e `npm run ios` de novo.

## Como rodar

```bash
npm install
npm run ios
```

Ou com Expo Go:

```bash
npx expo start
```

Depois escaneie o QR code com a câmera (iOS) ou abra no simulador com **i** no terminal.

## Observação

Este projeto contém apenas o **design do front-end**. A câmera e o escaneamento real de QR code/código de barras não estão implementados.
