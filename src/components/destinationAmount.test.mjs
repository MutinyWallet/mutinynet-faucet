import { test } from "node:test";
import assert from "node:assert/strict";
import { pinnedSats } from "./destinationAmount.ts";

// Minted on mutinynet: 21,000 sats, and amountless.
const INVOICE_21K = "lntbs210u1p4v0akwpp5y6mjspm2q4x0s6hrcl9kp49t4lthle5eu5sey9kqy82cfn3qy4ssdqqcqzzsxqyz5vqsp5myh3czujrt5egq0mruyynf8rlt9uhz92pcfwau3u0f7apgf46cqq9qxpqysgqzvtq8ps7hm33663qcpydka3vtjyvjkkapy45e0u6qhq9vyqc4j6qgf29aq2xx5c5pwrw8xqjudkgqjeh58z7c4h4mz2tzngfhvv6z5qpmjjlv4";
const INVOICE_ANY = "lntbs1p4v0ak6pp5d22447fc026ehwgjk4smmyufj9m9zaeveymgpqztk4ml9mv2jzkqdqqcqzzsxqyz5vqsp59m5qfml256wpjnylse7a5jtx9kv2uxrshsupgyvsdyz49003pv6q9qxpqysgq7eh34tuju4mawsng34haasj0wwcehu3r8xaql4r68fljfgysmkfhevc00fkq0m7f50ze642eul2uxmtywljl4at6dnxguky7qgpyj4qpmjhalj";
const BTC = "tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx";
const ARK = "tark1qqcpq7yq3e8hhsx6ml3fud93m7827qggaurtzu3zwsr4a0qs0gf844jsd8k57zxmlxyk6krex8hvcx5elp6su6h7a0zhcy2zrjsdaxyjg606qu";

test("destinations that carry an amount pin it", () => {
  assert.equal(pinnedSats(INVOICE_21K), 21_000);
  assert.equal(pinnedSats(` "LIGHTNING:${INVOICE_21K.toUpperCase()}" `), 21_000);
  assert.equal(pinnedSats("lntbs50630n1qqqq"), 5_063);
  assert.equal(pinnedSats("lnbcrt1m1qqqq"), 100_000);
  assert.equal(pinnedSats("lntbs15p1qqqq"), 1);
  assert.equal(pinnedSats(`bitcoin:${BTC}?amount=0.0001`), 10_000);
  assert.equal(pinnedSats(`BITCOIN:${BTC.toUpperCase()}?AMOUNT=0.0001`), 10_000);
  assert.equal(pinnedSats(`bitcoin:?ark=${ARK}&amount=0.0005`), 50_000);
  assert.equal(pinnedSats(`bitcoin:${BTC}?amount=21`), 2_100_000_000);
  // A URI's amount= can understate the invoice it carries; the larger one is what may be paid.
  assert.equal(pinnedSats(`bitcoin:${BTC}?amount=0.00000001&lightning=${INVOICE_21K}`), 21_000);
});

test("destinations without an amount leave it to the sender", () => {
  for (const destination of ["", INVOICE_ANY, BTC, ARK, "alice@example.com", "LNURL1DP68GURN8GHJ7", `bitcoin:${BTC}`, `bitcoin:${BTC}?lightning=${INVOICE_ANY}`,
    // A zero amount is no amount, and only a bech32 data part makes an invoice.
    "lntbs0n1qqqq", "lnbc10u1@example.com",
    // BIP21 amounts are plain decimal BTC with at most eight places.
    `bitcoin:${BTC}?amount=0x10`, `bitcoin:${BTC}?amount=1e-3`, `bitcoin:${BTC}?amount=0.000000001`, `bitcoin:${BTC}?amount=-1`, `bitcoin:${BTC}?amount=0`, `bitcoin:${BTC}?amount=.5`]) {
    assert.equal(pinnedSats(destination), undefined, destination);
  }
});
