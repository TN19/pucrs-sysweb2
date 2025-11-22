# 🐾 Pet Feliz - Fase 2

## Sistema Web para Petshop - Projeto Completo

---

## 📋 Sobre o Projeto

O **Pet Feliz** é um sistema web completo para um petshop, desenvolvido como projeto acadêmico da disciplina de Fundamentos de Sistemas Web. O projeto evoluiu da Fase 1 (HTML puro) para a Fase 2, que inclui CSS customizado, Bootstrap, JavaScript e funcionalidades dinâmicas.

### Autor
**Ting Wei Chang**  
E-mail: ting.chang@edu.pucrs.br  
Instituição: PUCRS - Pontifícia Universidade Católica do Rio Grande do Sul

---

## 🎯 Objetivos da Fase 2

A Fase 2 teve como objetivos principais:

1. **Estilização Avançada**: Implementação de CSS customizado e Bootstrap para tornar o site mais atrativo
2. **Interatividade**: Desenvolvimento de funcionalidades JavaScript para dinamismo
3. **Formulários Completos**: Criação de formulários de cadastro e agendamento
4. **Acessibilidade**: Implementação de recursos para deficientes visuais
5. **Responsividade**: Adaptação para diferentes dispositivos

---

## 🚀 Funcionalidades Implementadas

### 1. Estilização e Design (CSS/Bootstrap)

- **CSS Customizado**:
  - Gradientes modernos e animações suaves
  - Sistema de cores harmônico (roxo/azul)
  - Efeitos hover e transições
  - Layout responsivo para mobile
  
- **Bootstrap 5.3**:
  - Sistema de grid responsivo
  - Componentes estilizados (botões, alertas, cards)
  - Carrossel de imagens na página inicial
  - Formulários com validação visual

### 2. JavaScript e Interatividade

- **Relógio em Tempo Real**:
  - Exibição de data e hora atualizados a cada segundo
  - Formatação em português (dia da semana, mês por extenso)
  - Presente em todas as páginas

- **Validação de Formulários**:
  - Validação em tempo real dos campos
  - Máscaras automáticas para CPF e telefone
  - Verificação de email válido
  - Alertas personalizados para erros

- **Cálculo Dinâmico**:
  - Cálculo automático do valor total do agendamento
  - Atualização em tempo real conforme seleção do usuário

- **Carrossel de Imagens**:
  - Rotação automática de banners
  - Controles de navegação (anterior/próximo)
  - Indicadores de slide

### 3. Formulários Completos

#### Formulário de Cadastro e Agendamento
- **Dados do Cliente**:
  - Nome completo (obrigatório)
  - CPF com máscara (obrigatório)
  - Sexo (obrigatório)
  - Endereço completo (obrigatório)
  - Telefone com máscara (obrigatório)
  - E-mail com validação (obrigatório)

- **Dados do Pet**:
  - Nome do pet (obrigatório)
  - Raça (obrigatório)
  - Idade em anos (obrigatório, campo numérico)
  - Porte do pet (select com opções)
  - Observações (checkboxes para características especiais)

- **Escolha do Serviço**:
  - Banho Simples (R$ 45,00)
  - Tosa Padrão (R$ 80,00)
  - Banho + Tosa (R$ 110,00)
  - Radio buttons para seleção única

- **Método de Agendamento**:
  - Tele-busca (+R$ 25,00)
  - Entrega no local
  - Radio buttons para seleção

- **Data e Horário**:
  - Campo de data com calendário (não permite datas passadas)
  - Select de horário com opções disponíveis
  - Validação de dia útil

#### Formulário de Contato
- Nome, e-mail, telefone, assunto e mensagem
- Validação de campos obrigatórios
- Checkbox de aceite de comunicações

### 4. Recursos de Acessibilidade

O site foi desenvolvido seguindo as diretrizes WCAG para garantir acessibilidade:

- **Atributos ARIA**:
  - `aria-label` em elementos de navegação
  - `aria-required` em campos obrigatórios
  - `aria-describedby` para descrições de campos
  - `aria-current` para página ativa
  - `aria-live` para conteúdo dinâmico (relógio)
  - `role` para definir papéis semânticos

