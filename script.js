const container = document.getElementById("uni-container");
const detailsSection = document.getElementById("details-section");
const detailsTitle = document.getElementById("details-title");
const detailsBadge = document.getElementById("details-badge");
const detailsLocation = document.getElementById("details-location");
const detailsProgram = document.getElementById("details-program");
const detailsReq = document.getElementById("details-req");
const detailsImg = document.getElementById("details-img");
const detailsLink = document.getElementById("details-link");

// Alerta de confirmación antes de redirigir en enlaces fijos (Volver y Footer)
document.querySelectorAll(".confirm-link").forEach(link => {
    link.addEventListener("click", (e) => {
        const destino = link.getAttribute("data-destino");
        const confirmar = confirm(`⚠️ Alerta de redirección:\nEstás a punto de salir hacia ${destino}.\n\n¿Deseas continuar?`);
        if (!confirmar) {
            e.preventDefault();
        }
    });
});

// Alerta de confirmación antes de abrir el portal de la universidad seleccionada
detailsLink.addEventListener("click", (e) => {
    const confirmar = confirm(`⚠️ Alerta de redirección:\nVas a ser redirigido al portal oficial de movilidad de:\n${detailsTitle.textContent}\n\n¿Deseas abrir este enlace?`);
    if (!confirmar) {
        e.preventDefault();
    }
});

// Cargar datos desde intercambio.xml
fetch("intercambio.xml")
    .then(response => {
        if (!response.ok) {
            throw new Error("No se pudo cargar el archivo XML.");
        }
        return response.text();
    })
    .then(xmlText => {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "application/xml");
        const universidades = xmlDoc.querySelectorAll("universidad");

        universidades.forEach(uni => {
            const nombre = uni.querySelector("nombre").textContent;
            const tipo = uni.querySelector("tipo").textContent;
            const ubicacion = uni.querySelector("ubicacion").textContent;
            const programa = uni.querySelector("programa").textContent;
            const requisitos = uni.querySelector("requisitos").textContent;
            const imagen = uni.querySelector("imagen").textContent;
            const enlace = uni.querySelector("enlace").textContent;

            const iconClass = tipo === "Nacional" 
                ? "fa-solid fa-landmark" 
                : "fa-solid fa-earth-americas";

            const card = document.createElement("div");
            card.className = "uni-card";
            card.innerHTML = `
                <i class="${iconClass} card-icon"></i>
                <h2>${nombre}</h2>
                <br>
                <p><strong>Modalidad:</strong> ${tipo}</p>
            `;

            card.addEventListener("click", () => {
                document.querySelectorAll(".uni-card").forEach(c => c.classList.remove("selected"));
                card.classList.add("selected");

                detailsBadge.textContent = `Intercambio ${tipo}`;
                detailsTitle.textContent = nombre;
                detailsLocation.textContent = ubicacion;
                detailsProgram.textContent = programa;
                detailsReq.textContent = requisitos;
                detailsImg.src = imagen;
                detailsLink.href = enlace;

                detailsSection.classList.remove("hidden");
            });

            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error("Error leyendo el XML:", error);
        alert("Error al cargar intercambio.xml. Asegúrate de abrir el proyecto con Live Server o desde GitHub Pages.");
    });