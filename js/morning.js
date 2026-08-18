// Morning Athkar
const morningContainer = document.querySelector(".athkar-container")


axios.get("https://ahegazy.github.io/muslimKit/json/azkar_sabah.json").then((response) => {
    response.data.content.forEach((athkar, index) => {
        morningContainer.innerHTML += `
        <div class="card mb-5 shadow-sm border-0 p-4">

                <h5 class="text-center mb-4">
                ${athkar.zekr}
                </h5>

                <div class="d-flex justify-content-between align-items-center">

                    <span class="badge text-bg-warning fs-6">
                        التكرار: ${athkar.repeat}
                    </span>

                    <span class="text-muted">
                        ${index + 1} / ${response.data.content.length}
                    </span>

                </div>

            </div>
        `;
    });
}).catch((error) => console.log(error));