- **Textos Alternativos**:
  - Todas as imagens possuem atributo `alt` descritivo
  - Descrições detalhadas de produtos e serviços
  - Textos alternativos para ícones decorativos

- **Navegação por Teclado**:
  - Todos os elementos interativos são acessíveis via Tab
  - Ordem lógica de navegação
  - Indicadores visuais de foco

- **Semântica HTML5**:
  - Tags semânticas (`header`, `nav`, `main`, `section`, `article`, `footer`)
  - Hierarquia correta de headings (h1-h4)
  - Uso apropriado de landmarks

- **Contraste e Legibilidade**:
  - Cores com contraste adequado
  - Fontes legíveis e escaláveis
  - Tamanhos de fonte apropriados

- **Formulários Acessíveis**:
  - Labels associados aos inputs
  - Mensagens de erro claras
  - Instruções descritivas

---

## 📁 Estrutura de Arquivos

```
petshop-fase2/
│
├── index.html              # Página inicial com carrossel
├── produtos.html           # Catálogo de produtos
├── servicos.html          # Descrição dos serviços
├── agendamento.html       # Formulário de agendamento
├── contato.html           # Formulário de contato
├── README.md              # Este arquivo
│
├── css/
│   └── style.css          # Estilos customizados
│
└── js/
    └── script.js          # JavaScript com todas as funções
```

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilização avançada com animações e gradientes
- **Bootstrap 5.3**: Framework CSS responsivo
- **JavaScript (ES6+)**: Interatividade e validações

### Bibliotecas e Frameworks
- **Bootstrap**: Sistema de grid, componentes e carrossel
- **JavaScript Vanilla**: Sem dependências externas

### Ferramentas de Desenvolvimento
- **Git**: Controle de versão
- **GitHub**: Repositório e hospedagem
- **GitHub Pages**: Publicação do site

---

## 🎨 Design e Interface

### Paleta de Cores
- **Primária**: `#667eea` (Roxo/Azul)
- **Secundária**: `#764ba2` (Roxo escuro)
- **Sucesso**: `#28a745` (Verde)
- **Fundo**: Gradiente de `#f5f7fa` para `#c3cfe2`
- **Texto**: `#333` (Cinza escuro)

### Tipografia
- Fonte principal: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Tamanhos responsivos e hierárquicos
- Line-height otimizado para legibilidade

### Animações
- Fade in/out em elementos
- Hover effects em cards e botões
- Transições suaves (0.3s ease)
- Animações de entrada ao scroll

---

## 📱 Responsividade

O site é totalmente responsivo e se adapta a diferentes tamanhos de tela:

- **Desktop**: Layout completo com sidebar e grid
- **Tablet**: Grid adaptado com 2 colunas
- **Mobile**: Layout em coluna única, menu simplificado

Media queries implementadas:
- `@media (max-width: 768px)`: Ajustes para tablet/mobile
- Grid system do Bootstrap para layouts flexíveis

---

## ♿ Acessibilidade

### Conformidade WCAG 2.1
O site foi desenvolvido seguindo as diretrizes de acessibilidade:

✅ **Nível A**:
- Textos alternativos para imagens
- Navegação por teclado
- Contraste adequado
- Semântica HTML correta

✅ **Nível AA**:
- Contraste mínimo de 4.5:1
- Textos redimensionáveis
- Múltiplas formas de navegação
- Labels descritivos

### Recursos de Acessibilidade Implementados
1. Atributos ARIA em todos os componentes interativos
2. Textos alternativos descritivos em todas as imagens
3. Navegação por teclado funcional
4. Hierarquia semântica de headings
5. Formulários com labels e descrições
6. Contraste de cores adequado
7. Indicadores visuais de foco
8. Conteúdo dinâmico anunciado (aria-live)

---

## 🔧 Funcionalidades JavaScript

### 1. Relógio em Tempo Real
```javascript
// Atualiza a cada segundo
// Formato: Dia da semana, DD de Mês de AAAA - HH:MM:SS
```

