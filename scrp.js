// Variables para almacenar los valores
let values = {
  hours: 2,
  hourlyRate: 200,
  images: 10,
  albums: 1,
  albumPrice: 200,
};

// Referencias a elementos
const elements = {
  hoursSlider: document.getElementById("hoursSlider"),
  hoursValue: document.getElementById("hoursValue"),
  hourlyRateSlider: document.getElementById("hourlyRateSlider"),
  hourlyRateValue: document.getElementById("hourlyRateValue"),
  imagesSlider: document.getElementById("imagesSlider"),
  imagesValue: document.getElementById("imagesValue"),
  albumsSlider: document.getElementById("albumsSlider"),
  albumsValue: document.getElementById("albumsValue"),
  albumPriceSlider: document.getElementById("albumPriceSlider"),
  albumPriceValue: document.getElementById("albumPriceValue"),
  sessionTotal: document.getElementById("sessionTotal"),
  editingTotal: document.getElementById("editingTotal"),
  albumsTotal: document.getElementById("albumsTotal"),
  grandTotal: document.getElementById("grandTotal"),
  quoteDisplay: document.getElementById("quoteDisplay"),
  quoteContent: document.getElementById("quoteContent"),
};

// Función para actualizar valores y cálculos
function updateCalculations() {
  const sessionTotal = values.hours * values.hourlyRate;
  const editingTotal = values.images * 50;
  const albumsTotal = values.albums * values.albumPrice;
  const grandTotal = sessionTotal + editingTotal + albumsTotal;

  elements.sessionTotal.textContent = sessionTotal.toLocaleString();
  elements.editingTotal.textContent = editingTotal.toLocaleString();
  elements.albumsTotal.textContent = albumsTotal.toLocaleString();
  elements.grandTotal.textContent = grandTotal.toLocaleString();
}

// Event listeners para los sliders
elements.hoursSlider.addEventListener("input", function () {
  values.hours = parseFloat(this.value);
  elements.hoursValue.textContent = values.hours;
  updateCalculations();
});

elements.hourlyRateSlider.addEventListener("input", function () {
  values.hourlyRate = parseInt(this.value);
  elements.hourlyRateValue.textContent = values.hourlyRate;
  updateCalculations();
});

elements.imagesSlider.addEventListener("input", function () {
  values.images = parseInt(this.value);
  elements.imagesValue.textContent = values.images;
  updateCalculations();
});

elements.albumsSlider.addEventListener("input", function () {
  values.albums = parseInt(this.value);
  elements.albumsValue.textContent = values.albums;
  updateCalculations();
});

elements.albumPriceSlider.addEventListener("input", function () {
  values.albumPrice = parseInt(this.value);
  elements.albumPriceValue.textContent = values.albumPrice;
  updateCalculations();
});

// Función para generar cotización
function generateQuote() {
  const sessionTotal = values.hours * values.hourlyRate;
  const editingTotal = values.images * 50;
  const albumsTotal = values.albums * values.albumPrice;
  const grandTotal = sessionTotal + editingTotal + albumsTotal;

  const quote = `
                <div class="font-bold text-primary mb-2">COTIZACIÓN - Fotografía en estudio Clarity</div>
                <div class="border-b pb-2 mb-2">
                    <strong>Sesiones de Fotografía:</strong><br>
                    ${values.hours}h × USD ${
    values.hourlyRate
  } = USD ${sessionTotal.toLocaleString()}
                </div>
                <div class="border-b pb-2 mb-2">
                    <strong>Edición de Imágenes:</strong><br>
                    ${
                      values.images
                    } imágenes × USD 50 = USD ${editingTotal.toLocaleString()}
                </div>
                <div class="border-b pb-2 mb-2">
                    <strong>Álbumes:</strong><br>
                    ${values.albums} álbum(es) × USD ${
    values.albumPrice
  } = USD ${albumsTotal.toLocaleString()}
                </div>
                <div class="text-lg font-bold text-primary mt-3">
                    TOTAL: USD ${grandTotal.toLocaleString()}
                </div>
            `;

  elements.quoteContent.innerHTML = quote;
  elements.quoteDisplay.classList.remove("hidden");
}

// Función para copiar cotización
function copyQuote() {
  const sessionTotal = values.hours * values.hourlyRate;
  const editingTotal = values.images * 50;
  const albumsTotal = values.albums * values.albumPrice;
  const grandTotal = sessionTotal + editingTotal + albumsTotal;

  const quoteText = `COTIZACIÓN - Fotografía en estudio Clarity

Sesiones de Fotografía: ${values.hours}h × USD ${
    values.hourlyRate
  } = USD ${sessionTotal.toLocaleString()}
Edición de Imágenes: ${
    values.images
  } imágenes × USD 50 = USD ${editingTotal.toLocaleString()}
Álbumes: ${values.albums} álbum(es) × USD ${
    values.albumPrice
  } = USD ${albumsTotal.toLocaleString()}

TOTAL: USD ${grandTotal.toLocaleString()}`;

  navigator.clipboard.writeText(quoteText).then(() => {
    alert("¡Cotización copiada al portapapeles!");
  });
}

// Función para reiniciar calculadora
function resetCalculator() {
  values = {
    hours: 2,
    hourlyRate: 200,
    images: 10,
    albums: 1,
    albumPrice: 200,
  };

  elements.hoursSlider.value = 2;
  elements.hoursValue.textContent = 2;
  elements.hourlyRateSlider.value = 200;
  elements.hourlyRateValue.textContent = 200;
  elements.imagesSlider.value = 10;
  elements.imagesValue.textContent = 10;
  elements.albumsSlider.value = 1;
  elements.albumsValue.textContent = 1;
  elements.albumPriceSlider.value = 200;
  elements.albumPriceValue.textContent = 200;

  elements.quoteDisplay.classList.add("hidden");
  updateCalculations();
}

// Inicializar cálculos
updateCalculations();
