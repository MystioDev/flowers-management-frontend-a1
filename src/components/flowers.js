const API_URL = "http://192.168.3.20:3000/api/flowers";

async function GetFlowers() {
  const response = await fetch(API_URL);
  return response.json();
}

async function PostFLowers({ name, color, image, isAngiosperm }) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, color, image, isAngiosperm }),
  });
  return response.json();
}

async function DeleteFLowers(id) {
  const response = await fetch(API_URL + "/" + id, {
    method: "DELETE",
  });
  return response.json();
}

export { PostFLowers, DeleteFLowers, GetFlowers };
