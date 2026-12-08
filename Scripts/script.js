const formulario = document.querySelector("#formulario_produto");
const campoNome = document.querySelector("#campo_nome");
const campoCategoria = document.querySelector("#campo_categoria");
const campoGarantia = document.querySelector("#campo_garantia");
const campoPreco = document.querySelector("#campo_preco");
const campoDesconto = document.querySelector("#campo_desconto");
const botaoAlternar = document.querySelector("#botao_alternar_formulario");
const areaFormulario = document.querySelector("#area_formulario");
const botaoCancelar = document.querySelector("#botao_cancelar_edicao");
const botaoPrincipal = document.querySelector("#botao_principal");
const tituloFormulario = document.querySelector("#titulo_formulario");
const subtituloFormulario = document.querySelector("#subtitulo_formulario");
const seloEdicao = document.querySelector("#selo_edicao");
const alerta = document.querySelector("#alerta_geral");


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


let produtoEmEdicao = null;
let produtos = [];
let proximoId = 1;

function limparFormulario(){
  formulario.reset();

  campoDesconto.value() = "0";

  campoNome.classList.remove("is-invalid");
  campoCategoria.classList.remove("is-invalid");
  campoGarantia.classList.remove("is-invalid");
  campoPreco.classList.remove("is-invalid");
  campoDesconto.classList.remove("is-invalid");

  produtoEmEdicao = null;

  tituloFormulario.textContent = "Novo produto";
  subtituloFormulario.textContent = "Preencha os dados para cadastrar.";
  botaoPrincipal.textContent = "Cadastrar produto";

  seloEdicao.classList.add("d-none");
  botaoCancelar.classList.add("d-none");
}

function validarFormulario() {
  let valido = true;

  const preco = converterNumero(campoPreco.value.trim());
  const desconto = converterNumero(campoDesconto.value.trim());

  if (campoNome.value.trim() === "") {
    campoNome.classList.add("is-invalid");
    valido = false;
  } else {
    campoNome.classList.remove("is-invalid");
  }

  if (campoGarantia.value.trim() === "") {
    campoGarantia.classList.add("is-invalid");
    valido = false;
  } else {
    campoGarantia.classList.remove("is-invalid");
  }

  if (campoPreco.value.trim() === "" || isNaN(preco) || preco <= 0) {
    campoPreco.classList.add("is-invalid");
    valido = false;
  } else {
    campoPreco.classList.remove("is-invalid");
  }

  if (campoDesconto.value.trim() === "" || isNaN(desconto) || desconto < 0 || desconto > 100) {
    campoDesconto.classList.add("is-invalid");
    valido = false;
  } else {
    campoDesconto.classList.remove("is-invalid");
  }

  return valido;
}

function editarProduto(produto) {
  produtoEmEdicao = produto;

  campoNome.value = produto.nome;
  campoCategoria.value = produto.categoria;
  campoGarantia.value = produto.garantia;
  campoPreco.value = produto.preco;
  campoDesconto.value = produto.desconto;

  tituloFormulario.textContent = "Editar produto";
  subtituloFormulario.textContent = "Altere os dados do produto.";
  botaoPrincipal.textContent = "Salvar alterações";

  seloEdicao.classList.remove("d-none");
  botaoCancelar.classList.remove("d-none");

  areaFormulario.classList.remove("d-none");

  botaoAlternar.textContent = "Ocultar formulário";

  window.location.href = "#secao_cadastro";
}

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!validarFormulario()) {
    return;
  }

  const produto = {
    id: produtoEmEdicao ? produtoEmEdicao.id : proximoId,
    nome: campoNome.value.trim(),
    categoria: campoCategoria.value,
    garantia: campoGarantia.value.trim(),
    preco: converterNumero(campoPreco.value),
    desconto: converterNumero(campoDesconto.value)
  };

  const precoFinal = calcularDesconto(produto.preco, produto.desconto);

  if (produtoEmEdicao) {
    const indice = produtos.findIndex(function(item) {
      return item.id === produtoEmEdicao.id;
    });

    produtos[indice] = produto;
    produtos.push(produto);
    proximoId++;
  }

  limparFormulario();


});

botaoCancelar.addEventListener("click", function() {
  limparFormulario();
});

botaoAlternar.addEventListener("click", function() {
  areaFormulario.classList.toggle("d-none");

  if (areaFormulario.classList.contains("d-none")) {
    botaoAlternar.textContent = "Mostrar formulário";
  } else {
    botaoAlternar.textContent = "Ocultar formulário";
  }
});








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