const resultContainer = document.getElementById("resultado");

export function MostrarTiempo(datosCiudad, datosClima) {
  resultContainer.innerHTML = `
    <div class="card">
      <h2>${datosCiudad.name}, ${datosCiudad.country}</h2>
      <p><strong>🌡 Temperatura:</strong> ${datosClima.temperature} °C</p>
      <p><strong>💨 Viento:</strong> ${datosClima.windspeed} km/h</p>
      <p><strong>🌥 Código clima:</strong> ${datosClima.weathercode}</p>
      <p><strong>🕒 Hora:</strong> ${datosClima.time}</p>
    </div>
  `;
}

export function MostrarError(message) {
  resultContainer.innerHTML = `
    <div class="error">
      <p>${message}</p>
    </div>
  `;
}
