function haeSaa() {
  fetch("https://api.openweathermap.org/data/2.5/weather?id=658225&appid=665ecd56dfc08dbb50feb8b8f5034e28&lang=fi&units=metric")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      let lampotila = data.main.temp;
      let tuuli = data.wind.speed;
      let saa = data.weather[0].description;
      let kuva = data.weather[0].icon;
      let aika = new Date().toLocaleTimeString();

      document.getElementById("saaVastaus").innerHTML =
        "<h3>Sää Helsingissä</h3>" +
        "<p>Sää kello " + aika + "</p>" +
        "<p><strong>Sää:</strong> " + saa + "</p>" +
        "<p><strong>Lämpötila:</strong> " + lampotila + " °C</p>" +
        "<p><strong>Tuuli:</strong> " + tuuli + " m/s</p>" +
        "<p><img src='https://openweathermap.org/img/wn/" + kuva + "@4x.png' alt='Sääikoni'></p>";
    })
    .catch(function(error) {
      document.getElementById("saaVastaus").innerHTML =
        "<p>Säätietoja ei voitu hakea.</p>";
    });
}