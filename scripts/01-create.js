// ===== CREATE: Papelaria Anjos =====
// Dentro de um arquivo, não se usa "use". Seleciona-se o banco assim:
db = db.getSiblingDB("papelaria_anjos");

// Recria o banco do zero a cada execução
db.dropDatabase();

// ----- Collections -----
db.createCollection("funcionarios");
db.createCollection("categorias");
db.createCollection("produtos");
db.createCollection("vendas");

// ----- Documentos -----
db.funcionarios.insertMany([
  { _id: 1, nome: "Ana Paula", cargo: "Vendedora", comissao: 0.00, ativo: true },
  { _id: 2, nome: "Carlos Silva", cargo: "Gerente", comissao: 0.00, ativo: true },
  { _id: 3, nome: "Mariana Souza", cargo: "Vendedora", comissao: 0.00, ativo: true },
  { _id: 4, nome: "Joao Pedro", cargo: "Caixa", comissao: 0.00, ativo: true }
]);

db.categorias.insertMany([
  { _id: 1, nome: "Material Escolar", descricao: "Produtos utilizados por estudantes" },
  { _id: 2, nome: "Escritorio", descricao: "Materiais para uso em escritorios" },
  { _id: 3, nome: "Informatica", descricao: "Acessorios e equipamentos de informatica" },
  { _id: 4, nome: "Artesanato", descricao: "Materiais para trabalhos artisticos" }
]);

db.produtos.insertMany([
  { _id: 1, nome: "Caderno", precoUnitario: 25.00, quantidadeEstoque: 50, categoriaId: 1, tags: ["escola", "papel"] },
  { _id: 2, nome: "Caneta Azul", precoUnitario: 2.50, quantidadeEstoque: 200, categoriaId: 1, tags: ["escola", "escrita"] },
  { _id: 3, nome: "Mouse USB", precoUnitario: 40.00, quantidadeEstoque: 30, categoriaId: 3, tags: ["informatica", "acessorio"] },
  { _id: 4, nome: "Tinta Guache", precoUnitario: 15.00, quantidadeEstoque: 40, categoriaId: 4, tags: ["arte", "pintura"] }
]);

db.vendas.insertMany([
  { _id: 1, dataVenda: new Date("2026-11-10"), valorTotal: 50.00, formaPagamento: "PIX",
    funcionarioId: 1, valorComissao: 2.50,
    itens: [ { produtoId: 1, quantidade: 2, precoUnitario: 25.00 } ] },
  { _id: 2, dataVenda: new Date("2026-11-11"), valorTotal: 40.00, formaPagamento: "Dinheiro",
    funcionarioId: 2, valorComissao: 2.00,
    itens: [ { produtoId: 2, quantidade: 16, precoUnitario: 2.50 } ] },
  { _id: 3, dataVenda: new Date("2026-11-12"), valorTotal: 45.00, formaPagamento: "Cartao de Credito",
    funcionarioId: 3, valorComissao: 2.25,
    itens: [ { produtoId: 4, quantidade: 3, precoUnitario: 15.00 } ] },
  { _id: 4, dataVenda: new Date("2026-11-13"), valorTotal: 80.00, formaPagamento: "Cartao de Debito",
    funcionarioId: 4, valorComissao: 4.00,
    itens: [ { produtoId: 3, quantidade: 2, precoUnitario: 40.00 } ] }
]);

// ----- Conferência -----
print("Collections: " + db.getCollectionNames());
print("funcionarios: " + db.funcionarios.countDocuments());
print("categorias: " + db.categorias.countDocuments());
print("produtos: " + db.produtos.countDocuments());
print("vendas: " + db.vendas.countDocuments());