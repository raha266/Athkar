// hadiths
const params = new URLSearchParams(window.location.search);
const collectionKey = params.get("key");
// console.log(collectionKey)


const hadithsContainer = document.querySelector("#hadithsContainer");
const errorMessage = document.querySelector("#errorMessage");



if (!collectionKey) {
    errorMessage.classList.remove("d-none");
} else {

    axios.get(`https://ummahapi.com/api/hadith/${collectionKey}?page=1&limit=10`)
        .then((response) => {

            const hadiths = response.data.data.hadiths;
            console.log(hadiths)

            hadiths.forEach((hadith) => {
                hadithsContainer.innerHTML += `
                <div class="card mb-3 mx-4 p-3 rounded-5">
                    <div class="card-body">
                        <p class="fs-5 lh-4">${hadith.arabic}</p>
                    </div>
                </div>
            `;
            });

        })
        .catch((error) => {
            errorMessage.classList.remove("d-none");
        });

}