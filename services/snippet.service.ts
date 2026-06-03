import { CreateSnippetData } from "@/types/snippet";

export async function createSnippet(data:CreateSnippetData) {
  const response = await fetch("/api/snippets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create snippet");
  }

  return response.json();
}