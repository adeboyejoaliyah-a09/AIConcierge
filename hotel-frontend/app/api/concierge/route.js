export async function POST(req) {
  const { message } = await req.json();

  // Forward the request to the backend concierge endpoint
  const response = await fetch('http://localhost:5000/api/concierge/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  });

  const data = await response.json();
  // Return the same shape expected by the front‑end component
  return new Response(JSON.stringify({ response: data.response || data.reply || data.response }), {
    status: response.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
