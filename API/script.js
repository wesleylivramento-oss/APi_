const btnBuscar = document.getElementById("btnBuscar");
const inputCidade = document.getElementById("cidade");
const divResultado = document.getElementById("divResultado");

const nomeCidade = document.querySelector(".tempCidade");
const temperatura = document.querySelector(".Temperatura");
const tempo = document.querySelector(".Tempo");
const umidade = document.querySelector(".umidade");
const iconeClima = document.getElementById("iconeClima");

const API_KEY = "52a0190f6c50c573034bbc747867ab7d";


btnBuscar.addEventListener("click", () => {
  const cidade = inputCidade.value.trim();
  if (cidade === "") {
    alert("Digite o nome de uma cidade!");
    return;
  }
  buscarClimaPorCidade(cidade);
});

async function buscarClimaPorCidade(cidade) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      cidade
    )}&appid=${API_KEY}&lang=pt_br&units=metric`;

    const resposta = await fetch(url);

    if (resposta.status === 401) throw new Error("Chave da API inválida ou ausente!");
    if (resposta.status === 404) throw new Error("Cidade não encontrada!");
    if (!resposta.ok) throw new Error("Erro ao conectar à API!");

    const dados = await resposta.json();
    mostrarClima(dados);
  } catch (erro) {
    alert(erro.message);
    divResultado.classList.add("ocultar");
  }
}

window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=pt_br&units=metric`;
          const resposta = await fetch(url);
          const dados = await resposta.json();

          if (resposta.ok) {
            mostrarClima(dados);
          }
        } catch (e) {
          console.log("Erro ao buscar localização automática:", e);
        }
      },
      (erro) => {
        console.log("Localização não permitida:", erro);
      }
    );
  }
});


function mostrarClima(dados) {
  nomeCidade.textContent = `📍 ${dados.name}, ${dados.sys.country}`;
  temperatura.textContent = `🌡️ ${Math.round(dados.main.temp)}°C`;
  tempo.textContent = `☁️ ${dados.weather[0].description}`;
  umidade.textContent = `💧 Umidade: ${dados.main.humidity}%`;

  const icone = dados.weather[0].icon;
  iconeClima.src = `https://openweathermap.org/img/wn/${icone}@2x.png`;

  divResultado.classList.remove("ocultar");
}
