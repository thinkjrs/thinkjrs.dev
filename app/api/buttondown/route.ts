export async function POST(request: Request) {
  const { email } = (await request.json().catch(() => ({}))) as { email?: string }
  if (!email) {
    return Response.json({ error: 'Email is required' }, { status: 400 })
  }

  try {
    const response = await fetch(`${process.env.BUTTONDOWN_API_URL}subscribers`, {
      body: JSON.stringify({ email }),
      headers: {
        Authorization: `Token ${process.env.BUTTONDOWN_API_KEY}`,
        'Content-Type': 'application/json',
      },
      method: 'POST',
    })

    if (response.status >= 400) {
      return Response.json(
        { error: 'There was an error subscribing to the list.' },
        { status: 500 }
      )
    }

    return Response.json({ error: '' }, { status: 201 })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    )
  }
}
