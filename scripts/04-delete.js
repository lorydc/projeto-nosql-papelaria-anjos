db = db.getSiblingDB("papelaria_anjos");

print("--- 1. Inserir produtos de teste ---");
db.produtos.insertMany([
  { _id: 98, nome: "Produto Teste A", precoUnitario: 1.00, quantidadeEstoque: 1, categoriaId: 1, tags: ["teste"] },
  { _id: 99, nome: "Produto Teste B", precoUnitario: 1.00, quantidadeEstoque: 1, categoriaId: 1, tags: ["teste"] }
]);
print("Total de produtos: " + db.produtos.countDocuments());

print("--- 2. Excluir um documento (deleteOne) ---");
db.produtos.deleteOne({ _id: 98 });
print("Total de produtos: " + db.produtos.countDocuments());

print("--- 3. Excluir varios documentos (deleteMany) ---");
db.produtos.deleteMany({ tags: "teste" });
print("Total de produtos: " + db.produtos.countDocuments());

printjson(db.produtos.find().toArray());
