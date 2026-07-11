import { createOllama } from "ollama-ai-provider-v2";
import { generateText } from "ai";

const ollama = createOllama({
  baseURL: "http://192.168.200.161:11434/api",
});

export async function POST() {
  const { text } = await generateText({
    model: ollama("deepseek-v2-32k:latest"),
    providerOptions: { ollama: { think: true } },
    prompt:
      "Write a vegetarian lasagna recipe for 4 people, but really think about it",
  });
  return Response.json({ text });
}
