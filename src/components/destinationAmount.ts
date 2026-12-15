const PICO_BTC: Record<string, bigint> = { "": 10n ** 12n, m: 10n ** 9n, u: 10n ** 6n, n: 10n ** 3n, p: 1n };

function invoiceSats(invoice: string): number | undefined {
  const lower = invoice.toLowerCase().replace(/^lightning:/, "");
  const split = lower.lastIndexOf("1");
  // Everything after the separator is bech32 data, which rules out Lightning addresses and the like.
  if (!/^[qpzry9x8gf2tvdw0s3jn54khce6mua7l]+$/.test(lower.slice(split + 1))) return undefined;
  const amount = /^ln[a-z]+?(\d+)([munp]?)$/.exec(lower.slice(0, split));
  const sats = amount ? Number((BigInt(amount[1]) * PICO_BTC[amount[2]] + 9_999n) / 10_000n) : 0;
  return sats > 0 ? sats : undefined;
}

/** BIP21 amounts are decimal BTC with at most eight places; anything else is ignored. */
function uriSats(amount: string | undefined): number | undefined {
  const match = /^(\d+)(?:\.(\d{1,8}))?$/.exec(amount ?? "");
  if (!match) return undefined;
  const sats = Number(BigInt(match[1]) * 100_000_000n + BigInt((match[2] ?? "").padEnd(8, "0")));
  return sats > 0 ? sats : undefined;
}

/** The sats a destination asks for itself, or undefined when the sender has to choose. Rounds up. */
export function pinnedSats(destination: string): number | undefined {
  const raw = destination.trim().replace(/^"|"$/g, "");
  if (!/^bitcoin:/i.test(raw)) return invoiceSats(raw);
  const params = new Map([...new URLSearchParams(raw.split("?")[1] ?? "")].map(([k, v]) => [k.toLowerCase(), v]));
  const amounts = [uriSats(params.get("amount")), invoiceSats(params.get("lightning") ?? "")];
  const pinned = amounts.filter((sats): sats is number => sats !== undefined);
  return pinned.length ? Math.max(...pinned) : undefined;
}
