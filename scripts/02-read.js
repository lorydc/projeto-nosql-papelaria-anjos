db = db.getSiblingDB("papelaria_anjos");

print("--- 1. Todos os produtos ---");
printjson(db.produtos.find().toArray());

print("--- 2. Produtos com estoque abaixo de 45 ---");
printjson(db.produtos.find({ quantidadeEstoque: { $lt: 45 } }).toArray());

print("--- 3. Produtos com a tag 'escola' (busca dentro de array) ---");
printjson(db.produtos.find({ tags: "escola" }).toArray());

print("--- 4. Vendas pagas com PIX ---");
printjson(db.vendas.find({ formaPagamento: "PIX" }).toArray());

print("--- 5. Vendas a partir de R$ 50, da maior para a menor ---");
printjson(db.vendas.find({ valorTotal: { $gte: 50 } }).sort({ valorTotal: -1 }).toArray());

print("--- 6. Apenas o nome das vendedoras (projecao) ---");
printjson(db.funcionarios.find({ cargo: "Vendedora" }, { nome: 1, _id: 0 }).toArray());

print("--- 7. Uma venda com o nome do vendedor (equivalente ao JOIN) ---");
printjson(db.vendas.aggregate([
  { $lookup: { from: "funcionarios", localField: "funcionarioId", foreignField: "_id", as: "vendedor" } },
  { $project: { valorTotal: 1, formaPagamento: 1, "vendedor.nome": 1 } }
]).toArray());