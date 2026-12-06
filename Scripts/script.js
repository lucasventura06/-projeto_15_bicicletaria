const modeloCard = document.querySelector("#modelo_card");
const campoBusca = document.querySelector("#campo_busca");
const filtroCategoria = document.querySelector("#filtro_categoria");
const listaProdutos = document.querySelector("#lista-produtos");
const textoResultados = document.querySelector("#texto_resultados");
const avisoVazio = document.querySelector("#aviso_vazio");
const contadorPecas = document.querySelector("#contador_pecas");
const contadorTotal = document.querySelector("#contador_total");
const contadorExibidos = document.querySelector("#contador_exibidos");
const alertaGeral = document.querySelector("#alerta_geral");

let produtos = [];
let proximoId = 1;

const classesCategoria = {
  "Peças": "cat-pecas",
  "Acessórios": "cat-acessorios",
  "Segurança": "cat-seguranca"
};

function criarCard(produto){
  const card = modelo.content.cloneNode(true);

  const selo = card.querySelector(".selo-categoria");
  selo.textContent = produto.categoria;
  selo.classList.add(classesCategoria[produto.categoria]);

  card.querySelector(".numero").textContent = "#" + produto.id;
  card.querySelector(".nome").textContent = produto.nome;
  card.querySelector(".garantia").textContent = "Garantia: " + produto.garantia;

  const precoFinal = calcularDesconto(produto.preco, produto.desconto);
  card.querySelector(".preco-final").textContent = formatarMoeda(precoFinal);

  card.querySelector(".selo-desconto").textContent = produto.desconto + "% off";

  const precoOriginal = card.querySelector(".preco-original");
  if (produto.desconto > 0) {
    precoOriginal.textContent = formatarMoeda(produto.preco);
  } else {
    precoOriginal.remove();
  }

  card.querySelector(".btn-editar").addEventListener("click", function () {
    editarProduto(produto);
  });

  card.querySelector(".btn-excluir").addEventListener("click", function () {
    excluirProduto(produto);
  });

  return card;

}