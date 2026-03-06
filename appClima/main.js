import { ObtenerCoordenadas, ObtenerClimaActual } from "./service.js";
import { MostrarTiempo, MostrarError } from "./ui.js";

const form = document.getElementById("Form");
const input = document.getElementById("Infor");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const ciudad = input.value.trim();

  if (!ciudad) {
    MostrarError("Por favor ingresa una ciudad.");
    return;
  }

   document.body.classList.add("buscar");

  try {

    const datosCiudad = await ObtenerCoordenadas(ciudad);

    if (!datosCiudad) {
      MostrarError("Ciudad no encontrada.");
      return;
    }

    const datosClima = await ObtenerClimaActual(
      datosCiudad.latitude,
      datosCiudad.longitude,
    );

    MostrarTiempo(datosCiudad, datosClima);
  } catch (error) {
    MostrarError("Ocurrió un error al consultar la API.");
    console.error(error);
  }
});
