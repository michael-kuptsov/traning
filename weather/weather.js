// Получает данные и возвращает число температуры.

const cities = [
  { name: "Бат-Ям", latitude: 32.02, longitude: 34.75 },
  { name: "Проверка ошибки", latitude: 100, longitude: 34.75 },
  { name: "Бухарест", latitude: 44.43, longitude: 26.1 },
];

async function getTemperature(latitude, longitude) {
  if (
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180 ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude)
  ) {
    throw new Error("Некоректрые координаты");
  }
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Ошибка сервера. Статус: ${response.status}`);
  }

  const weather = await response.json();
  //   console.log(weather);
  const temperature = weather.current.temperature_2m;

  if (!Number.isFinite(temperature)) {
    throw new Error("Не удалось получить температуру.");
  }

  return temperature;
}

async function getTemperatureWithRetry(latitude, longitude) {
  const maxAttempts = 2;
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await getTemperature(latitude, longitude);
    } catch (error) {
      if (i === maxAttempts - 1) {
        throw error;
      }
      if (error.cause?.code === "UND_ERR_CONNECT_TIMEOUT") {
        console.log("Connection timeout, retrying...");
      } else {
        throw error;
      }
    }
  }
}

function getWeatherAdvice(temperature) {
  if (temperature < 18) {
    return "на улице холодно.";
  } else if (temperature >= 18 && temperature <= 28) {
    return "на улице тепло.";
  } else {
    return "на улице жарко.";
  }
}

// Использует результат и обрабатывает возможную ошибку.

async function main() {
  console.log("Запрашиваем погоду");
  let results = [];
  for (let i = 0; i < cities.length; i++) {
    let city = cities[i].name;

    try {
      let weather = await getTemperatureWithRetry(cities[i].latitude, cities[i].longitude);
    //   console.log(`В городе ${city} ${getWeatherAdvice(weather)} ${weather}°C`);
      results.push({ city: city, temperature: weather, advice: getWeatherAdvice(weather) });
    } catch (error) {
    //   console.log(cities[i].name + ": " + error.message);
      console.log("Причина:", error.cause);
      results.push({ city: cities[i].name, error: error.message });
    }
  }
  console.log(results);
  return results;
}

main();
