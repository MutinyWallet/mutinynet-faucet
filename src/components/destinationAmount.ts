const PICO_BTC: Record<string, bigint> = { "": 10n ** 12n, m: 10n ** 9n, u: 10n ** 6n, n: 10n ** 3n, p: 1n };

function invoiceSats(invoice: string): number | undefined {
  const lower = invoice.toLowerCase().replace(/^lightning:/, "");
  const amount = /^ln[a-z]+?(\d+)([munp]?)$/.exec(lower.slice(0, lower.lastIndexOf("1")));
  return amount ? Number((BigInt(amount[1]) * PICO_BTC[amount[2]] + 9_999n) / 10_000n) : undefined;
}

/** The sats a destination asks for itself, or undefined when the sender has to choose. Rounds up. */
export function pinnedSats(destination: string): number | undefined {
  const raw = destination.trim().replace(/^"|"$/g, "");
  if (!/^bitcoin:/i.test(raw)) return invoiceSats(raw);
  const params = new Map([...new URLSearchParams(raw.split("?")[1] ?? "")].map(([k, v]) => [k.toLowerCase(), v]));
  const btc = Number(params.get("amount"));
  const amounts = [btc > 0 ? Math.round(btc * 1e8) : undefined, invoiceSats(params.get("lightning") ?? "")];
  const pinned = amounts.filter((sats): sats is number => sats !== undefined);
  return pinned.length ? Math.max(...pinned) : undefined;
}
