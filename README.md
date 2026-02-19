# iScanner

**Aplicativo de Scanner 100% Gratuito** — Documentos digitais, câmera, galeria e importação de arquivos em React Native + Expo.

![Expo SDK 54](https://img.shields.io/badge/Expo-SDK%2054-000020.svg?style=flat&logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB.svg?style=flat&logo=react)

## Sobre o Projeto

O iScanner é um app multiplataforma (iOS e Android) para escanear documentos, capturar fotos, importar arquivos da galeria ou do sistema e visualizar documentos com preview digital. Desenvolvido com **Expo SDK 54**, **React Native** e **TypeScript**.

## Funcionalidades

- **Câmera** — Captura de documentos e fotos em tempo real
- **Galeria** — Importação de imagens existentes
- **Importar arquivos** — Documentos (PDF, imagens) via seletor de arquivos
- **Visualização de documentos** — Preview de imagens e PDFs com alternância Digitalização/OCR
- **Histórico** — Listagem por categorias (PDFs, Imagens, Contratos, Faturas)
- **Favoritos** — Seção para documentos favoritos (em desenvolvimento)
- **Ajustes** — Configurações do app (em desenvolvimento)
- **Premium** — Tela de assinatura com planos anual e mensal

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| **Expo SDK 54** | Framework e build |
| **React Native 0.81** | UI multiplataforma |
| **Expo Router** | Navegação baseada em arquivos |
| **expo-camera** | Captura de fotos |
| **expo-image-picker** | Acesso à galeria |
| **expo-document-picker** | Importação de arquivos |
| **TypeScript** | Tipagem estática |

## Estrutura do Projeto

```
iScanner/
├── app/
│   ├── (tabs)/           # Navegação por abas
│   │   ├── index.tsx     # Início / Meus Documentos
│   │   ├── historico.tsx # Histórico de escaneamentos
│   │   ├── favoritos.tsx # Favoritos
│   │   ├── ajustes.tsx   # Ajustes
│   │   └── scan-button   # Botão central de scan
│   ├── scanner.tsx       # Tela de câmera e captura
│   ├── document-details.tsx  # Detalhes e preview do documento
│   ├── premium.tsx       # Assinatura Premium
│   └── _layout.tsx       # Layout raiz e rotas
├── components/
│   ├── AppHeader.tsx     # Cabeçalho reutilizável
│   ├── CustomTabBar.tsx  # Barra de abas customizada
│   └── useColorScheme.ts
├── constants/
│   ├── Colors.ts
│   └── Theme.ts
└── assets/
    ├── fonts/
    └── images/
```

## Requisitos

- **Node.js 20.19+** (obrigatório para Expo SDK 54)
- iOS: Xcode 16.1+ e simulador ou dispositivo
- Android: Android Studio e emulador ou dispositivo
- [Expo Go](https://expo.dev/go) no dispositivo (opcional)

### Erro: `TypeError: configs.toReversed is not a function`

O Metro usa recursos do Node 20+. Atualize o Node:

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

Verifique: `node -v` deve retornar 20.19.x ou superior.

## Como Rodar

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npm start
```

Ou diretamente para iOS/Android:

```bash
npm run ios
npm run android
```

Com **Expo Go**: escaneie o QR code com a câmera (iOS) ou abra no simulador com **i** (iOS) ou **a** (Android) no terminal.

## Permissões

O app solicita:

- **Câmera** — Para escanear documentos
- **Galeria/Fotos** — Para importar imagens

## Licença

Projeto de uso livre. Sinta-se à vontade para contribuir ou usar como base.

## Repositório

[vinileme/scanner_app](https://github.com/vinileme/scanner_app)