### 2. Validação de Formulários
- CPF: Valida formato e quantidade de dígitos
- E-mail: Verifica padrão válido
- Telefone: Aceita formatos com DDD
- Data: Impede seleção de datas passadas
- Campos obrigatórios: Alerta para preenchimento

### 3. Máscaras de Entrada
- CPF: `000.000.000-00`
- Telefone: `(00) 00000-0000` ou `(00) 0000-0000`

### 4. Cálculo de Valores
- Atualização automática do valor total
- Considera serviço escolhido + tele-busca (se aplicável)

### 5. Animações
- Scroll suave para âncoras
- Fade in de elementos ao entrar na viewport
- Transições em hover

---

## 📊 Melhorias da Fase 1 para Fase 2

### Ajustes Realizados

1. **Correção de Encoding**:
   - Problema: Caracteres especiais apareciam incorretamente na Fase 1
   - Solução: Garantido UTF-8 em todos os arquivos HTML

2. **Estrutura Aprimorada**:
   - Problema: Página inicial muito simples
   - Solução: Adicionado carrossel de imagens e seções organizadas

3. **Navegação Melhorada**:
   - Problema: Links sem destaque da página atual
   - Solução: Implementado `aria-current="page"` e estilo visual

4. **Formulário Expandido**:
   - Problema: Formulário básico sem validação
   - Solução: Criado formulário completo com validação JavaScript

5. **Acessibilidade**:
   - Problema: Falta de atributos para leitores de tela
   - Solução: Implementados ARIA labels, roles e textos alternativos

6. **Design Profissional**:
   - Problema: Página sem estilo (HTML puro)
   - Solução: CSS customizado + Bootstrap para design moderno

7. **Interatividade**:
   - Problema: Site estático
   - Solução: JavaScript para dinamismo e validações

---

## 🌐 Publicação

### GitHub Repository
- **URL**: [Inserir URL do repositório]
- Todos os arquivos de código-fonte estão versionados
- Commits organizados por funcionalidade

### GitHub Pages
- **URL**: [Inserir URL do GitHub Pages]
- Site publicado e acessível online
- Atualização automática a cada push

### Como Acessar
1. Acesse o link do GitHub Pages
2. Navegue pelas diferentes páginas usando o menu
3. Teste o formulário de agendamento
4. Experimente a responsividade redimensionando a janela

---

## 📝 Como Usar

### Para Visualizar Localmente

1. Clone o repositório:
```bash
git clone [URL-do-repositório]
```

2. Navegue até a pasta:
```bash
cd petshop-fase2
```

3. Abra o arquivo `index.html` em seu navegador
   - Ou use um servidor local como Live Server (VS Code)

### Para Testar Funcionalidades

1. **Relógio**: Observe o relógio atualizando em tempo real no topo de cada página

2. **Carrossel**: Na página inicial, veja os slides mudando automaticamente

3. **Formulário de Agendamento**:
   - Preencha todos os campos obrigatórios
   - Observe as máscaras de CPF e telefone
   - Veja o cálculo automático do valor total
   - Tente enviar com campos vazios para ver a validação

4. **Responsividade**:
   - Redimensione a janela do navegador
   - Use as ferramentas de desenvolvedor (F12) para simular dispositivos móveis

5. **Acessibilidade**:
   - Navegue usando apenas o teclado (Tab, Enter)
   - Use um leitor de tela para testar os atributos ARIA

---

## 🎓 Aprendizados

### Conceitos Aplicados

1. **HTML Semântico**: Uso correto de tags semânticas
2. **CSS Responsivo**: Media queries e design adaptável
3. **JavaScript Moderno**: ES6+, event listeners, validações
4. **Bootstrap**: Framework CSS para desenvolvimento rápido
5. **Acessibilidade Web**: WCAG, ARIA, navegação por teclado
6. **Controle de Versão**: Git e GitHub
7. **Deploy**: Publicação com GitHub Pages

---

## 📞 Contato

**Ting Wei Chang**  
📧 E-mail: ting.chang@edu.pucrs.br  
📍 Localização: Porto Alegre, RS, Brasil  
🏫 Instituição: PUCRS