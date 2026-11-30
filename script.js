
async function createWebsite() {
  const name = document.getElementById("business").value.trim();
  const type = document.getElementById("type").value.trim();
  const details = document.getElementById("details").value.trim();
  const result = document.getElementById("result");

  if (!name || !type) {
    alert("Business name aur type likhein.");
    return;
  }

  result.textContent = "AI is creating your website...";

  try {
    const response = await fetch(
      "https://free-ai-web-agent.tharkitinker.workers.dev",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          businessName: name,
          businessType: type,
          description: details
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed");
    }

    result.textContent = data.result;

  } catch (error) {
    result.textContent = "Error: " + error.message;
  }
}
