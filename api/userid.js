export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { usernames } = req.body;
  if (!usernames || !Array.isArray(usernames)) {
    return res.status(400).json({ error: "Invalid data" });
  }

  const valid = [];
  const invalid = [];

  for (const username of usernames) {
    try {
      const response = await fetch(`https://users.roblox.com/v1/usernames/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernames: [username] })
      });
      const data = await response.json();
      if (data.data && data.data[0]) {
        valid.push({ username, id: data.data[0].id });
      } else {
        invalid.push(username);
      }
    } catch {
      invalid.push(username);
    }
  }

  res.status(200).json({ valid, invalid });
}
