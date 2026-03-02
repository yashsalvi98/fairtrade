const { BedrockRuntimeClient, InvokeModelCommand } = require("@aws-sdk/client-bedrock-runtime");

const client = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1"
});

const MODEL_ID = process.env.BEDROCK_MODEL_ID || "amazon.nova-lite-v1:0";
const MAX_TOKENS = parseInt(process.env.MAX_TOKENS || "300", 10);
const TEMPERATURE = parseFloat(process.env.TEMPERATURE || "0.7");

async function invokeBedrockModel(prompt) {
  try {
    const payload = {
      messages: [
        {
          role: "user",
          content: [{ text: prompt }]
        }
      ],
      inferenceConfig: {
        maxTokens: MAX_TOKENS,
        temperature: TEMPERATURE
      }
    };

    const command = new InvokeModelCommand({
      modelId: MODEL_ID,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify(payload)
    });

    console.log("Invoking Bedrock model:", MODEL_ID);

    const response = await client.send(command);

    const responseBody = JSON.parse(
      new TextDecoder().decode(response.body)
    );

    console.log("Nova response:", responseBody);

    // ✅ Correct extraction for Nova models
    const contentArray = responseBody.output?.message?.content;

    if (contentArray && contentArray.length > 0) {
      return contentArray.map(c => c.text).join(" ");
    }

    throw new Error("Invalid response format from Nova model");

  } catch (error) {
    console.error("Bedrock invocation error:", error);
    throw new Error(`Failed to get AI response: ${error.message}`);
  }
}

module.exports = {
  invokeBedrockModel
};