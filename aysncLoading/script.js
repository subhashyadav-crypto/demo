const images = [
  "images.jpeg",
  "istockphoto-1146517111-612x612.jpg",
  "unnamed.jpg",
  "https://www.canto.com/cdn/2019/08/19194138/image-url-3.jpg",
];

const container = document.querySelector("#container");

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;

    img.onload = () => resolve(img);
    img.onerror = () => reject();
  });
}

const tasks = images.map((url) => {
  const card = document.createElement("div");
  card.className = "card";

  const spinner = document.createElement("div");
  spinner.className = "spinner";

  card.appendChild(spinner);
  container.appendChild(card);

  return loadImage(url)
    .then((img) => {
      card.innerHTML = "";
      card.appendChild(img);
    })
    .catch(() => {
      card.innerHTML = `<span class="error">Failed to load</span>`;
    });
});

Promise.allSettled(tasks).then(() => {
  console.log("All images processed");
});
