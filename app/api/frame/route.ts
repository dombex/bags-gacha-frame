export async function GET() {
  return new Response(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="https://YOUR_DOMAIN/gacha.png" />
        <meta property="fc:frame:button:1" content="Spin 🎰" />
        <meta property="fc:frame:post_url" content="https://YOUR_DOMAIN/api/frame" />
        <title>Bags Gacha</title>
      </head>
      <body>
        <h1>Bags Gacha</h1>
      </body>
    </html>
  `, {
    headers: { "Content-Type": "text/html" }
  });
}

export async function POST() {
  return new Response(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="https://YOUR_DOMAIN/gacha.png" />
        <meta property="fc:frame:button:1" content="Spin Again 🎰" />
        <title>Bags Gacha Result</title>
      </head>
      <body>
        <h1>🎉 You got: Common Reward</h1>
      </body>
    </html>
  `, {
    headers: { "Content-Type": "text/html" }
  });
}
