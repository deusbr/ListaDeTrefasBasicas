# Lista de Tarefas Básicas

Uma aplicação web moderna para gerenciamento de tarefas pessoais, desenvolvida com JavaScript puro, HTML5 e CSS3. O projeto oferece funcionalidades completas de CRUD (Create, Read, Update, Delete) para tarefas, com modo offline integrado e interface responsiva.

## 🚀 Funcionalidades

- ✅ **Criar tarefas** - Adicione novas tarefas com título e descrição
- ✏️ **Editar tarefas** - Edite tarefas existentes com clique duplo ou botão de edição
- ✅ **Marcar como concluída** - Toggle entre pendente e concluída
- 🗑️ **Excluir tarefas** - Remove tarefas individuais
- 🔍 **Filtrar tarefas** - Visualize todas, pendentes ou concluídas
- 🧹 **Limpeza em massa** - Limpe todas as tarefas ou apenas as concluídas
- 💾 **Modo offline** - Funciona com localStorage quando a API estiver indisponível
- 📱 **Design responsivo** - Interface adaptável para desktop e mobile

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica da aplicação
- **CSS3** - Estilização moderna com gradientes e animações
- **JavaScript ES6+** - Lógica da aplicação e manipulação do DOM
- **Font Awesome** - Ícones para melhor experiência visual
- **API REST** - Integração com backend para persistência de dados

## 📁 Estrutura do Projeto

```
ListaDeTrefasBasicas/
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos e responsividade
├── api.js              # Lógica JavaScript e integração com API
└── .trae/
    └── rules           # Configurações do projeto
```

## 📋 Como Usar

1. **Instalar e executar**:
   - Clone o repositório
   - Abra o arquivo `index.html` em um navegador web moderno

2. **Adicionar tarefas**:
   - Digite o título da tarefa no campo de entrada
   - Pressione Enter ou clique no botão "+"

3. **Gerenciar tarefas**:
   - Clique no círculo para marcar como concluída
   - Clique no ícone de edição para modificar o texto
   - Clique no ícone da lixeira para excluir

4. **Filtrar visualização**:
   - Use os botões "Todas", "Pendentes" ou "Concluídas"

5. **Limpeza**:
   - "Limpar Concluídas" remove apenas tarefas finalizadas
   - "Limpar Todas" remove todas as tarefas

## 🔧 Configuração da API

O projeto está configurado para usar uma API externa:
- **URL da API**: `https://task-manager-api-not39.vercel.app`
- **Fallback**: localStorage para modo offline
- **Timeout**: 5 segundos para requisições

### Endpoints utilizados:
- `GET /tasks?sessionId=ID` - Buscar tarefas
- `POST /tasks?sessionId=ID` - Criar tarefa
- `PUT /tasks/ID?sessionId=ID` - Atualizar tarefa
- `DELETE /tasks/ID?sessionId=ID` - Excluir tarefa

## 💡 Características Técnicas

### Modo Offline
- Detecção automática de disponibilidade da API
- Sincronização automática com localStorage
- Funcionamento completo mesmo sem conexão

### Responsividade
- Layout adaptável para telas pequenas
- Interface otimizada para dispositivos móveis
- Breakpoint principal: 500px

### Gestão de Estado
- Gerenciamento local de estado com arrays JavaScript
- Sincronização bidirecional entre API e localStorage
- IDs únicos para tarefas locais e remotas

## 🎨 Design

- **Paleta de cores**: Gradientes roxo/azul (#667eea, #764ba2)
- **Tipografia**: Segoe UI, Tahoma, Geneva, Verdana
- **Animações**: Transições suaves e fade-in para novos elementos
- **Ícones**: Font Awesome 6.4.0

## 🌐 Compatibilidade

- Navegadores modernos com suporte a ES6+
- Chrome, Firefox, Safari, Edge (versões recentes)
- Dispositivos móveis iOS e Android

## 📱 Instruções Mobile

- Interface totalmente responsiva
- Toque para marcar/desmarcar tarefas
- Swipe e toque para edição
- Layout otimizado para telas pequenas

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests

## 📄 Licença

Este projeto está sob licença livre para uso pessoal e educacional.

---

**Desenvolvido com ❤️ para gerenciamento eficiente de tarefas pessoais.**
