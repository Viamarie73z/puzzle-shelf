/* Online poker: rooms, and a copy of each player's chips. Play chips only; they are never worth money. */
import { getStore } from "@netlify/blobs"
import Room from "../../games/poker/room.js"

const J = (o, h = {}) => new Response(JSON.stringify(o), { headers: { "content-type": "application/json", "cache-control": "no-store", ...h } })
const NAME = "ps_wallet", YEAR = 34560000

/* The browser can lose its own save, but this cookie is set by the site and stays, so chips come back with it. */
async function wallet(req, m) {
  const had = (req.headers.get("cookie") || "").match(/(?:^|; )ps_wallet=([a-f0-9]{32})/)?.[1]
  const id = had || crypto.randomUUID().replace(/-/g, "")
  const store = getStore({ name: "poker-wallets", consistency: "strong" })
  const cookie = { "set-cookie": `${NAME}=${id}; Path=/api/poker; Max-Age=${YEAR}; HttpOnly; Secure; SameSite=Lax` }
  const old = had ? await store.get(id, { type: "json" }) : null
  const mine = m.save && Number.isFinite(m.save.rev) && Number.isFinite(m.save.chips) ? m.save : null
  if (old && (!mine || old.rev > mine.rev)) return J({ save: old }, cookie)
  if (mine && JSON.stringify(mine).length < 6000) await store.setJSON(id, mine)
  return J({ ok: 1 }, cookie)
}

export default async (req) => {
  if (req.method !== "POST") return J({ ok: 1 })
  let m
  try { m = JSON.parse((await req.text()).slice(0, 8000)) } catch { return J({ err: "That didn’t come through. Try again." }) }
  if (m.op === "wallet") return wallet(req, m)
  const s = getStore({ name: "poker-rooms", consistency: "strong" })
  const store = {
    get: async (k) => { const r = await s.getWithMetadata(k, { type: "json" }); return r ? { data: r.data, etag: r.etag } : null },
    put: async (k, d, etag) => {
      /* a code can be used again once its old room has been quiet for two days */
      if (etag == null) { const old = await s.getWithMetadata(k, { type: "json" }); if (old) { if (Date.now() - (old.data.seen || 0) < 1728e5) return false; return (await s.setJSON(k, d, { onlyIfMatch: old.etag })).modified } return (await s.setJSON(k, d, { onlyIfNew: true })).modified }
      return (await s.setJSON(k, d, { onlyIfMatch: etag })).modified
    }
  }
  return J(await Room.handle(store, m))
}

export const config = { path: "/api/poker" }
