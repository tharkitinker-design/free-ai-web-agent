function createWebsite() {
  const name = document.getElementById("business").value.trim();
  const type = document.getElementById("type").value.trim();
  const details = document.getElementById("details").value.trim();
  const result = document.getElementById("result");

  if (!name || !type) {
    alert("Business name aur type likhein.");
    return;
  }

  result.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = name;

  const category = document.createElement("h3");
  category.textContent = type;

  const description = document.createElement("p");
  description.textContent = details || "Welcome to our business!";

  result.append(heading, category, description);
}
