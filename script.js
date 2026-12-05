// 1. Contact Form (about.html)
const contactForm = document.querySelector("#contact-form");
const submitBtn = document.querySelector("#submit-btn");
const warningText = document.querySelector("#form-warning");

if (contactForm && submitBtn) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitBtn.classList.remove("complete", "warning");

    if (contactForm.checkValidity()) {
      submitBtn.classList.add("complete");
      submitBtn.textContent = "Sent!";
      if (warningText) warningText.textContent = "";
      contactForm.reset();
    } else {
      submitBtn.classList.add("warning");
      submitBtn.textContent = "⚠️ Complete Missing Fields";
      if (warningText) {
        warningText.textContent = "Warning: Please fill out all required fields.";
      }
    }
  });
}
const links = document.querySelectorAll("a");
links.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.currentTarget.style.color = "Red";
  });
});
const toggleBioBtn = document.querySelector("#toggle-bio-btn");
const extraBio = document.querySelector("#extra-bio");

if (toggleBioBtn && extraBio) {
  toggleBioBtn.addEventListener("click", () => {
    extraBio.classList.toggle("hidden");

    if (extraBio.classList.contains("hidden")) {
      toggleBioBtn.textContent = "Show More About Me";
    } else {
      toggleBioBtn.textContent = "Show Less";
    }
  });
}

// 4. Weather Lookup (index.html)
const form = document.getElementById("weather-form");
const zipInput = document.getElementById("zip");
const zipError = document.getElementById("zip-error");
const weatherContainer = document.getElementById("weather-result");

if (form && zipInput && zipError && weatherContainer) {
  zipInput.addEventListener("input", () => {
    if (zipError.textContent !== "") {
      zipError.textContent = "";
      zipInput.style.borderColor = "#ccc";
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const zipValue = zipInput.value.trim();
    const isValidZip = /^\d{5}$/.test(zipValue);

    if (!isValidZip) {
      zipError.textContent = "Please enter a valid 5-digit US ZIP code.";
      zipInput.style.borderColor = "#d93025";
      return;
    }

    weatherContainer.style.display = "block";
    weatherContainer.innerHTML = "Fetching today's forecast...";

    fetch(`https://api.zippopotam.us/us/${zipValue}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("ZIP code not found. Please check and try again.");
        }
        return response.json();
      })
      .then((geoData) => {
        const place = geoData.places[0];
        const lat = place.latitude;
        const lon = place.longitude;
        const locationName = `${place["place name"]}, ${place["state abbreviation"]}`;
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto`;

        return fetch(weatherUrl)
          .then((res) => {
            if (!res.ok) {
              throw new Error(`Weather API error (Status: ${res.status})`);
            }
            return res.json();
          })
          .then((weatherData) => {
            const currentTemp = Math.round(weatherData.current_weather.temperature);
            const windSpeed = Math.round(weatherData.current_weather.windspeed);
            const highTemp = Math.round(weatherData.daily.temperature_2m_max[0]);
            const lowTemp = Math.round(weatherData.daily.temperature_2m_min[0]);

            weatherContainer.innerHTML = `
              <h3 style="margin-top: 0;">Today in ${locationName}</h3>
              <p style="font-size: 1.5rem; margin: 0.5rem 0;"><strong>${currentTemp}°F</strong></p>
              <p style="margin: 0.25rem 0;"><strong>High / Low:</strong> ${highTemp}°F / ${lowTemp}°F</p>
              <p style="margin: 0.25rem 0;"><strong>Wind:</strong> ${windSpeed} mph</p>
            `;
          });
      })
      .catch((error) => {
        weatherContainer.innerHTML = `<p style="color: #d93025; margin: 0;">${error.message}</p>`;
      });
  });
}
