const modeloCard = document.querySelector("#modelo_card");
const campoBusca = document.querySelector("#campo_busca");
const filtroCategoria = document.querySelector("#filtro_categoria");
const listaProdutos = document.querySelector("#lista-produtos");
const textoResultados = document.querySelector("#texto_resultados");
const avisoVazio = document.querySelector("#aviso_vazio");
const contadorProdutos = document.querySelector("#contador_produtos");
const contadorTotal = document.querySelector("#contador_total");
const contadorExibidos = document.querySelector("#contador_exibidos");
const alertaGeral = document.querySelector("#alerta_geral");

const modalExclusao = new bootstrap.Modal(document.querySelector("#modal_exclusao"));
const nomeProdutoExclusao = document.querySelector("#nome_produto_exclusao");
const botaoConfirmarExclusao = document.querySelector("#botao_confirmar_exclusao");

let produtoParaExcluir = null;

let produtos = [];
let proximoId = 1;

const classesCategoria = {
  "Peças": "cat-pecas",
  "Acessórios": "cat-acessorios",
  "Segurança": "cat-seguranca"
};

function criarCard(produto){
  const card = modeloCard.content.cloneNode(true);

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

function excluirProduto(produto) {
  produtoParaExcluir = produto;
  nomeProdutoExclusao.textContent = produto.nome;
  modalExclusao.show();
}


function mostrarProduto(){
  const campo_busca = campoBusca.value.trim().toLowerCase();
  const filtro_categoria = filtroCategoria.value;

  const filtrados = produtos.filter(function(p){
    const nomeIgual = p.nome.toLowerCase().includes(campo_busca);
    const categoriaIgual = filtro_categoria === "" || p.categoria === filtro_categoria;
    return nomeIgual && categoriaIgual;
  });

  listaProdutos.textContent = "";

  for (const produto of filtrados) {
    listaProdutos.append(criarCard(produto));
  }

  textoResultados.textContent = filtrados.length + "resultados";

  if (filtrados.length === 0) {
    avisoVazio.classList.remove("d-none");

    if (produtos.length === 0) {
      avisoVazio.textContent = "Nenhum produto cadastrado.";
    } else {
      avisoVazio.textContent = "Nenhum produto encontrado.";
    }
  } else {
    avisoVazio.classList.add("d-none");
  }

  contadorProdutos.textContent = "Peças cadastradas: " + produtos.length;
  contadorExibidos.textContent = filtrados.length;
  contadorTotal.textContent = produtos.length;
}

botaoConfirmarExclusao.addEventListener("click", function () {
  if (produtoParaExcluir === null) {
    return;
  }

  produtos = produtos.filter(function (p) { 
    return p.id !== produtoParaExcluir.id; 
  });
  
  produtoParaExcluir = null;

  modalExclusao.hide();
  mostrarProduto();
});

function editarProduto(produto){
  
}

campoBusca.addEventListener("input", mostrarProduto);
filtroCategoria.addEventListener("change", mostrarProduto);

mostrarProduto();