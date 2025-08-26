document.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome!!!");

  // Cards iniciales (asegúrate de que estas rutas existan)
  const cards = [
    { image: "./images/pexels-jonathanborba-29406740.jpg", description: "Ferrari" },
    { image: "./images/pj-f123-bel-w01-rus-unmarked.jpg.adapt_.crop191x100.628p.jpg", description: "War" },
    { image: "./images/race-report_0004_2213398172-1-2.webp", description: "Mclaren" },
  ];

  const placeGalleryList = document.querySelector(".places-gallery__list");
  const template = document.querySelector("#template-place-card");
  const modalNewPlace = document.getElementById("modal-add-place");
  const modalEditProfile = document.getElementById("modal-edit-profile");
  const travelerProfileAddPlaceBtn = document.querySelector(
    ".traveler-profile__add-place-btn"
  );
  const travelerProfileName = document.querySelector(".traveler-profile__name");
  const travelerProfileBio = document.querySelector(".traveler-profile__bio");
  const buttonEdit = document.querySelector("#button-edit");
  const modalsClose = document.querySelectorAll(".modal__close");

  const modalForms = Array.from(document.querySelectorAll(".modal__form"));

  // ---- Validación de formularios ----
  const validarBoton = (modalInputs) =>
    modalInputs.some((inputElement) => !inputElement.validity.valid);

  modalForms.forEach((modalForm) => {
    // Soporta ambas clases por si en tu HTML hay inputs con modal__input o modal_input
    const modalInputs = Array.from(
      modalForm.querySelectorAll(".modal__input, .modal_input")
    );
    const modalButton = modalForm.querySelector(".modal__button");

    modalButton.disabled = validarBoton(modalInputs);

    modalInputs.forEach((modalInput) => {
      modalInput.addEventListener("input", () => {
        const modalError = modalForm.querySelector(`#${modalInput.id}-error`);
        if (!modalInput.validity.valid) {
          if (modalError) {
            modalError.textContent = "Hay un error";
            modalError.classList.add("modal__error_visible");
          }
          modalButton.disabled = true;
        } else {
          if (modalError) {
            modalError.textContent = "";
            modalError.classList.remove("modal__error_visible");
          }
          modalButton.disabled = validarBoton(modalInputs);
        }
      });
    });
  });

  // ---- Crear cards ----
  const createCards = (card) => {
    const placeElement = template.content.cloneNode(true);

    // Imagen y texto
    const imgEl = placeElement.querySelector(".place-card__image");
    imgEl.src = card.image;
    imgEl.alt = card.description;

    placeElement.querySelector(".place-card__title").textContent =
      card.description;

    // Like: marcar/desmarcar corazón (visual)
    const likeBtn = placeElement.querySelector(".place-card__like-button");
    likeBtn.textContent = "♡"; // estado inicial visual
    likeBtn.setAttribute("aria-pressed", "false");

    likeBtn.addEventListener("click", (e) => {
      const btn = e.currentTarget; // ¡más robusto que e.target!
      const active = btn.classList.toggle("place-card__like-button_active");
      btn.textContent = active ? "❤️" : "♡";
      btn.setAttribute("aria-pressed", String(active));
    });

    // Eliminar card
    placeElement
      .querySelector(".place-card__delete-button")
      .addEventListener("click", (evt) => {
        evt.target.closest(".place-card").remove();
      });

    placeGalleryList.appendChild(placeElement);
  };

  // Mostrar cards iniciales
  cards.forEach(createCards);

  // Abrir modal: nueva card
  travelerProfileAddPlaceBtn.addEventListener("click", () => {
    modalNewPlace.classList.add("modal_is-opened");
  });

  // Abrir modal: editar perfil
  buttonEdit.addEventListener("click", () => {
    modalEditProfile.classList.add("modal_is-opened");
    document.getElementById("edit-name").value = travelerProfileName.textContent;
    document.getElementById("edit-bio").value = travelerProfileBio.textContent;
  });

  // Cerrar modales
  modalsClose.forEach((modalClose) => {
    modalClose.addEventListener("click", (evt) => {
      const modal = evt.target.closest(".modal");
      modal.classList.remove("modal_is-opened");
    });
  });

  // Submit: nueva card
  modalNewPlace.querySelector("form").addEventListener("submit", (evt) => {
    evt.preventDefault();

    const imageInput = document.getElementById("place-image-url").value;
    const titleInput = document.getElementById("place-title").value;

    if (!imageInput || !titleInput) {
      alert("Completa todos los campos.");
      return;
    }

    createCards({ image: imageInput, description: titleInput });
    evt.target.reset();
    modalNewPlace.classList.remove("modal_is-opened");
  });

  // Submit: guardar perfil
  modalEditProfile.querySelector("form").addEventListener("submit", (evt) => {
    evt.preventDefault();
    travelerProfileName.textContent = document.getElementById("edit-name").value;
    travelerProfileBio.textContent = document.getElementById("edit-bio").value;
    modalEditProfile.classList.remove("modal_is-opened");
  });
});
