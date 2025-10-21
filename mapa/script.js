let map;
let marcadorAtual;
let posicaoAtual;

function inicializarMapa() {
  map = L.map('map').setView([-15.7797, -47.9297], 13); 

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  
  if (navigator.geolocation) {
    navigator.geolocation.watchPosition((pos) => {
      posicaoAtual = [pos.coords.latitude, pos.coords.longitude];

      if (!marcadorAtual) {
        marcadorAtual = L.marker(posicaoAtual).addTo(map)
          .bindPopup("Você está aqui").openPopup();
        map.setView(posicaoAtual, 16);
      } else {
        marcadorAtual.setLatLng(posicaoAtual);
      }
    }, (erro) => {
      alert("Erro ao obter localização: " + erro.message);
    });
  } else {
    alert("Geolocalização não suportada pelo navegador.");
  }

  
  carregarMarcasSalvas();
}


function adicionarMarca() {
  if (!posicaoAtual) {
    alert("Aguardando localização atual...");
    return;
  }

  const descricao = prompt("Digite uma descrição para este local:");
  if (descricao === null || descricao.trim() === "") {
    return;
  }

  const marker = L.marker(posicaoAtual).addTo(map)
    .bindPopup(descricao);

  salvarMarca({
    lat: posicaoAtual[0],
    lng: posicaoAtual[1],
    descricao: descricao
  });
}


function salvarMarca(marca) {
  const marcas = JSON.parse(localStorage.getItem('marcas')) || [];
  marcas.push(marca);
  localStorage.setItem('marcas', JSON.stringify(marcas));
}


function carregarMarcasSalvas() {
  const marcas = JSON.parse(localStorage.getItem('marcas')) || [];
  marcas.forEach(marca => {
    L.marker([marca.lat, marca.lng]).addTo(map)
      .bindPopup(marca.descricao);
  });
}


inicializarMapa();