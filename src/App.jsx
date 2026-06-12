import { useState } from "react";

const NICHES = [
  { id: "money", label: "💰 Money & Finance", emoji: "💰" },
  { id: "psychology", label: "🧠 Psychology", emoji: "🧠" },
  { id: "facts", label: "⚡ Shocking Facts", emoji: "⚡" },
  { id: "history", label: "🏛️ Dark History", emoji: "🏛️" },
  { id: "science", label: "🔬 Science", emoji: "🔬" },
  { id: "motivation", label: "🔥 Motivation", emoji: "🔥" },
];

const HOOKS = [
  "fear", "curiosity", "greed", "surprise"
];

const DURATIONS = ["30 sec", "45 sec", "60 sec"];

export default function ShortsGenerator() {
  const [niche, setNiche] = useState("money");
  const [hook, setHook] = useState("curiosity");
  const [duration, setDuration] = useState("45 sec");
  const [customTopic, setCustomTopic] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(null);

  const generate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    const nicheLabel = NICHES.find(n => n.id === niche)?.label || niche;
    const topicHint = customTopic ? `Topic hint: "${customTopic}".` : "";

    const prompt = `You are an expert YouTube Shorts scriptwriter. Generate a viral YouTube Shorts script.

Niche: ${nicheLabel}
Hook emotion: ${hook}
Duration: ${duration}
${topicHint}

Return ONLY a valid JSON object (no markdown, no backticks) with this exact structure:
{
  "title": "catchy video title under 60 chars",
  "hook": "first 1-2 sentences, under 10 words, must trigger ${hook}",
  "script": "full narration script split into short punchy lines, each line on new line, total fits ${duration}",
  "cta": "call to action line at the end (5-8 words)",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6", "keyword7", "keyword8"],
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
  "mpttopic": "1 search phrase to use in MoneyPrinterTurbo topic field"
}`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map(i => i.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (err) {
      setError("Generation failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e8f0",
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a2e 0%, #0d1117 50%, #0a1628 100%)",
        borderBottom: "1px solid #ffffff10",
        padding: "28px 24px 24px",
        textAlign: "center",
      }}>
        <div style={{
          fontSize: "11px",
          letterSpacing: "4px",
          color: "#8b5cf6",
          textTransform: "uppercase",
          marginBottom: "8px",
          fontWeight: 600,
        }}>YouTube Shorts</div>
        <h1 style={{
          fontSize: "28px",
          fontWeight: 800,
          margin: 0,
          background: "linear-gradient(90deg, #c084fc, #818cf8, #38bdf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1.2,
        }}>Script Generator</h1>
        <p style={{ color: "#64748b", fontSize: "13px", margin: "8px 0 0", fontWeight: 400 }}>
          AI-powered scripts & keywords in one click
        </p>
      </div>

      <div style={{ maxWidth: "520px", margin: "0 auto", padding: "24px 16px" }}>

        {/* Niche */}
        <Section label="NICHE">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {NICHES.map(n => (
              <button key={n.id} onClick={() => setNiche(n.id)} style={{
                padding: "10px 12px",
                borderRadius: "10px",
                border: niche === n.id ? "1.5px solid #8b5cf6" : "1.5px solid #ffffff12",
                background: niche === n.id ? "#1e1040" : "#111118",
                color: niche === n.id ? "#c084fc" : "#94a3b8",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
              }}>{n.label}</button>
            ))}
          </div>
        </Section>

        {/* Hook */}
        <Section label="HOOK EMOTION">
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {HOOKS.map(h => (
              <button key={h} onClick={() => setHook(h)} style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: hook === h ? "1.5px solid #38bdf8" : "1.5px solid #ffffff12",
                background: hook === h ? "#0c2233" : "#111118",
                color: hook === h ? "#38bdf8" : "#64748b",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "uppercase",
                letterSpacing: "1px",
                transition: "all 0.15s",
              }}>{h}</button>
            ))}
          </div>
        </Section>

        {/* Duration */}
        <Section label="DURATION">
          <div style={{ display: "flex", gap: "8px" }}>
            {DURATIONS.map(d => (
              <button key={d} onClick={() => setDuration(d)} style={{
                padding: "8px 20px",
                borderRadius: "8px",
                border: duration === d ? "1.5px solid #f59e0b" : "1.5px solid #ffffff12",
                background: duration === d ? "#1c1408" : "#111118",
                color: duration === d ? "#f59e0b" : "#64748b",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s",
              }}>{d}</button>
            ))}
          </div>
        </Section>

        {/* Custom topic */}
        <Section label="TOPIC HINT (optional)">
          <input
            value={customTopic}
            onChange={e => setCustomTopic(e.target.value)}
            placeholder="e.g. compound interest, dark psychology tricks..."
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "10px",
              border: "1.5px solid #ffffff12",
              background: "#111118",
              color: "#e8e8f0",
              fontSize: "13px",
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "inherit",
            }}
            onFocus={e => e.target.style.borderColor = "#8b5cf620"}
            onBlur={e => e.target.style.borderColor = "#ffffff12"}
          />
        </Section>

        {/* Generate button */}
        <button
          onClick={generate}
          disabled={loading}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "12px",
            border: "none",
            background: loading
              ? "#1e1040"
              : "linear-gradient(135deg, #7c3aed, #4f46e5)",
            color: loading ? "#64748b" : "#fff",
            fontSize: "15px",
            fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: "8px",
            letterSpacing: "0.5px",
            transition: "all 0.2s",
            boxShadow: loading ? "none" : "0 4px 24px #7c3aed40",
          }}
        >
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <Spinner /> Generating...
            </span>
          ) : "⚡ Generate Script"}
        </button>

        {error && (
          <div style={{
            marginTop: "16px",
            padding: "12px 16px",
            borderRadius: "10px",
            background: "#1a0810",
            border: "1px solid #ef444430",
            color: "#f87171",
            fontSize: "13px",
          }}>{error}</div>
        )}

        {/* Result */}
        {result && (
          <div style={{ marginTop: "28px" }}>
            {/* Title */}
            <ResultCard
              label="VIDEO TITLE"
              accent="#c084fc"
              content={result.title}
              onCopy={() => copyText(result.title, "title")}
              copied={copied === "title"}
            />

            {/* Hook */}
            <ResultCard
              label="OPENING HOOK"
              accent="#38bdf8"
              content={result.hook}
              onCopy={() => copyText(result.hook, "hook")}
              copied={copied === "hook"}
            />

            {/* Script */}
            <ResultCard
              label="FULL SCRIPT"
              accent="#4ade80"
              content={result.script}
              onCopy={() => copyText(result.script, "script")}
              copied={copied === "script"}
              mono
            />

            {/* CTA */}
            <ResultCard
              label="CALL TO ACTION"
              accent="#f59e0b"
              content={result.cta}
              onCopy={() => copyText(result.cta, "cta")}
              copied={copied === "cta"}
            />

            {/* MPT Topic */}
            <ResultCard
              label="MONEYPRINTERTURBO TOPIC"
              accent="#f472b6"
              content={result.mpttopic}
              onCopy={() => copyText(result.mpttopic, "mpt")}
              copied={copied === "mpt"}
            />

            {/* Keywords */}
            <div style={{
              background: "#111118",
              borderRadius: "12px",
              border: "1px solid #ffffff0e",
              padding: "16px",
              marginBottom: "12px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontSize: "10px", letterSpacing: "2px", color: "#818cf8", fontWeight: 700 }}>SEO KEYWORDS</span>
                <CopyBtn onClick={() => copyText(result.keywords.join(", "), "kw")} copied={copied === "kw"} />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {result.keywords.map((kw, i) => (
                  <span key={i} style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: "#1e1b4b",
                    color: "#818cf8",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}>{kw}</span>
                ))}
              </div>
            </div>

            {/* Hashtags */}
            <div style={{
              background: "#111118",
              borderRadius: "12px",
              border: "1px solid #ffffff0e",
              padding: "16px",
              marginBottom: "24px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontSize: "10px", letterSpacing: "2px", color: "#34d399", fontWeight: 700 }}>HASHTAGS</span>
                <CopyBtn onClick={() => copyText(result.hashtags.join(" "), "ht")} copied={copied === "ht"} />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {result.hashtags.map((ht, i) => (
                  <span key={i} style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: "#022c22",
                    color: "#34d399",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}>{ht}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#475569", fontWeight: 700, marginBottom: "10px" }}>
        {label}
      </div>
      {children}
    </div>
  );
}

function ResultCard({ label, accent, content, onCopy, copied, mono }) {
  return (
    <div style={{
      background: "#111118",
      borderRadius: "12px",
      border: "1px solid #ffffff0e",
      padding: "16px",
      marginBottom: "12px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <span style={{ fontSize: "10px", letterSpacing: "2px", color: accent, fontWeight: 700 }}>{label}</span>
        <CopyBtn onClick={onCopy} copied={copied} />
      </div>
      <div style={{
        color: "#e2e8f0",
        fontSize: "13px",
        lineHeight: 1.7,
        whiteSpace: "pre-line",
        fontFamily: mono ? "'JetBrains Mono', monospace" : "inherit",
      }}>{content}</div>
    </div>
  );
}

function CopyBtn({ onClick, copied }) {
  return (
    <button onClick={onClick} style={{
      padding: "4px 10px",
      borderRadius: "6px",
      border: "1px solid #ffffff15",
      background: copied ? "#14532d" : "#1e293b",
      color: copied ? "#4ade80" : "#94a3b8",
      fontSize: "11px",
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.15s",
    }}>
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}

function Spinner() {
  return (
    <div style={{
      width: "14px",
      height: "14px",
      border: "2px solid #ffffff20",
      borderTop: "2px solid #fff",
      borderRadius: "50%",
      animation: "spin 0.7s linear infinite",
    }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}