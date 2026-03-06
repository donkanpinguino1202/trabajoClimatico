const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function ObtenerCoordenadas(ciudad) {
  try {
    const response = await fetch(`${GEOCODING_URL}?name=${ciudad}&count=1`);

    if (!response.ok) {
      throw new Error("Error");
    }

    const datos = await response.json();

    if (!datos.results || datos.results.length === 0) {
      return null;
    }

    const { latitude, longitude, name, country } = datos.results[0];

    return { latitude, longitude, name, country };
  } catch (error) {
    throw error;
  }
}

export async function ObtenerClimaActual(latitude, longitude) {
  try {
    const response = await fetch(
      `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
    );

    if (!response.ok) {
      throw new Error("Error al obtener el clima");
    }

    const datos = await response.json();
    return datos.current_weather;
  } catch (error) {
    throw error;
  }
}
