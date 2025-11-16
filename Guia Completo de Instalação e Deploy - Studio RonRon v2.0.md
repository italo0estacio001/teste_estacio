# Guia Completo de Instalação e Deploy - Studio RonRon v2.0

## 📋 Índice
1. [Ferramentas Necessárias](#ferramentas-necessárias)
2. [Instalação do Ambiente](#instalação-do-ambiente)
3. [Configuração do Projeto](#configuração-do-projeto)
4. [Geração do APK](#geração-do-apk)
5. [Publicação no GitHub](#publicação-no-github)
6. [Instalação no Android](#instalação-no-android)
7. [Novas Funcionalidades](#novas-funcionalidades)

---

## 🛠️ Ferramentas Necessárias

Antes de começar, você precisa ter instaladas as seguintes ferramentas no seu computador:

### 1. **Node.js e npm/pnpm**
- **O que é:** Ambiente de execução JavaScript e gerenciador de pacotes
- **Por que:** Necessário para executar o projeto React Native
- **Como instalar:**
  - Acesse: https://nodejs.org/
  - Baixe a versão LTS (recomendada)
  - Execute o instalador e siga as instruções
  - Verifique a instalação no terminal:
    ```bash
    node --version
    npm --version
    ```

### 2. **pnpm (Gerenciador de Pacotes)**
- **O que é:** Gerenciador de pacotes mais rápido que npm
- **Como instalar:**
  ```bash
  npm install -g pnpm
  ```
  - Verifique a instalação:
    ```bash
    pnpm --version
    ```

### 3. **Visual Studio Code (VS Code)**
- **O que é:** Editor de código profissional
- **Como instalar:**
  - Acesse: https://code.visualstudio.com/
  - Baixe e instale
  - Extensões recomendadas:
    - ES7+ React/Redux/React-Native snippets
    - Prettier - Code formatter
    - Thunder Client (para testar APIs)

### 4. **Git**
- **O que é:** Sistema de controle de versão
- **Como instalar:**
  - Acesse: https://git-scm.com/
  - Baixe e instale
  - Verifique a instalação:
    ```bash
    git --version
    ```

### 5. **Expo CLI**
- **O que é:** Ferramenta para desenvolvimento e build de aplicativos React Native
- **Como instalar:**
  ```bash
  npm install -g expo-cli
  ```
  - Verifique a instalação:
    ```bash
    expo --version
    ```

### 6. **EAS CLI (Expo Application Services)**
- **O que é:** Ferramenta para gerar APK e publicar aplicativos
- **Como instalar:**
  ```bash
  npm install -g eas-cli
  ```
  - Verifique a instalação:
    ```bash
    eas --version
    ```

### 7. **Android Studio (Opcional, mas recomendado)**
- **O que é:** IDE para desenvolvimento Android
- **Como instalar:**
  - Acesse: https://developer.android.com/studio
  - Baixe e instale
  - Útil para emular o aplicativo durante desenvolvimento

---

## 🔧 Instalação do Ambiente

### Passo 1: Clonar ou Descompactar o Projeto

Se o projeto está em um arquivo ZIP:
```bash
# Descompacte o arquivo studio-ronron-app.zip
# Abra o terminal na pasta descompactada
cd studio-ronron-app
```

Se o projeto está no GitHub:
```bash
git clone https://github.com/seu-usuario/studio-ronron-app.git
cd studio-ronron-app
```

### Passo 2: Instalar Dependências

No terminal, dentro da pasta do projeto, execute:
```bash
pnpm install
```

Este comando instalará todas as dependências necessárias (React Native, Expo, XLSX, etc.).

### Passo 3: Verificar a Instalação

Verifique se o arquivo `package.json` contém as seguintes dependências:
```json
{
  "dependencies": {
    "react": "~18.2.0",
    "react-native": "0.73.0",
    "expo": "~50.0.0",
    "@react-native-async-storage/async-storage": "^1.21.0",
    "xlsx": "^0.18.5",
    "expo-file-system": "^19.0.17",
    "expo-sharing": "^14.0.7"
  }
}
```

---

## 📱 Configuração do Projeto

### Passo 1: Testar Localmente

Para testar o aplicativo no seu computador ou smartphone (via Expo Go):

```bash
pnpm start
```

Isso abrirá um menu no terminal. Escolha uma opção:
- **`w`** - Abrir no navegador (web)
- **`a`** - Abrir em emulador Android
- **`i`** - Abrir em emulador iOS (apenas macOS)
- **`j`** - Abrir no Expo DevTools

### Passo 2: Testar no Smartphone

1. Instale o aplicativo **Expo Go** na Play Store (Android) ou App Store (iOS)
2. No terminal, após executar `pnpm start`, escaneie o QR code com seu smartphone
3. O aplicativo abrirá no Expo Go

### Passo 3: Configurar Conta Expo (Necessário para Build)

Para gerar o APK, você precisa de uma conta Expo:

1. Acesse: https://expo.dev/
2. Clique em "Sign Up" e crie uma conta gratuita
3. No terminal, faça login:
   ```bash
   eas login
   ```
4. Digite seu email e senha da conta Expo

---

## 📦 Geração do APK

### Passo 1: Configurar o Arquivo eas.json

O arquivo `eas.json` já está configurado no projeto com as seguintes opções:

```json
{
  "cli": {
    "version": ">= 5.0.0"
  },
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### Passo 2: Gerar o APK

No terminal, execute:

```bash
eas build -p android --profile preview
```

**Explicação:**
- `-p android` - Especifica que é para Android
- `--profile preview` - Usa o perfil de preview (mais rápido)

### Passo 3: Acompanhar o Build

1. O EAS CLI abrirá uma página no navegador mostrando o progresso
2. O build pode levar de 5 a 15 minutos
3. Quando terminar, você receberá um link para baixar o APK

### Passo 4: Baixar o APK

1. Acesse o link fornecido
2. Clique em "Download APK"
3. O arquivo será salvo na pasta `Downloads` do seu computador

**Arquivo gerado:** `studio-ronron-app.apk`

---

## 📤 Publicação no GitHub

### Passo 1: Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Preencha os dados:
   - **Repository name:** `studio-ronron-app`
   - **Description:** `Aplicativo de gerenciamento de pedidos para Studio RonRon`
   - **Public/Private:** Escolha conforme preferir
3. Clique em "Create repository"

### Passo 2: Configurar Git Localmente

No terminal, dentro da pasta do projeto:

```bash
# Inicializar repositório git (se não estiver inicializado)
git init

# Adicionar arquivo de configuração
git config user.name "Seu Nome"
git config user.email "seu.email@example.com"

# Adicionar todos os arquivos
git add .

# Criar primeiro commit
git commit -m "Inicial: Studio RonRon v2.0 com menu lateral e exportação Excel"

# Adicionar remote (substitua seu-usuario pelo seu username do GitHub)
git remote add origin https://github.com/seu-usuario/studio-ronron-app.git

# Fazer push para o GitHub
git branch -M main
git push -u origin main
```

### Passo 3: Verificar no GitHub

1. Acesse seu repositório: `https://github.com/seu-usuario/studio-ronron-app`
2. Verifique se todos os arquivos foram enviados
3. Você pode compartilhar este link com sua equipe

### Passo 4: Atualizar o Repositório (Futuro)

Sempre que fizer mudanças no código:

```bash
# Adicionar mudanças
git add .

# Criar commit com descrição
git commit -m "Descrição das mudanças"

# Enviar para GitHub
git push origin main
```

---

## 📱 Instalação no Android

### Método 1: Transferência via USB

1. **Conectar o smartphone ao computador:**
   - Use um cabo USB
   - Ative o "Modo de Depuração USB" nas configurações do Android

2. **Transferir o APK:**
   - Copie o arquivo `studio-ronron-app.apk` para a pasta do smartphone
   - Ou use o comando:
     ```bash
     adb push studio-ronron-app.apk /sdcard/Download/
     ```

3. **Instalar o APK:**
   - Abra o gerenciador de arquivos do smartphone
   - Navegue até a pasta `Download`
   - Toque no arquivo `studio-ronron-app.apk`
   - Clique em "Instalar"
   - Aguarde a instalação

### Método 2: Transferência via Email ou Cloud

1. **Enviar o APK:**
   - Envie o arquivo por email para você mesmo
   - Ou faça upload em um serviço de cloud (Google Drive, Dropbox, etc.)

2. **Baixar no Smartphone:**
   - Abra o email ou acesse o cloud
   - Baixe o arquivo `studio-ronron-app.apk`

3. **Instalar:**
   - Abra o gerenciador de arquivos
   - Localize o arquivo baixado
   - Toque para instalar

### Método 3: Instalação Direta (Recomendado)

Se você tem o link de download do APK:

1. **No smartphone, abra o navegador**
2. **Acesse o link de download**
3. **Clique em "Baixar"**
4. **Quando terminar, clique em "Instalar"**

### Habilitar Instalação de Fontes Desconhecidas

Se o Android bloquear a instalação:

1. Abra **Configurações**
2. Vá para **Segurança** ou **Privacidade**
3. Ative **"Instalar de fontes desconhecidas"** ou **"Permitir instalação de apps desconhecidos"**
4. Tente instalar novamente

### Verificar a Instalação

1. Procure o ícone **"Studio RonRon"** na tela inicial
2. Toque para abrir o aplicativo
3. Comece a usar!

---

## 🆕 Novas Funcionalidades (v2.0)

### Menu Lateral (Drawer)

- **Como usar:** Toque no ícone ☰ no canto superior esquerdo
- **Opções:**
  - 📋 **Pedidos** - Volta para a tela principal
  - 📊 **Relatório** - Visualiza estatísticas e todos os pedidos
  - 📥 **Exportar Excel** - Gera e compartilha planilha

### Aba de Relatório

- **Acesso:** Menu Lateral → 📊 Relatório
- **Mostra:**
  - Total de pedidos cadastrados
  - Quantidade de pedidos concluídos
  - Quantidade de pedidos pendentes
  - Lista detalhada de todos os pedidos

### Exportação para Excel

- **Acesso:** Menu Lateral → 📥 Exportar Excel
- **Gera:**
  - Planilha com título "Pedidos do dia: [data]"
  - Todas as informações dos pedidos (cliente, tipo, telefone, status)
  - Arquivo em formato `.xlsx`
- **Compartilhamento:**
  - O arquivo é automaticamente compartilhado via email, WhatsApp, etc.
  - Você escolhe o aplicativo para enviar

### Melhorias na Interface

- Menu lateral estilo Android nativo
- Cores personalizadas (lilás, verde, rosa, azul escuro)
- Logomarca da Studio RonRon no cabeçalho
- Estatísticas visuais no relatório
- Botões de ação melhorados

---

## 🐛 Solução de Problemas

### Problema: "pnpm: command not found"
**Solução:** Instale o pnpm globalmente:
```bash
npm install -g pnpm
```

### Problema: "eas: command not found"
**Solução:** Instale o EAS CLI:
```bash
npm install -g eas-cli
```

### Problema: Build falha com erro de autenticação
**Solução:** Faça login novamente:
```bash
eas logout
eas login
```

### Problema: APK não instala no Android
**Solução:**
1. Verifique se a versão do Android é compatível (mínimo Android 5.0)
2. Habilite "Instalar de fontes desconhecidas"
3. Libere espaço de armazenamento no dispositivo

### Problema: Aplicativo não abre
**Solução:**
1. Reinicie o smartphone
2. Desinstale e reinstale o aplicativo
3. Verifique se todas as permissões foram concedidas

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Consulte a documentação oficial: https://docs.expo.dev/
2. Acesse o GitHub do projeto
3. Entre em contato com a equipe de desenvolvimento

---

**Studio RonRon - Criatividade que Ronrona! 🐱**

Última atualização: Novembro de 2025
Versão: 2.0
