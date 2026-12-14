const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach((likeButton) => {
  const likeIcon = likeButton.querySelector(".like-icon");
  const likeAction = likeButton.nextElementSibling;
  const likeText = likeAction.querySelector(".button__text");

  likeButton.addEventListener("click", () => {
    likeIcon.classList.toggle("is-liked");

    if (likeIcon.classList.contains("is-liked")) {
      likeText.textContent = "Unlike";
    } else {
      likeText.textContent = "Like";
    }
  });

  likeAction.addEventListener("click", () => {
    likeIcon.classList.toggle("is-liked");

    if (likeIcon.classList.contains("is-liked")) {
      likeText.textContent = "Unlike";
    } else {
      likeText.textContent = "Like";
    }
  });
});

const saveButton = document.querySelector(".save-button");
const dialog = document.querySelector(".dialog");

saveButton.addEventListener("click", () => {
  dialog.showModal();
});
