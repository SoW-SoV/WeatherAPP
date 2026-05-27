const cityInput = document.getElementById('cityInput');
const getBtn = document.getElementById('getBtn');
const resultDiv = document.getElementById('result');

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        resultDiv.innerHTML = '<div class="error">❌ Введите город</div>';
        return;
    }

    resultDiv.innerHTML = '<div class="loading">⏳ Загрузка...</div>';

    try {
        // запрос к серверу
        const response = await fetch(`/weather?city=${encodeURIComponent(city)}&lang=ru`);

        const data = await response.json();

        if (response.status === 404 || data.cod === '404') {
            resultDiv.innerHTML = `
                <div class="error">
                    ❌ Город "${city}" не найден
                </div>
            `;
            return;
        }

        if (data.main) {
            resultDiv.innerHTML = `
                <div class="weather-card">
                    <div class="city-name">📍 ${data.name}</div>

                    <div class="temp">
                        ${Math.round(data.main.temp)}°C
                    </div>

                    <div style="text-align:center">
                        Ощущается как ${Math.round(data.main.feels_like)}°C
                    </div>

                    <div style="margin-top: 15px;">
                        <p>💧 Влажность: ${data.main.humidity}%</p>
                        <p>💨 Ветер: ${data.wind.speed} м/с</p>
                        <p>☁️ ${data.weather[0].description}</p>
                    </div>
                </div>
            `;
        }

    } catch (error) {
        resultDiv.innerHTML = `
            <div class="error">
                ❌ Ошибка: ${error.message}
            </div>
        `;
    }
}

getBtn.onclick = getWeather;

cityInput.onkeypress = (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
};