const { invokeBedrockModel } = require('./bedrockClient');

exports.handler = async (event) => {
  console.log("Received event:", JSON.stringify(event));

  // Always respond with CORS headers manually
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Allow-Methods": "OPTIONS,POST",
    "Content-Type": "application/json"
  };

  // Handle preflight manually
  if (event.requestContext?.http?.method === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: ""
    };
  }

  try {
    const body = typeof event.body === "string"
      ? JSON.parse(event.body)
      : event.body;

    const { question } = body || {};

    if (!question) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ message: "Question is required" })
      };
    }

    const answer = await invokeBedrockModel(question);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ answer })
    };

  } catch (error) {
    console.error("Error:", error);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ message: "Failed to process AI request" })
    };
  }
};