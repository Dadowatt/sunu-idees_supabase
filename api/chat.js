export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt } = req.body;

  const apiKey = process.env.sunu_idee;

  if (!apiKey) {
    return res.status(500).json({
      error: "API key missing"
    });
  }

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "z-ai/glm-4.5-air:free",
          temperature: 0,
          messages: [
            { role: "user", content: prompt }
          ]
        })
      }
    );

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {
    console.error("OpenRouter crash:", error);
    return res.status(500).json({
      error: "Server error"
    });
  }
}