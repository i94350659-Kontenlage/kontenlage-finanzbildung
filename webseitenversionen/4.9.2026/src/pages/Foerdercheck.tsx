import { useMemo, useState } from "react";
import { NavLink } from "react-router";
import Seo from "../components/Seo";
import FinanzbildungHinweis from "../components/FinanzbildungHinweis";
import {
  FOERDERPROGRAMME,
  LANDESBANKEN,
  OFFIZIELLE_PORTALE,
  THEMEN,
  ZIELGRUPPEN,
  calcAltersvorsorgeDepot2027,
  type Thema,
  type Zielgruppe,
} from "../data/foerderprogramme";

const euro = (n: number) => `${Math.round(n).toLocaleString("de-DE")} €`;

export default function Foerdercheck() {
  const [zielgruppe, setZielgruppe] = useState<Zielgruppe | "alle">("privat");
  const [thema, setThema] = useState<Thema | "alle">("alle");
  const [bundesland, setBundesland] = useState<string>("DE");

  // Parameter fuer die rein rechnerische Darstellung Altersvorsorgedepot 2027
  const [avBeitrag, setAvBeitrag] = useState<number>(1800);
  const [avKinder, setAvKinder] = useState<number>(0);
  const [avUnter25, setAvUnter25] = useState<boolean>(false);

  const selectedLand = useMemo(
    () => LANDESBANKEN.find((l) => l.code === bundesland) ?? LANDESBANKEN[0],
    [bundesland],
  );

  const treffer = useMemo(() => {
    return FOERDERPROGRAMME.filter((p) => {
      const okZ = zielgruppe === "alle" || p.zielgruppen.includes(zielgruppe);
      const okT = thema === "alle" || p.themen.includes(thema);
      return okZ && okT;
    });
  }, [zielgruppe, thema]);

  const av = useMemo(
    () => calcAltersvorsorgeDepot2027(avBeitrag, avKinder, avUnter25),
    [avBeitrag, avKinder, avUnter25],
  );

  const showAvBox =
    (thema === "alle" || thema === "altersvorsorge" || thema === "familie") &&
    (zielgruppe === "alle" ||
      zielgruppe === "privat" ||
      zielgruppe === "familie" ||
      zielgruppe === "selbststaendig");

  return (
    <div style={{ minHeight: "100vh", background: "#0A0F1E", color: "#F0ECE4", paddingTop: 96, paddingBottom: 80 }}>
      <Seo />

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 20px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 12px", borderRadius: 999, border: "1px solid rgba(201,168,76,0.35)", background: "rgba(201,168,76,0.08)", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#e2c27d", marginBottom: 14 }}>
            0 % Provision · Ohne Produktwerbung · 100 % lokal im Browser
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 2.9rem)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 12 }}>
            Staatlicher <span style={{ color: "#c9a84c" }}>Förder-Check</span>
          </h1>
          <p style={{ maxWidth: 760, fontSize: 16, lineHeight: 1.65, color: "#cdc6be" }}>
            Wählen Sie Ihre Parameter aus, um einen sachlichen Überblick über formal passende staatliche Förderprogramme
            und offizielle Anlaufstellen zu erhalten. Kontolage gibt keine Empfehlungen ab, vermittelt keine Produkte
            und erhält keine Provisionen von Banken oder Anbietern.
          </p>
        </div>

        {/* Filter-Panel */}
        <section
          aria-label="Filterparameter"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(201,168,76,0.22)",
            borderRadius: 12,
            padding: 24,
            marginBottom: 28,
          }}
        >
          <div style={{ display: "grid", gap: 22 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#e2c27d", marginBottom: 10 }}>
                1. Status / Zielgruppe
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setZielgruppe("alle")}
                  style={chipStyle(zielgruppe === "alle")}
                >
                  Alle
                </button>
                {ZIELGRUPPEN.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZielgruppe(z.id)}
                    style={chipStyle(zielgruppe === z.id)}
                  >
                    {z.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#e2c27d", marginBottom: 10 }}>
                2. Bereich / Vorhaben
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setThema("alle")}
                  style={chipStyle(thema === "alle")}
                >
                  Alle Bereiche
                </button>
                {THEMEN.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThema(t.id)}
                    style={chipStyle(thema === t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-end", justifyContent: "space-between" }}>
              <div style={{ minWidth: 260, flex: "1 1 280px" }}>
                <label htmlFor="bundesland-select" style={{ display: "block", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#e2c27d", marginBottom: 8 }}>
                  3. Bundesland (für regionale Förderbank)
                </label>
                <select
                  id="bundesland-select"
                  value={bundesland}
                  onChange={(e) => setBundesland(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    borderRadius: 8,
                    background: "#111827",
                    color: "#F0ECE4",
                    border: "1px solid rgba(201,168,76,0.35)",
                    fontSize: 14,
                  }}
                >
                  {LANDESBANKEN.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <a
                href={selectedLand.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "11px 18px",
                  borderRadius: 8,
                  border: "1px solid rgba(201,168,76,0.45)",
                  background: "rgba(201,168,76,0.10)",
                  color: "#e2c27d",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Offizielle Stelle: {selectedLand.bank} ↗
              </a>
            </div>
          </div>
        </section>

        {/* Neutraler Modellrechner: Altersvorsorgedepot 2027 (ohne Anbieter-Werbung) */}
        {showAvBox && (
          <section
            aria-label="Modellrechnung Altersvorsorgedepot 2027"
            style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.09), rgba(17,24,39,0.92))",
              border: "1px solid rgba(201,168,76,0.32)",
              borderRadius: 12,
              padding: 24,
              marginBottom: 28,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#e2c27d", marginBottom: 4 }}>
                  Rechenbeispiel · Gesetzliche Eckpunkte ab 2027 (anbieterneutral)
                </div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, margin: 0 }}>
                  Altersvorsorgedepot: Zulagen-Mechanik simulieren
                </h2>
              </div>
              <span style={{ fontSize: 12, color: "#cdc6be", alignSelf: "flex-start", padding: "4px 10px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.12)" }}>
                Keine Bank- oder Produktwerbung
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18, marginBottom: 20 }}>
              <div>
                <label htmlFor="av-beitrag" style={{ display: "block", fontSize: 13, color: "#cdc6be", marginBottom: 6 }}>
                  Eigener Jahresbeitrag: <strong style={{ color: "#F0ECE4" }}>{euro(avBeitrag)}</strong>
                </label>
                <input
                  id="av-beitrag"
                  type="range"
                  min={0}
                  max={6840}
                  step={60}
                  value={avBeitrag}
                  onChange={(e) => setAvBeitrag(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "#c9a84c" }}
                />
                <div style={{ fontSize: 11, color: "#9ca3af", display: "flex", justifyContent: "space-between" }}>
                  <span>0 €</span>
                  <span>1.800 € (max. Zulage)</span>
                  <span>6.840 €</span>
                </div>
              </div>

              <div>
                <label htmlFor="av-kinder" style={{ display: "block", fontSize: 13, color: "#cdc6be", marginBottom: 6 }}>
                  Kindergeldberechtigte Kinder
                </label>
                <input
                  id="av-kinder"
                  type="number"
                  min={0}
                  max={10}
                  value={avKinder}
                  onChange={(e) => setAvKinder(Number(e.target.value))}
                  style={{
                    width: 110,
                    padding: "8px 12px",
                    borderRadius: 8,
                    background: "#111827",
                    border: "1px solid rgba(201,168,76,0.35)",
                    color: "#F0ECE4",
                    fontSize: 15,
                  }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "center" }}>
                <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#cdc6be", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={avUnter25}
                    onChange={(e) => setAvUnter25(e.target.checked)}
                    style={{ width: 17, height: 17, accentColor: "#c9a84c" }}
                  />
                  Alter unter 25 Jahren (einmaliger Startbonus-Hinweis)
                </label>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
              <Metric label="Grundzulage / Jahr" value={euro(av.grundzulage)} />
              <Metric label="Kinderzulage / Jahr" value={euro(av.kinderzulage)} />
              <Metric label="Laufende Zulage gesamt" value={euro(av.gesamtFoerderungJahr)} highlight />
              <Metric label="Rechnerische Förderquote" value={`${av.effektiveQuoteProzent} %`} />
              {av.startbonus > 0 && <Metric label="Startbonus (einmalig)" value={euro(av.startbonus)} />}
            </div>

            {!av.mindestBeitragErreicht && (
              <p style={{ marginTop: 12, fontSize: 13, color: "#fbbf24" }}>
                Hinweis: Laut Reformeckpunkten ist ein Mindest-Eigenbeitrag von 120 € pro Jahr erforderlich.
              </p>
            )}
            <p style={{ marginTop: 14, fontSize: 12, color: "#a8a29e", lineHeight: 1.55 }}>
              Risikohinweis: Rein rechnerische Darstellung ohne Produktbewertung — Kontolage vergibt selbst keine Förderungen, Zulagen oder Boni.
              Kapitalmarktanlagen unterliegen Kursschwankungen bis zum Totalverlust. Eine vorzeitige Auszahlung vor Rentenbeginn kann zur Rückforderung
              staatlicher Zulagen und Steuervorteile führen. Unabhängig davon bieten einzelne Banken oder Anbieter in eigenen Aktionen teilweise
              zusätzliche Neukunden-Boni (z. B. bis zu rund 150 €) oder befristete Gebührenerlasse an; Kontolage steht in keiner Verbindung zu diesen Angeboten.
            </p>
          </section>
        )}

        {/* Trefferliste */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, margin: 0 }}>
            {treffer.length} formal passende Programme
          </h2>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              padding: "8px 14px",
              borderRadius: 6,
              border: "1px solid rgba(255,255,255,0.2)",
              background: "rgba(255,255,255,0.04)",
              color: "#e8e2da",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Übersicht drucken / PDF
          </button>
        </div>

        <div style={{ display: "grid", gap: 16, marginBottom: 36 }}>
          {treffer.map((p) => (
            <article
              key={p.id}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: 12,
                padding: 22,
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                  <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", background: "rgba(201,168,76,0.15)", color: "#e2c27d", border: "1px solid rgba(201,168,76,0.35)" }}>
                    {p.art}
                  </span>
                  {p.status === "ab_2027" && (
                    <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, background: "rgba(56,189,248,0.14)", color: "#7dd3fc", border: "1px solid rgba(56,189,248,0.35)" }}>
                      Ab 2027 geplant
                    </span>
                  )}
                  {p.vorBeginnPrinzip && (
                    <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600, background: "rgba(251,191,36,0.12)", color: "#fcd34d", border: "1px solid rgba(251,191,36,0.3)" }}>
                      Vor-Beginn-Prinzip
                    </span>
                  )}
                </div>
                <span style={{ fontSize: 12, color: "#9ca3af" }}>
                  {p.traeger} · Stand {p.stand}
                </span>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, margin: "0 0 8px 0", color: "#F0ECE4" }}>
                {p.titel}
              </h3>
              <p style={{ fontSize: 14, color: "#cdc6be", lineHeight: 1.6, marginBottom: 12 }}>
                {p.kurzbeschreibung}
              </p>

              <ul style={{ margin: "0 0 14px 18px", padding: 0, fontSize: 13.5, color: "#e5e0d8", lineHeight: 1.65 }}>
                {p.eckdaten.map((e, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>{e}</li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <p style={{ margin: 0, fontSize: 12.5, color: "#a8a29e", maxWidth: 700, lineHeight: 1.5 }}>
                  <strong style={{ color: "#d6d3d1" }}>Prüfhinweis:</strong> {p.hinweis}
                </p>
                <a
                  href={p.quelleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "8px 14px",
                    borderRadius: 6,
                    border: "1px solid rgba(201,168,76,0.45)",
                    color: "#e2c27d",
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  Quelle: {p.quelleLabel} ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Offizielle Quellenübersicht */}
        <section style={{ marginBottom: 24 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 600, marginBottom: 12 }}>
            Offizielle Primärquellen zum Selbstprüfen
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            {OFFIZIELLE_PORTALE.map((q) => (
              <a
                key={q.url}
                href={q.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  padding: "14px 16px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  textDecoration: "none",
                  color: "#F0ECE4",
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: "#e2c27d", marginBottom: 3 }}>
                  {q.name} ↗
                </div>
                <div style={{ fontSize: 12, color: "#a8a29e" }}>
                  {q.traeger} · {q.bereich}
                </div>
              </a>
            ))}
          </div>
        </section>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
          <NavLink to="/rechner" style={{ padding: "10px 18px", borderRadius: 6, background: "linear-gradient(135deg, #c9a84c, #a8873a)", color: "#111827", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Weiter zu den Steuerrechnern →
          </NavLink>
          <NavLink to="/steuerplaner" style={{ padding: "10px 18px", borderRadius: 6, border: "1px solid rgba(201,168,76,0.4)", color: "#e2c27d", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
            Steuerplaner ansehen
          </NavLink>
        </div>

        <FinanzbildungHinweis />
      </div>
    </div>
  );
}

function chipStyle(active: boolean) {
  return {
    padding: "8px 14px",
    borderRadius: 999,
    border: active ? "1px solid #c9a84c" : "1px solid rgba(255,255,255,0.16)",
    background: active ? "rgba(201,168,76,0.18)" : "rgba(255,255,255,0.03)",
    color: active ? "#f0d78c" : "#cdc6be",
    fontSize: 13,
    fontWeight: active ? 700 : 500,
    cursor: "pointer",
  } as const;
}

function Metric({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div style={{
      padding: "14px 16px",
      borderRadius: 10,
      background: highlight ? "rgba(201,168,76,0.14)" : "rgba(10,15,30,0.65)",
      border: highlight ? "1px solid rgba(201,168,76,0.5)" : "1px solid rgba(255,255,255,0.1)",
    }}>
      <div style={{ fontSize: 11.5, color: "#a8a29e", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: highlight ? "#e2c27d" : "#F0ECE4" }}>{value}</div>
    </div>
  );
}
