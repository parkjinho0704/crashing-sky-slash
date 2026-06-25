const KEY = "crashing-sky-slash:scores";
const MAX_NAME_LENGTH = 16;
const MAX_SCORE = 9999999;

function json(response, status, body) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}

function cleanName(value) {
  const name = String(value || "PLAYER")
    .replace(/[^\w가-힣 -]/g, "")
    .trim()
    .slice(0, MAX_NAME_LENGTH);

  return name || "PLAYER";
}

function cleanScore(value) {
  const score = Math.floor(Number(value));

  if (!Number.isFinite(score)) {
    return 0;
  }

  return Math.max(0, Math.min(MAX_SCORE, score));
}

async function readBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : {};
}

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Leaderboard database is not configured.");
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command)
  });

  if (!response.ok) {
    throw new Error(`Redis request failed: ${response.status}`);
  }

  return response.json();
}

async function getScores() {
  const result = await redis(["ZREVRANGE", KEY, "0", "9", "WITHSCORES"]);
  const rows = Array.isArray(result.result) ? result.result : [];
  const scores = [];

  for (let i = 0; i < rows.length; i += 2) {
    const member = JSON.parse(rows[i]);
    scores.push({
      name: member.name,
      score: Number(rows[i + 1]) || member.score || 0,
      at: member.at
    });
  }

  return scores;
}

module.exports = async function handler(request, response) {
  try {
    if (request.method === "GET") {
      return json(response, 200, { scores: await getScores() });
    }

    if (request.method === "POST") {
      const body = await readBody(request);
      const name = cleanName(body.name);
      const score = cleanScore(body.score);
      const member = JSON.stringify({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name,
        score,
        at: new Date().toISOString()
      });

      await redis(["ZADD", KEY, score, member]);
      await redis(["ZREMRANGEBYRANK", KEY, "0", "-101"]);

      return json(response, 200, { ok: true, scores: await getScores() });
    }

    return json(response, 405, { error: "Method not allowed" });
  } catch (error) {
    return json(response, 500, {
      error: "Leaderboard is unavailable.",
      detail: error.message
    });
  }
};
