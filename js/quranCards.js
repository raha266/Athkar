// Quran Cards
const quranContainer = document.querySelector(".quran-container")

axios.get("https://api.alquran.cloud/v1/surah").then((response) => {
    response.data.data.forEach((surah) => {
        quranContainer.innerHTML += `
                    <!-- Card -->
            <div class="col-md-6 col-lg-4">
                <div class="card shadow-sm border-0">

                    <div class="card-body text-center">

                        <h4 class="fw-bold mb-3">
                        ${surah.name}
                        </h4>

                        <div class="d-flex justify-content-center gap-2 mb-4">

                            <span class="badge text-bg-warning px-3 py-2">
                                رقم السورة: ${surah.number}
                            </span>

                            <span class="badge bg-secondary px-3 py-2">
                                ${surah.numberOfAyahs} آيات
                            </span>

                        </div>

                        <a href="surah.html?id=${surah.number}" class="btn" style="background-color:#e9c449b6;">
                        اقرأ السورة   
                        </a>

                    </div>

                </div>
            </div>
        `;
    });
}).catch((error) =>
    console.log(error));






