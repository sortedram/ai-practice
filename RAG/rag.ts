// Method 1: Take a file input, read file


// Method 2: take a input and generate embeddings

const ACCOUNT_ID = process.env.CF_ACCOUNT_ID!;
const API_TOKEN = process.env.CF_API_TOKEN!;
const MODEL = "@cf/baai/bge-base-en-v1.5"; // 768-dim vectors

async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/run/${MODEL}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: texts }),
    }
  );

  const json = await res.json();
  if (!json.success) throw new Error(JSON.stringify(json.errors));

  // json.result = { shape: [n, 768], data: [[...], [...]] }
  return json.result.data;
}

(async () => {
  const embeddings = await generateEmbeddings([
    "I love programming",
    "Cats are cute",
  ]);
  console.log("Count:", embeddings);         // 2
  console.log("Dimensions:", embeddings[0].length); // 768
  console.log("First 5 values:", embeddings[0].slice(0, 5));
})();


// Method 3: Take embeddings and save in databse


// Method 4: distance between two vector embeddings

