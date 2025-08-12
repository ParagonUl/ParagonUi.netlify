// netlify/functions/technews.js

exports.handler = async function () {
  try {
    const apiKey = process.env.NEWS_API_KEY; // API key from Netlify environment variables

    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=technology&language=en&apiKey=${apiKey}`
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // Allows frontend access
      },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};