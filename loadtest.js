const axios = require("axios");

async function flood(endpoint, count) {
  for (let i = 0; i < count; i++) {
    try {
      await axios.get(endpoint);
    } catch (err) {
    }
  }
}

(async () => {
  await Promise.all([
    flood("http://localhost:3000/", 500),
    flood("http://localhost:3000/users", 500),
    flood("http://localhost:3000/error", 200),
  ]);
  console.log("Load test finished");
})();
