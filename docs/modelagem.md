# Modelagem – Banco `papelaria_anjos`

## De tabelas para collections
| Unidade I (SQL) | Unidade II (MongoDB) |
|---|---|
| Funcionario | `funcionarios` |
| Categoria | `categorias` |
| Produto | `produtos` |
| Venda + Item_venda | `vendas` (com array `itens`) |

## Collections e exemplos

**funcionarios**
```json
{ "_id": 1, "nome": "Ana Paula", "cargo": "Vendedora", "comissao": 0.00, "ativo": true }
```

**categorias**
```json
{ "_id": 1, "nome": "Material Escolar", "descricao": "Produtos utilizados por estudantes" }
```

**produtos** (referencia `categoriaId`; contém array `tags`)
```json
{ "_id": 1, "nome": "Caderno", "precoUnitario": 25.00, "quantidadeEstoque": 50,
  "categoriaId": 1, "tags": ["escola", "papel"] }
```

**vendas** (referencia `funcionarioId`; itens embutidos em array)
```json
{ "_id": 1, "dataVenda": ISODate("2026-11-10"), "valorTotal": 50.00,
  "formaPagamento": "PIX", "funcionarioId": 1, "valorComissao": 2.50,
  "itens": [ { "produtoId": 1, "quantidade": 2, "precoUnitario": 25.00 } ] }
```

## Tipos de dados usados
String, número (inteiro e decimal), booleano (`ativo`), data (`dataVenda`), array (`tags`, `itens`) e objeto (cada elemento de `itens`).

## Justificativa das escolhas
- **Itens embutidos em `vendas`:** um item de venda não existe sem a venda e sempre é lido junto com ela. Embutir evita o JOIN e deixa a consulta mais simples e rápida.
- **Produtos, funcionários e categorias em collections separadas:** são dados reutilizados por várias vendas e que mudam por conta própria (preço, estoque, cargo). Ficam separados e ligados por referência (`categoriaId`, `funcionarioId`, `produtoId`).
- **`_id` numérico herdado da Unidade I:** facilita a comparação com o modelo relacional.
- **Views, procedures e triggers:** o MongoDB não os usa da mesma forma. Regras como atualizar estoque (`$inc`) e recalcular comissão passam a ser executadas nas operações de atualização ou pela aplicação.

## Operações CRUD
| Operação | HTTP equivalente | Comando MongoDB |
|---|---|---|
| Create | POST | `insertOne`, `insertMany` |
| Read | GET | `find`, `findOne`, `aggregate` |
| Update | PUT / PATCH | `updateOne`, `updateMany` |
| Delete | DELETE | `deleteOne`, `deleteMany` |
