# 🛒 Loja Virtual – React + PrimeReact

Projeto de **Loja Virtual** desenvolvido com **React** consumindo a **Fake Store API**, com foco em boas práticas de front-end, organização de componentes, experiência do usuário (UX) e arquitetura moderna para aplicações web.

Este projeto faz parte do meu **portfólio de estudos em Desenvolvimento Full Stack**.

---

## 📸 Preview
![img do projeto](web-store.png)

---

## 🚀 Funcionalidades

✔️ Listagem de produtos consumidos de API externa  
✔️ Exibição dos produtos em **cards estilizados e responsivos**  
✔️ Filtro de produtos por categoria  
✔️ Modal para adicionar novos produtos  
✔️ Feedback visual com **Toast**  
✔️ Carrinho de compras com **estado global (Context API)**  
✔️ Contador de itens no carrinho  
✔️ Página exclusiva do carrinho  
✔️ Persistência dos dados no **localStorage**  
✔️ Layout responsivo utilizando **PrimeFlex**

---

## 🧠 Conceitos Aplicados

- Consumo de API REST com **Axios**
- Gerenciamento de estado global com **Context API**
- Persistência de dados no navegador
- Componentização e reutilização de código
- Navegação entre páginas com **React Router**
- UI moderna com **PrimeReact**
- Responsividade com **PrimeFlex**
- Boas práticas de UX/UI (cards uniformes, feedback visual, layout consistente)

---

## 🛠️ Tecnologias Utilizadas

- **React**
- **Vite**
- **PrimeReact**
- **PrimeFlex**
- **PrimeIcons**
- **Axios**
- **React Router DOM**
- **Fake Store API**

---

## 🌐 API Utilizada

- Fake Store API  
  https://fakestoreapi.com/

---

## 📂 Estrutura de Pastas

```txt
src/
 ├── components/
 │   ├── Header.jsx
 │   ├── ProductCard.jsx
 │   ├── ProductList.jsx
 │   └── ProductForm.jsx
 ├── context/
 │   └── CartContext.jsx
 ├── pages/
 │   └── CartPage.jsx
 ├── services/
 │   └── api.js
 ├── App.jsx
 └── main.jsx
````

## ▶️ Como Executar o Projeto
1️⃣ Clone o repositório: git clone https://github.com/seu-usuario/seu-repositorio.git

2️⃣ Acesse a pasta: cd web-store-app

3️⃣ Instale as dependências: npm install

4️⃣ Execute o projeto: npm run dev