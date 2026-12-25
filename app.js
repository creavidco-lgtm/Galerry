const mediaGrid = document.querySelector("#media-grid");
const emptyState = document.querySelector("#empty-state");
const mediaCount = document.querySelector("#media-count");
const toast = document.querySelector("#toast");
const mediaFiles = Array.isArray(window.MEDIA_FILES) ? window.MEDIA_FILES : [];
let currentFilter = "all";
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2300);
}

function mediaUrl(file) {
  return new URL(file.path, document.baseURI).href;
}

function renderMedia() {
  const items = mediaFiles.filter(
    (item) =>
      (item.type === "image" || item.type === "video") &&
      typeof item.path === "string" &&
      (currentFilter === "all" || item.type === currentFilter),
  );
  mediaGrid.replaceChildren();
  mediaCount.textContent = `${items.length} file`;

  for (const item of items) {
    const url = mediaUrl(item);
    const card = document.createElement("article");
    card.className = "media-card";

    const preview = document.createElement("div");
    preview.className = "media-preview";
    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.preload = "metadata";
      video.setAttribute("aria-label", item.name || "Video");
      preview.append(video);
    } else {
      const image = document.createElement("img");
      image.src = url;
      image.alt = item.name || "Foto";
      image.loading = "lazy";
      preview.append(image);
    }

    const typeLabel = document.createElement("span");
    typeLabel.className = "media-type";
    typeLabel.textContent = item.type === "video" ? "VIDEO" : "FOTO";
    preview.append(typeLabel);

    const details = document.createElement("div");
    details.className = "media-details";
    const name = document.createElement("p");
    name.className = "media-name";
    name.textContent = item.name || item.path.split("/").at(-1);
    name.title = name.textContent;

    const actions = document.createElement("div");
    actions.className = "media-actions";
    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.textContent = "Salin tautan";
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(url);
        showToast("Tautan berhasil disalin.");
      } catch {
        window.prompt("Salin tautan file ini:", url);
      }
    });
    const openLink = document.createElement("a");
    openLink.href = url;
    openLink.target = "_blank";
    openLink.rel = "noopener";
    openLink.textContent = "Buka file";
    actions.append(copyButton, openLink);

    details.append(name, actions);
    card.append(preview, details);
    mediaGrid.append(card);
  }

  emptyState.classList.toggle("hidden", items.length > 0);
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filter) => {
      filter.classList.toggle("active", filter === button);
    });
    renderMedia();
  });
});

renderMedia();
