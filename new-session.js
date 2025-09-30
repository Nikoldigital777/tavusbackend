// Creates a new Tavus conversation for each visitor
export default async function handler(req, res) {
  try {
    const response = await fetch("https://api.tavus.io/v1/conversations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.TAVUS_API_KEY}`
      },
      body: JSON.stringify({
        persona_id: "p1817fba48b7",   // <-- YOUR persona ID
        replica_id: "rb91c99ba958"    // <-- YOUR replica ID
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data });
    }

    res.status(200).json({
      url: data.conversation_url,
      id: data.id
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to create conversation", details: err.message });
  }
}
