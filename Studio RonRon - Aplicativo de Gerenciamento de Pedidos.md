
## Visão Geral do Projeto

Este documento apresenta o projeto completo do aplicativo Android desenvolvido para a gráfica **Studio RonRon**. O aplicativo foi construído utilizando **React Native** com **Expo**, permitindo o gerenciamento eficiente de pedidos e tarefas da gráfica através de uma interface intuitiva e personalizada.

## Características Principais

O aplicativo **Studio RonRon** foi desenvolvido com foco na simplicidade e praticidade, oferecendo as seguintes funcionalidades principais:

**Sistema de Cadastro Completo**: O aplicativo permite o registro detalhado de cada pedido, incluindo a data da solicitação, tipo de pedido (cartões de visita, banners, panfletos ou adesivos), nome do cliente, telefone para contato e campo para ajustes ou observações específicas do pedido.

**Gestão de Tarefas**: Cada pedido pode ser marcado como concluído através de um botão visual intuitivo. Os pedidos concluídos ficam levemente transparentes, facilitando a distinção entre tarefas pendentes e finalizadas.

**Comunicação Direta com Clientes**: Quando um telefone é cadastrado, o aplicativo oferece a opção de entrar em contato com o cliente diretamente através do WhatsApp ou da função de chamada telefônica do dispositivo.

**Interface Personalizada**: A interface foi desenvolvida respeitando a identidade visual da Studio RonRon, utilizando as cores da marca (lilás claro no fundo, verde para elementos de ação e rosa para edição), além de exibir a logomarca oficial no cabeçalho do aplicativo.

**Armazenamento Local**: Todos os dados são salvos automaticamente no dispositivo através do AsyncStorage, garantindo que as informações permaneçam disponíveis mesmo após o fechamento do aplicativo.

## Estrutura do Projeto

O projeto está organizado da seguinte forma:

```
studio-ronron-app/
├── App.js                 # Componente principal do aplicativo
├── app.json              # Configurações do Expo
├── eas.json              # Configurações de build
├── package.json          # Dependências do projeto
├── assets/
│   └── logo.jpg          # Logomarca da Studio RonRon
├── README.md             # Documentação básica
├── INSTALACAO.md         # Guia completo de instalação e deploy
└── GUIA_USO.md          # Manual de uso do aplicativo
```

## Tecnologias Utilizadas

O desenvolvimento do aplicativo foi realizado com as seguintes tecnologias:

**React Native**: Framework JavaScript para desenvolvimento de aplicativos móveis nativos, permitindo criar aplicações Android e iOS com uma única base de código.

**Expo**: Plataforma que simplifica o desenvolvimento React Native, oferecendo ferramentas para build, deploy e acesso a APIs nativas sem necessidade de configuração complexa.

**AsyncStorage**: Biblioteca para armazenamento persistente de dados localmente no dispositivo, utilizada para salvar os pedidos cadastrados.

**Expo Linking**: API para integração com funcionalidades nativas do dispositivo, como abrir o WhatsApp e realizar chamadas telefônicas.

## Paleta de Cores

A interface do aplicativo utiliza as cores oficiais da marca Studio RonRon:

| Cor | Código Hexadecimal | Uso |
|-----|-------------------|-----|
| Lilás Claro | #E8D5F2 | Fundo principal do aplicativo |
| Verde | #8FD9A8 | Botões de ação, destaque e conclusão |
| Rosa | #FFB6C1 | Botão de edição e indicador de tarefa concluída |
| Azul Escuro | #2D3E50 | Cabeçalho e textos principais |

## Como Utilizar o Projeto

O projeto está pronto para ser utilizado e pode ser executado em três etapas principais:

**Configuração do Ambiente**: É necessário ter instalado o Node.js (versão LTS recomendada), o gerenciador de pacotes pnpm e o Visual Studio Code. O arquivo `INSTALACAO.md` contém instruções detalhadas sobre como instalar cada ferramenta.

**Execução Local**: Após clonar ou descompactar o projeto, execute `pnpm install` para instalar as dependências e `pnpm start` para iniciar o servidor de desenvolvimento. O aplicativo pode ser testado através do aplicativo Expo Go no smartphone ou em emuladores Android/iOS.

**Geração do APK**: Para criar o arquivo de instalação Android, é necessário criar uma conta gratuita no Expo, instalar o EAS CLI e executar o comando `eas build -p android --profile preview`. O processo gera um arquivo APK que pode ser instalado diretamente em dispositivos Android.

## Publicação no GitHub

O projeto pode ser facilmente publicado no GitHub seguindo os passos documentados no arquivo `INSTALACAO.md`. O repositório já está configurado com um arquivo `.gitignore` apropriado, que exclui a pasta `node_modules` e outros arquivos desnecessários do controle de versão.

## Instalação no Dispositivo Android

Para instalar o aplicativo em um smartphone ou tablet Android, é necessário:

1. Transferir o arquivo APK gerado para o dispositivo
2. Habilitar a instalação de aplicativos de fontes desconhecidas nas configurações de segurança
3. Abrir o arquivo APK através de um gerenciador de arquivos e confirmar a instalação

Após a instalação, o ícone do aplicativo **Studio RonRon** estará disponível na lista de aplicativos do dispositivo.

## Documentação Incluída

O projeto inclui três documentos principais para facilitar o uso e manutenção:

**README.md**: Apresentação geral do projeto, funcionalidades e comandos básicos para execução.

**INSTALACAO.md**: Guia completo e detalhado sobre instalação de ferramentas, configuração do ambiente, geração de APK, publicação no GitHub e instalação no dispositivo Android.

**GUIA_USO.md**: Manual de uso do aplicativo, explicando cada funcionalidade e como realizar as operações principais (cadastrar, editar, excluir e marcar pedidos como concluídos).

## Próximos Passos Recomendados

Embora o aplicativo esteja completo e funcional, algumas melhorias futuras podem ser consideradas:

- Implementação de filtros para visualizar apenas pedidos pendentes ou concluídos
- Adição de notificações para lembrar de prazos de entrega
- Sincronização em nuvem para backup automático dos dados
- Geração de relatórios de pedidos por período
- Integração com sistema de pagamento

## Suporte e Manutenção

O código-fonte está bem documentado e organizado, facilitando futuras manutenções e adições de funcionalidades. Todas as dependências utilizadas são amplamente suportadas pela comunidade React Native e Expo.

---

**Desenvolvido com dedicação para Studio RonRon - Criatividade que ronrona!**
