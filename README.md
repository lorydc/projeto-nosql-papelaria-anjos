# 🗂️ Papelaria Anjos: Sistema de Gerenciamento com MongoDB

> Projeto da **Unidade II**: Desenvolvimento de um CRUD com Banco de Dados NoSQL

![MongoDB](https://img.shields.io/badge/MongoDB-NoSQL-47A248?logo=mongodb&logoColor=white)
![mongosh](https://img.shields.io/badge/mongosh-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-concluído-brightgreen)

---

## 📚 Informações acadêmicas

| | |
|---|---|
| **Disciplina** | Banco de Dados II |
| **Professora** | Maria Regina Lucena |
| **Projeto** | Unidade II: CRUD com NoSQL |
| **Tecnologia** | MongoDB |

## 👥 Equipe

| Integrante |
|---|
| Amélia |
| Lorena |
| Luka |
| Stephany |
| Vinícios |

---

## 📖 Sobre o projeto

### Tema
Sistema de gerenciamento de uma **papelaria**, com controle de produtos, categorias, funcionários e vendas.

### Problema
Uma papelaria precisa saber quanto tem em estoque, o que foi vendido, por qual funcionário e com qual forma de pagamento, além de calcular a comissão de cada vendedor.

### Objetivo do banco de dados
Armazenar e gerenciar essas informações em um banco **NoSQL orientado a documentos (MongoDB)**, permitindo **cadastrar, consultar, atualizar e excluir** dados (CRUD).

### Origem
Este projeto é a **migração do banco relacional da Unidade I** (`papelaria_anjos`, em MySQL, com 5 tabelas, views, procedures e triggers) para o modelo de documentos do MongoDB.

---

## 🧱 Modelagem

### De tabelas para collections

| Unidade I (SQL) | Unidade II (MongoDB) | Observação |
|---|---|---|
| Funcionario | `funcionarios` | Collection própria |
| Categoria | `categorias` | Collection própria |
| Produto | `produtos` | Referencia a categoria por `categoriaId` |
| Venda + Item_venda | `vendas` | Itens **embutidos** como array |

### Relacionamentos

```
categorias (1) ──< (N) produtos
funcionarios (1) ──< (N) vendas
vendas.itens[] ──> produtos   (por produtoId)
```

### Exemplos de documentos

**funcionarios**
```json
{ "_id": 1, "nome": "Ana Paula", "cargo": "Vendedora", "comissao": 0.00, "ativo": true }
```

**categorias**
```json
{ "_id": 1, "nome": "Material Escolar", "descricao": "Produtos utilizados por estudantes" }
```

**produtos** (contém o array `tags`)
```json
{
  "_id": 1,
  "nome": "Caderno",
  "precoUnitario": 25.00,
  "quantidadeEstoque": 50,
  "categoriaId": 1,
  "tags": ["escola", "papel"]
}
```

**vendas** (contém o array `itens`)
```json
{
  "_id": 1,
  "dataVenda": ISODate("2026-11-10"),
  "valorTotal": 50.00,
  "formaPagamento": "PIX",
  "funcionarioId": 1,
  "valorComissao": 2.50,
  "itens": [
    { "produtoId": 1, "quantidade": 2, "precoUnitario": 25.00 }
  ]
}
```

### Tipos de dados utilizados
String, número (inteiro e decimal), booleano (`ativo`), data (`dataVenda`), **array** (`tags`, `itens`) e objeto (cada elemento de `itens`).

---

## 💡 Por que essas escolhas?

- **Itens embutidos em `vendas`:** um item de venda não existe sem a venda e sempre é lido junto com ela. Embutir evita o JOIN e deixa a consulta mais simples e rápida.
- **Produtos, funcionários e categorias separados:** são dados reutilizados por várias vendas e que mudam por conta própria (preço, estoque, cargo). Por isso ficam em collections próprias, ligadas por referência.
- **`_id` numérico herdado da Unidade I:** facilita comparar o modelo novo com o relacional.
- **Views, procedures e triggers:** o MongoDB não trabalha com eles da mesma forma. Regras como baixar estoque e recalcular comissão passam a ser feitas nas próprias operações de atualização (`$inc`, `$set`) ou pela aplicação.

---

## 🔄 Operações CRUD

| Operação | Equivalente HTTP | Comandos MongoDB | Script |
|---|---|---|---|
| **Create** | POST | `insertOne`, `insertMany` | `01-create.js` |
| **Read** | GET | `find`, `findOne`, `aggregate` (`$lookup`) | `02-read.js` |
| **Update** | PUT / PATCH | `updateOne`, `updateMany`, `$set`, `$inc`, `$push` | `03-update.js` |
| **Delete** | DELETE | `deleteOne`, `deleteMany` | `04-delete.js` |

---

## 📁 Estrutura do repositório

```
projeto-nosql-papelaria-anjos/
├── README.md
├── docs/
│   ├── descricao-do-projeto.md
│   └── modelagem.md
├── scripts/
│   ├── 01-create.js     # cria banco, collections e insere documentos
│   ├── 02-read.js       # consultas
│   ├── 03-update.js     # atualizações
│   └── 04-delete.js     # exclusões
├── slides/              # apresentação
└── prints/              # evidências da execução no MongoDB
```

---

## ▶️ Como executar

### Pré-requisitos
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (com o serviço em execução)
- [mongosh](https://www.mongodb.com/try/download/shell)
- [MongoDB Compass](https://www.mongodb.com/products/tools/compass) (opcional, para visualizar o banco)

### Passo a passo

1. **Clonar o repositório**
   ```bash
   git clone https://github.com/lorydc/projeto-nosql-papelaria-anjos.git
   cd projeto-nosql-papelaria-anjos
   ```

2. **Criar o banco e inserir os dados** *(apaga e recria o banco a cada execução)*
   ```bash
   mongosh --file scripts/01-create.js
   ```

3. **Executar as consultas (Read)**
   ```bash
   mongosh --file scripts/02-read.js
   ```

4. **Executar as atualizações (Update)**
   ```bash
   mongosh --file scripts/03-update.js
   ```

5. **Executar as exclusões (Delete)**
   ```bash
   mongosh --file scripts/04-delete.js
   ```

> ⚠️ Os scripts `03` e `04` **alteram os dados**. Para voltar ao estado original, rode novamente o `01-create.js`.

> 💡 Se o `mongosh` não for reconhecido no terminal, execute pelo caminho completo do programa, por exemplo:
> `& "C:\mongosh\bin\mongosh.exe" --file scripts/01-create.js`

### Visualizar no Compass
Conecte em `mongodb://localhost:27017` e abra o banco **`papelaria_anjos`**.

---

## 🎬 Roteiro da apresentação

1. **Estrutura do banco:** `show dbs` e `show collections`
2. **Collections e documentos cadastrados:** `find()` em cada collection
3. **Inserção de novos documentos:** `insertOne` ao vivo
4. **Consulta de informações:** filtros, busca em array e `$lookup`
5. **Atualização de documentos existentes:** `updateOne` / `updateMany`
6. **Exclusão de documentos:** `deleteOne` / `deleteMany`

---

## ✅ Checklist dos requisitos

- [x] Banco de dados criado (`papelaria_anjos`)
- [x] Todas as collections criadas (4)
- [x] Documentos com diferentes tipos de dados
- [x] Arrays em pelo menos uma collection (`tags` e `itens`)
- [x] Mínimo de 2 documentos por collection (4 em cada)
- [x] Create, Read, Update e Delete implementados e executados no MongoDB
- [x] Justificativa das escolhas de modelagem
- [x] Scripts com todos os comandos
- [x] Documentação (descrição e modelagem)
- [x] Apresentação prática

---

## 🧾 Conclusão

O projeto demonstra a migração de um modelo relacional para um modelo de **documentos**, aproveitando a flexibilidade do MongoDB: sem tabelas rígidas, com **arrays** e **documentos aninhados**, e com operações de CRUD executadas diretamente no banco.

---

<p align="center">
  <b>Banco de Dados II</b> · Profª Maria Regina Lucena<br>
  Amélia · Lorena · Vinícios
</p>