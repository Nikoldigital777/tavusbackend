// Ends a Tavus conversation when user leaves
export default async function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: "Conversation ID required" });
  }

  try {
    const response = await fetch(`https://api.tavus.io/v2/conversations/${id}/end`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.TAVUS_API_KEY}`
      }
    });

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: result });
    }

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to end conversation", details: err.message });
  }
}
