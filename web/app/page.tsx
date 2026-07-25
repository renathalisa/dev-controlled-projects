"use client";

import { useState } from "react";

type Result = { ok: boolean; data?: any; error?: string };

const endpoints: Record<string, { title: string; env: Record<string, string> }> = {
  "create-wallet": { title: "Create Wallet", env: {} },
  "prepare-wallet": { title: "Prepare Wallet", env: {} },
  "deploy-erc20": { title: "Deploy ERC-20", env: { WALLET_ID: "WALLET_ID", WALLET_ADDRESS: "WALLET_ADDRESS" } },
  "send-usdc": { title: "Send USDC", env: { WALLET_ID: "WALLET_ID", USDC_TOKEN_ID: "USDC_TOKEN_ID", DESTINATION_ADDRESS: "DESTINATION_ADDRESS", AMOUNT_USDC: "AMOUNT_USDC" } },
  "check-balance": { title: "Check Balance", env: { WALLET_ID: "WALLET_ID" } },
  "check-transaction": { title: "Check Transaction", env: { TRANSACTION_ID: "TRANSACTION_ID" } },
  "get-contract": { title: "Get Contract", env: { CONTRACT_ID: "CONTRACT_ID" } },
};

const defaultEnvValues: Record<string, Record<string, string>> = {
  "create-wallet": {},
  "prepare-wallet": {},
  "deploy-erc20": {},
  "send-usdc": {},
  "check-balance": {},
  "check-transaction": {},
  "get-contract": {},
};

function loadDefaults(): Record<string, Record<string, string>> {
  try {
    const raw = localStorage.getItem("arc-web-env");
    if (raw) return JSON.parse(raw) as Record<string, Record<string, string>>;
  } catch {}
  return defaultEnvValues;
}
function saveDefaults(values: Record<string, Record<string, string>>) {
  localStorage.setItem("arc-web-env", JSON.stringify(values));
}

async function callApi(path: string, body: any) {
  const res = await fetch(`/api/${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const json = await res.json();
  return json as Result;
}

export default function Home() {
  const [tab, setTab] = useState<string>("create-wallet");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [saved, setSaved] = useState<Record<string, Record<string, string>>>(loadDefaults);
  const [draft, setDraft] = useState<Record<string, Record<string, string>>>(loadDefaults);

  const envValues = saved;

  function applyEnv(values: Record<string, Record<string, string>>) {
    setSaved(values);
    setDraft(values);
  }

  function updateEnv(tabKey: string, key: string, value: string) {
    setDraft((prev) => {
      const next = { ...prev, [tabKey]: { ...prev[tabKey], [key]: value } };
      saveDefaults(next);
      setSaved(next);
      return next;
    });
  }

  async function run(tabKey: string) {
    setLoading(true);
    setResult(null);
    try {
      const data = await callApi(tabKey, draft[tabKey] || {});
      setResult(data);
    } catch (e: any) {
      setResult({ ok: false, error: e?.message || "Terjadi kesalahan saat memanggil API." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="title">Arc Builder — Circle W3S Demo</div>
        <div className="subtitle">Frontend sederhana untuk menguji skrip backend Arc testnet.</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.keys(endpoints).map((key) => (
            <button key={key} className="button" onClick={() => { setTab(key); setResult(null); }}>
              {endpoints[key].title}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="title">{endpoints[tab].title}</div>
        <div className="subtitle">Masukkan parameter yang dibutuhkan untuk skrip ini.</div>

        <div style={{ display: "grid", gap: 12 }}>
          {Object.entries(endpoints[tab].env).map(([key, label]) => (
            <div key={key}>
              <label className="label" htmlFor={key}>{label}</label>
              <input
                id={key}
                className="input"
                value={draft[tab]?.[key] || ""}
                onChange={(event) => updateEnv(tab, key, event.target.value)}
                placeholder={`Masukkan ${label}`}
              />
            </div>
          ))}
        </div>

        <div className="section">
          <button className="button" disabled={loading} onClick={() => run(tab)}>
            {loading ? "Memproses..." : "Jalankan"}
          </button>
        </div>

        {result && (
          <div className="section">
            <div className="title">Hasil</div>
            <pre className="pre">{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
