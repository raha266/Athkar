// Quran
const params = new URLSearchParams(window.location.search);
const surahId = params.get("id");
const surahName = document.querySelector("#surahName");
const ayahsContainer = document.querySelector("#ayahsContainer");
const errorMessage = document.querySelector("#errorMessage");


if (!surahId) {
    errorMessage.classList.remove("d-none");
} else {
    axios.get(`https://api.alquran.cloud/v1/surah/${surahId}`)
        .then((response) => {

            const surah = response.data.data;
            document.title = surah.name;

            surahName.innerHTML = `
                <h2 class="d-inline-block px-4 py-2 rounded" style="background-color:#e9c449b6;">${surah.name}</h2>
                <hr>
            `;

            surah.ayahs.forEach((ayah) => {
                ayahsContainer.innerHTML += `
                    ${ayah.text}
                    <span class="badge rounded-pill mx-1" style="background-color:#e9c449b6;">
                        ${ayah.numberInSurah}
                    </span>
                `;
            });

        })
        .catch((error) => {
            errorMessage.classList.remove("d-none");
        });

}