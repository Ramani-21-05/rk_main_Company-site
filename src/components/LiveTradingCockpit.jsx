import React, { useEffect, useState } from "react";
import { Activity, ArrowUpRight, RefreshCw, ShieldCheck, Radar } from "lucide-react";

const ENGINE_BASE = "https://rkws-engine.indiasouthcentral.cloudapp.azure.com";

export default function LiveTradingCockpit() {
  const [crypto, setCrypto] = useState(null);
  const [nse, setNse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFeed, setActiveFeed] = useState("crypto");

  const fetchTelemetry = async () => {
    try {
      const [cRes, nRes] = await Promise.all([
        fetch(`${ENGINE_BASE}/api/telemetry`, { cache: "no-store" }),
        fetch(`${ENGINE_BASE}/api/nse-state`, { cache: "no-store" }),
      ]);
      if (!cRes.ok || !nRes.ok) {
        throw new Error(`HTTP ${cRes.status}/${nRes.status}`);
      }
      const [cJson, nJson] = await Promise.all([cRes.json(), nRes.json()]);
      setCrypto(cJson);
      setNse(nJson);
      setError("");
    } catch (e) {
      setError(e.message || "Telemetry unreachable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    const id = setInterval(fetchTelemetry, 10000);
    return () => clearInterval(id);
  }, []);

  const fmt = (val, d = 2) => Number(val || 0).toFixed(d);
  const btc = crypto?.btc_macro || {};
  const openCrypto = crypto?.positions || [];
  const closedCrypto = (crypto?.trade_history || []).slice().reverse();
  const radar = crypto?.coiled_radar || [];

  const nseOpen = nse?.open_positions || [];
  const nseClosed = nse?.closed_positions || [];
  const nseTrades = [...nseOpen, ...nseClosed];
  const nseIntents = nse?.intents || [];
  const ms = nse?.multi_sleeve || {};
  const nseMulti = [
    ...(ms.afternoon_intents || []).map((x) => ({
      sleeve: x.sleeve || "AFTERNOON_LONG_HI",
      symbol: x.symbol,
      side: x.side,
      shares: x.shares,
      entry: x.entry_ref,
      detail: `SL ₹${fmt(x.stop_loss)}`,
    })),
    ...(ms.connors_rsi2_intents || []).map((x) => ({
      sleeve: "CONNORS_RSI2",
      symbol: x.symbol,
      side: "LONG",
      shares: x.shares,
      entry: x.entry_est,
      detail: `SL ₹${fmt(x.stop_loss)} | EMA5 ₹${fmt(x.ema5_exit_ref)}`,
    })),
    ...(ms.channel_reversion_intents || []).map((x) => ({
      sleeve: "CHANNEL_VR",
      symbol: x.symbol,
      side: "LONG",
      shares: x.shares,
      entry: x.entry_est,
      detail: `SL ₹${fmt(x.stop_loss)} | TP ₹${fmt(x.target_75)}`,
    })),
  ];

  return (
    <section id="live-desk" className="py-16 md:py-24 border-b border-[#E6E1D6] bg-[#FBF9F5]">
      <div className="monograph-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#E6E1D6]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[11px] text-[#059669] font-semibold uppercase tracking-wider bg-[#ECFDF5] px-2.5 py-0.5 border border-[#059669]/25 flex items-center gap-1.5">
                <span className="pulse-dot"></span>
                LIVE PAPER TELEMETRY · AZURE NODE-OMS
              </span>
              <span className="font-mono text-xs text-[#7C808E] uppercase tracking-wider">
                ZERO-LOOKAHEAD EXECUTION DESK
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#111216]">
              Live Paper Trading Cockpit
            </h2>
          </div>

          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <button
              onClick={fetchTelemetry}
              className="tactile-btn !bg-white !border-[#E6E1D6] !text-[#111216] hover:!border-[#111216] !py-2 !px-3 text-xs font-mono"
            >
              <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
              <span>REFRESH</span>
            </button>
            <a
              href={ENGINE_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn tactile-btn-primary !py-2 !px-3.5 text-xs font-mono"
            >
              <span>STANDALONE COCKPIT</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Feed Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex rounded border border-[#E6E1D6] bg-white p-1">
            <button
              onClick={() => setActiveFeed("crypto")}
              className={`px-4 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                activeFeed === "crypto"
                  ? "bg-[#111216] text-white"
                  : "text-[#484C56] hover:text-[#111216]"
              }`}
            >
              Crypto 4H Vol-Squeeze (24/7)
            </button>
            <button
              onClick={() => setActiveFeed("nse")}
              className={`px-4 py-1.5 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                activeFeed === "nse"
                  ? "bg-[#111216] text-white"
                  : "text-[#484C56] hover:text-[#111216]"
              }`}
            >
              NSE Titan Apex 4.0 (Mon–Fri)
            </button>
          </div>

          <div className="font-mono text-xs text-[#7C808E]">
            {error
              ? `Telemetry warning: ${error}`
              : crypto?.scanner?.status_message || "Connected to node-oms"}
          </div>
        </div>

        {activeFeed === "crypto" ? (
          <div className="bg-[#0D0E12] text-[#F4F4F6] border border-[#222633] rounded-md p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase tracking-wider">
                  MTM Paper Equity
                </div>
                <div
                  className={`font-mono text-2xl font-bold mt-1 ${
                    (crypto?.equity || 1000) >= (crypto?.initial_capital || 1000)
                      ? "text-[#22C55E]"
                      : "text-[#EF4444]"
                  }`}
                >
                  ${fmt(crypto?.equity ?? 1000)}
                </div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">
                  Unr: ${fmt(crypto?.unrealized_pnl)} | Cash: ${fmt(crypto?.realized_cash ?? 1000)}
                </div>
              </div>

              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase tracking-wider">
                  Active Slots / Risk
                </div>
                <div className="font-mono text-2xl font-bold mt-1 text-[#38BDF8]">
                  {crypto?.active_slots ?? 0} / {crypto?.max_slots ?? 5}
                </div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">
                  BTC ${fmt(btc.price, 0)} ({btc.regime || "--"})
                </div>
              </div>

              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase tracking-wider">
                  Closed Trades &amp; Win Rate
                </div>
                <div className="font-mono text-2xl font-bold mt-1">
                  {crypto?.total_closed_trades ?? 0} ({fmt(crypto?.win_rate_pct, 1)}%)
                </div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">
                  Max DD: {fmt(crypto?.max_drawdown_pct)}%
                </div>
              </div>

              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase tracking-wider">
                  Closed Bar Audit
                </div>
                <div className="font-mono text-lg font-bold mt-1 text-[#22C55E] flex items-center gap-1.5">
                  <ShieldCheck size={16} />
                  <span>{crypto?.freeze_status === "ACTIVE" ? "FROZEN" : "ARMED"}</span>
                </div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">
                  Bar: {btc.bar_time ? btc.bar_time.slice(0, 16) + "Z" : "--"}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-[11px] text-[#8A8F9E] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Activity size={13} className="text-[#38BDF8]" />
                  <span>Open Paper Positions</span>
                </div>
                <div className="overflow-x-auto border border-[#222633] rounded bg-[#15171E]">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-[#101218] text-[#8A8F9E] border-b border-[#222633]">
                      <tr>
                        <th className="p-2.5">Symbol</th>
                        <th className="p-2.5">Side</th>
                        <th className="p-2.5">Entry</th>
                        <th className="p-2.5">Live</th>
                        <th className="p-2.5">SL</th>
                        <th className="p-2.5">PnL</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openCrypto.length ? (
                        openCrypto.map((p) => (
                          <tr key={p.symbol} className="border-b border-[#222633]/60">
                            <td className="p-2.5 font-semibold">{p.symbol}</td>
                            <td className="p-2.5">{p.type}</td>
                            <td className="p-2.5">{p.entry_price}</td>
                            <td className="p-2.5">{p.current_price}</td>
                            <td className="p-2.5">{p.stop_loss}</td>
                            <td className={`p-2.5 ${p.unrealized_pnl >= 0 ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                              ${fmt(p.unrealized_pnl)} ({fmt(p.roe_pct)}%)
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="p-4 text-center text-[#8A8F9E]">
                            No open slots — waiting for closed 4H BBW squeeze breakout
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] text-[#8A8F9E] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Radar size={13} className="text-[#22C55E]" />
                  <span>Coiled Volatility-Squeeze Radar (BBW &le; 25th pct)</span>
                </div>
                <div className="overflow-x-auto border border-[#222633] rounded bg-[#15171E]">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-[#101218] text-[#8A8F9E] border-b border-[#222633]">
                      <tr>
                        <th className="p-2.5">Symbol</th>
                        <th className="p-2.5">Price</th>
                        <th className="p-2.5">BBW%</th>
                        <th className="p-2.5">VolR</th>
                        <th className="p-2.5">HH12 / LL12</th>
                      </tr>
                    </thead>
                    <tbody>
                      {radar.length ? (
                        radar.slice(0, 6).map((r) => (
                          <tr key={r.symbol} className="border-b border-[#222633]/60">
                            <td className="p-2.5 font-semibold">{r.symbol}</td>
                            <td className="p-2.5">{r.price}</td>
                            <td className="p-2.5">{r.bbw_pct}%</td>
                            <td className="p-2.5">{r.vol_r}x</td>
                            <td className="p-2.5 text-[#8A8F9E]">
                              {r.hh12} / {r.ll12}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-4 text-center text-[#8A8F9E]">
                            Loading coiled perpetuals...
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {closedCrypto.length > 0 && (
              <div className="mt-6">
                <div className="font-mono text-[11px] text-[#8A8F9E] uppercase tracking-wider mb-2">
                  Recent Closed Crypto Paper Trades
                </div>
                <div className="overflow-x-auto border border-[#222633] rounded bg-[#15171E]">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-[#101218] text-[#8A8F9E] border-b border-[#222633]">
                      <tr>
                        <th className="p-2.5">Symbol</th>
                        <th className="p-2.5">Side</th>
                        <th className="p-2.5">Entry</th>
                        <th className="p-2.5">Exit</th>
                        <th className="p-2.5">Return</th>
                        <th className="p-2.5">PnL</th>
                        <th className="p-2.5">Reason</th>
                      </tr>
                    </thead>
                    <tbody>
                      {closedCrypto.slice(0, 10).map((t, idx) => (
                        <tr key={`${t.symbol}-${idx}`} className="border-b border-[#222633]/60">
                          <td className="p-2.5 font-semibold">{t.symbol}</td>
                          <td className="p-2.5">{t.type}</td>
                          <td className="p-2.5">{t.entry_price}</td>
                          <td className="p-2.5">{t.exit_price}</td>
                          <td className={`p-2.5 ${t.return_pct >= 0 ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                            {fmt(t.return_pct)}%
                          </td>
                          <td className={`p-2.5 ${t.dollar_pnl >= 0 ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                            ${fmt(t.dollar_pnl)}
                          </td>
                          <td className="p-2.5 text-[#8A8F9E]">{t.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-[#0D0E12] text-[#F4F4F6] border border-[#222633] rounded-md p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase">NSE Active Slots</div>
                <div className="font-mono text-2xl font-bold mt-1 text-[#38BDF8]">{nseOpen.length}</div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">09:20 / 14:00 / 15:15 Timers</div>
              </div>
              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase">Closed NSE Trades</div>
                <div className="font-mono text-2xl font-bold mt-1">{nseClosed.length}</div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">
                  Net PnL: ₹{fmt(nse?.total_pnl_inr)}
                </div>
              </div>
              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase">Morning Intents</div>
                <div className="font-mono text-2xl font-bold mt-1">{nseIntents.length}</div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">
                  Scan: {nse?.scan_timestamp ? nse.scan_timestamp.slice(0, 16) : "--"}
                </div>
              </div>
              <div className="bg-[#15171E] border border-[#222633] rounded p-4">
                <div className="font-mono text-[10px] text-[#8A8F9E] uppercase">Multi-Sleeve Radar</div>
                <div className="font-mono text-2xl font-bold mt-1 text-[#22C55E]">{nseMulti.length}</div>
                <div className="font-mono text-[11px] text-[#8A8F9E] mt-1">Connors RSI2 + Channel VR</div>
              </div>
            </div>

            <div className="overflow-x-auto border border-[#222633] rounded bg-[#15171E]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#101218] text-[#8A8F9E] border-b border-[#222633]">
                  <tr>
                    <th className="p-2.5">Symbol</th>
                    <th className="p-2.5">Side</th>
                    <th className="p-2.5">Qty</th>
                    <th className="p-2.5">Entry / Ref</th>
                    <th className="p-2.5">SL</th>
                    <th className="p-2.5">Target</th>
                    <th className="p-2.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {nseTrades.length > 0 ? (
                    nseTrades.map((t, i) => (
                      <tr key={`${t.symbol}-${i}`} className="border-b border-[#222633]/60">
                        <td className="p-2.5 font-semibold">{t.symbol}</td>
                        <td className="p-2.5">{t.side}</td>
                        <td className="p-2.5">{t.shares}</td>
                        <td className="p-2.5">₹{fmt(t.entry_price)}</td>
                        <td className="p-2.5">₹{fmt(t.stop_loss)}</td>
                        <td className="p-2.5">₹{fmt(t.target_p)}</td>
                        <td className="p-2.5">{t.status} (₹{fmt(t.net_pnl)})</td>
                      </tr>
                    ))
                  ) : nseIntents.length > 0 ? (
                    nseIntents.map((t, i) => (
                      <tr key={`${t.symbol}-${i}`} className="border-b border-[#222633]/60">
                        <td className="p-2.5 font-semibold">{t.symbol}</td>
                        <td className="p-2.5">{t.side}</td>
                        <td className="p-2.5">{t.shares}</td>
                        <td className="p-2.5">₹{fmt(t.entry_ref)}</td>
                        <td className="p-2.5">₹{fmt(t.stop_loss)}</td>
                        <td className="p-2.5">₹{fmt(t.target_2r)}</td>
                        <td className="p-2.5 text-[#38BDF8]">INTENT (Score {t.score})</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="p-4 text-center text-[#8A8F9E]">
                        {nse?.market_note || "Armed for Mon–Fri 08:45 IST"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
