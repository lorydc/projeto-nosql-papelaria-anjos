db = db.getSiblingDB("papelaria_anjos");

print("--- 1. Reajustar o preco do Caderno (updateOne + $set) ---");
db.produtos.updateOne({ _id: 1 }, { $set: { precoUnitario: 27.00 } });
printjson(db.produtos.findOne({ _id: 1 }));

print("--- 2. Baixar estoque da Caneta Azul apos venda (updateOne + $inc) ---");
db.produtos.updateOne({ _id: 2 }, { $inc: { quantidadeEstoque: -16 } });
printjson(db.produtos.findOne({ _id: 2 }));

print("--- 3. Adicionar tag no array do Mouse USB ($push) ---");
db.produtos.updateOne({ _id: 3 }, { $push: { tags: "promocao" } });
printjson(db.produtos.findOne({ _id: 3 }));

print("--- 4. Atualizar varios documentos (updateMany) ---");
db.funcionarios.updateMany({ cargo: "Vendedora" }, { $set: { comissao: 2.50 } });
printjson(db.funcionarios.find({ cargo: "Vendedora" }).toArray());

print("--- 5. Adicionar um item ao array 'itens' de uma venda ---");
db.vendas.updateOne(
  { _id: 1 },
  { $push: { itens: { produtoId: 2, quantidade: 4, precoUnitario: 2.50 } }, $inc: { valorTotal: 10.00 } }
);
printjson(db.vendas.findOne({ _id: 1 }));