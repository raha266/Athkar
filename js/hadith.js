// Hadith
const hadithBox = document.querySelector("#hadithBox");
// Cards
const collectionsContainer = document.querySelector("#hadithCollections");


axios.get("https://ummahapi.com/api/hadith/random")
    .then((response) => {
        const hadith = response.data.data;

        hadithBox.innerHTML = `
        <p class="fs-6 fw-bold">${hadith.arabic}</p>
    `;

    })
    .catch((error) => {
        hadithBox.innerHTML = `<p>تعذّر تحميل الحديث حاليًا.</p>`;
    });



axios.get("https://ummahapi.com/api/hadith/collections")
    .then((response) => {
        const collections = response.data.data.collections;
        // console.log(collections)
        collections.forEach((collection) => {
            collectionsContainer.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card">
                    <div class="card-body text-center">
                        <h5 class="card-title mt-3 fw-bold">${collection.arabic_name}</h5>
                            <a href="collection.html?key=${collection.key}" class="btn mt-3" style="background-color:#e9c449b6;">
                                عرض الأحاديث
                            </a>
                    </div>
                </div>
            </div>
        `;
        });

    })
    .catch((error) => {
        console.log(error);
    });




