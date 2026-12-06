function calcularDesconto(preco, desconto){
    let des = preco - (preco * (desconto/100));
    return des;
}