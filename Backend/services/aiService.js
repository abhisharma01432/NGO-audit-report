import { retryAxiosPost } from "../utils/retry.js";

export async function generateAuditAI(ngoData, apiKey) {
  const prompt = `
You are a senior NGO auditor. Produce a long-form structured annual audit report...

NGO DATA:
${JSON.stringify(ngoData, null, 2)}
`;

  const aiBody = {
    model: "openai/gpt-oss-20b:free",
    max_tokens: 5200,
    temperature: 0.35,
    messages: [
      { role: "system", content: "You are a professional audit expert." },
      { role: "user", content: prompt }
    ]
  };

  const aiOpts = {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    timeout: 40000,
  };

  const aiResp = await retryAxiosPost(
    "https://openrouter.ai/api/v1/chat/completions",
    aiBody,
    aiOpts
  );

  return aiResp?.data?.choices?.[0]?.message?.content || "";
}
