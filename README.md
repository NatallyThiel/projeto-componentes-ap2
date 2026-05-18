# 🎉 Entrevero React

Projeto desenvolvido para a disciplina de **Desenvolvimento de Aplicações Orientada a Componentes** utilizando:

* React
* JavaScript
* Vite
* CSS
* Hooks
* Props
* Componentização
* Fetch API

---

# 📚 Objetivo do Projeto

O sistema simula um cadastro de participantes para um evento.

A aplicação permite:

* Buscar dados de localização através da API ViaCEP;
* Exibir e esconder informações utilizando renderização condicional;
* Cadastrar pessoas através de formulário;
* Validar campos obrigatórios;
* Gerar cards dinamicamente;
* Ordenar os participantes em ordem alfabética.

---

# 🧩 Conceitos Utilizados

## ✅ Componentização

A aplicação foi dividida em componentes reutilizáveis:

* Header
* Welcome
* Location
* Form
* PersonCard

---

## ✅ Props

As informações são passadas entre componentes utilizando props.

Exemplo:

```jsx
<Welcome name="Nátally" />
```

---

## ✅ Hooks

Foram utilizados os hooks:

* useState
* useEffect

---

## ✅ Renderização Condicional

A exibição das informações da localização ocorre através de condicionais.

Exemplo:

```jsx
{showLocation && <div>...</div>}
```

---

## ✅ Fetch API

Foi utilizado fetch para consumir a API ViaCEP.

Exemplo:

```jsx
fetch("https://viacep.com.br/ws/95560072/json/")
```

---

## ✅ Objetos Literais

Os participantes cadastrados são armazenados como objetos literais.

Exemplo:

```jsx
const newPerson = {
  id: Date.now(),
  name: name,
  phone: phone,
  image: image,
  egresso: egresso,
  pago: pago
};
```

---

# 🚀 Funcionalidades

## 📍 Localização

* Busca automática do CEP utilizando ViaCEP;
* Mostrar e esconder informações da localização;
* Uso de state e condicionais.

---

## 👤 Cadastro de Pessoas

* Cadastro através de formulário;
* Validação dos campos obrigatórios;
* Upload de imagem por URL;
* Status dinâmico;
* Ordenação alfabética automática.

---

## 🪪 Cards Dinâmicos

Os cards são renderizados dinamicamente utilizando:

```jsx
map()
```

Cada novo cadastro adiciona automaticamente um novo card na tela.

---

# 📂 Estrutura do Projeto

```bash
src/
│
├── components/
│   ├── Header/
│   ├── Welcome/
│   ├── Location/
│   ├── Form/
│   └── PersonCard/
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

# ▶️ Como Executar o Projeto

## Instalar dependências

```bash
npm install
```

---

## Rodar projeto

```bash
npm run dev
```

---

# 🛠️ Tecnologias Utilizadas

* React
* JavaScript
* Vite
* CSS3
* HTML5
* ViaCEP API

---

# 👩‍💻 Desenvolvido por

Nátally e Heloisa

Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento de Aplicações Orientada a Componentes.
