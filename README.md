# Clínica Fullstack - Teste Prático (Desenvolvedor Júnior)

## 💻 Sobre o Projeto
Aplicação fullstack desenvolvida como resposta ao teste prático para a vaga de Desenvolvedor Júnior. O sistema permite a gestão (cadastro, listagem, edição e exclusão) de médicos e pacientes. 

A arquitetura foi desenhada para integrar três blocos distintos: um frontend em React (SPA) e dois backends independentes (Node.js e PHP), comunicando com um banco de dados MySQL partilhado. Toda a infraestrutura está orquestrada através de Docker.

## 🚀 Tecnologias Utilizadas
- **Frontend:** React, TypeScript, Vite, React Router DOM, Axios, i18next.
- **Backend Pacientes:** Node.js, Express, MySQL2.
- **Backend Médicos:** PHP 8 (PDO puro).
- **Banco de Dados:** MySQL 8.0.
- **Infraestrutura:** Docker e Docker Compose.

## 🌟 Diferenciais Implementados (Desafios Extras)
- ✅ **CRUD Completo:** Adição das operações de Edição (PUT) e Exclusão (DELETE) tanto nas APIs quanto na interface.
- ✅ **Multi-linguagem (i18n):** Frontend preparado para internacionalização (Português/Inglês) utilizando a biblioteca `react-i18next`.
- ✅ **Dockerização Completa:** Criação de `Dockerfiles` individuais para cada serviço e orquestração global para simplificar a execução e a avaliação do projeto.
- ✅ **Código Limpo e Tipagem:** Utilização de TypeScript no Frontend para garantir a integridade dos dados e prevenir erros.



## Como Executar o Projeto
- Pré-requisitos
- Para rodar esta aplicação, você apenas precisa ter o Docker e o Docker Desktop / Docker Compose instalados e em execução na sua máquina. Não é necessário instalar Node, PHP ou MySQL localmente.

## Passo a Passo
- 1. Faça o clone deste repositório:
`git clone https://github.com/SEU-USUARIO/SEU-FORK.git`


- 2. Aceda à pasta do projeto:
`cd nome-da-pasta`


- 3. Construa e levante os contêineres utilizando o Docker Compose:
`docker-compose up --build`


- 4. Após a inicialização dos serviços, aceda à aplicação no seu navegador:


Frontend (Interface): `http://localhost:5173`


API de Pacientes (Node.js): `http://localhost:3000/api/v1/pacientes`


API de Médicos (PHP): `http://localhost:8000/api/v1/medicos`



# Clínica Fullstack - Teste Prático (Desenvolvedor Júnior)

## 💻 Sobre o Projeto
Aplicação fullstack desenvolvida como resposta ao teste prático para a vaga de Desenvolvedor Júnior. O sistema permite a gestão (cadastro, listagem, edição e exclusão) de médicos e pacientes. 

A arquitetura foi desenhada para integrar três blocos distintos: um frontend em React (SPA) e dois backends independentes (Node.js e PHP), comunicando com um banco de dados MySQL partilhado. Toda a infraestrutura está orquestrada através de Docker.

## 🚀 Tecnologias Utilizadas
- **Frontend:** React, TypeScript, Vite, React Router DOM, Axios, i18next.
- **Backend Pacientes:** Node.js, Express, MySQL2.
- **Backend Médicos:** PHP 8 (PDO puro).
- **Banco de Dados:** MySQL 8.0.
- **Infraestrutura:** Docker e Docker Compose.

## 🌟 Diferenciais Implementados (Desafios Extras)
- ✅ **CRUD Completo:** Adição das operações de Edição (PUT) e Exclusão (DELETE) tanto nas APIs quanto na interface.
- ✅ **Multi-linguagem (i18n):** Frontend preparado para internacionalização (Português/Inglês) utilizando a biblioteca `react-i18next`.
- ✅ **Dockerização Completa:** Criação de `Dockerfiles` individuais para cada serviço e orquestração global para simplificar a execução e a avaliação do projeto.
- ✅ **Código Limpo e Tipagem:** Utilização de TypeScript no Frontend para garantir a integridade dos dados e prevenir erros.

