/* Keeps a second copy of each player's chips. Play chips only; they are never worth money. */
import { getStore } from "@netlify/blobs"

const J = (o, h = {}) => new Response(JSON.stringify(o), { headers: { "content-type": "application/json", "cache-control": "no-store", ...h } })

/* The browser can lose its own save, but this cookie is set by the site and stays, so chips come back with it. */
export default async (req) => {
  if (req.method !== "POST") return J({ ok: 1 })
  let m
  try { m = JSON.parse((await req.text()).slice(0, 8000)) } catch { return J({ err: 1 }) }
  /* friend rooms were taken out; an old copy of the page hears this and puts its chips back in the bank */
  if (m.op !== "wallet") return J({ err: "Friend rooms have been taken out.", none: 1 })
  const had = (req.headers.get("cookie") || "").match(/(?:^|; )ps_wallet=([a-f0-9]{32})/)?.[1]
  const id = had || crypto.randomUUID().replace(/-/g, "")
  const store = getStore({ name: "poker-wallets", consistency: "strong" })
  const cookie = { "set-cookie": `ps_wallet=${id}; Path=/api/poker; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` }
  const old = had ? await store.get(id, { type: "json" }) : null
  const mine = m.save && Number.isFinite(m.save.rev) && Number.isFinite(m.save.chips) ? m.save : null
  if (old && (!mine || old.rev > mine.rev)) return J({ save: old }, cookie)
  if (mine && JSON.stringify(mine).length < 6000) await store.setJSON(id, mine)
  return J({ ok: 1 }, cookie)
}

export const config = { path: "/api/poker" }
