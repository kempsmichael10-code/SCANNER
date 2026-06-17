import { useState, useCallback } from 'react';

const C = {
  bg:'#070B14', card:'#0F1629', card2:'#141D35', border:'#1E2D45',
  blue:'#3B82F6', teal:'#14B8A6', amber:'#F59E0B', green:'#10B981',
  red:'#EF4444', text:'#F1F5F9', muted:'#64748B', subtle:'#1A2540',
};

const LISTINGS = [
  {id:'1',merk:'BMW',model:'3 Serie 320d',bouwjaar:2019,km:87000,prijs:18500,brandstof:'Diesel',transmissie:'Automaat',locatie:'Hasselt',dagen:1,beschrijving:'Goed onderhouden BMW 320d. Nieuwe distributieketting 2023. 2 sleutels. Airco, navigatie, leder. Geen gebreken. Vlug verkoop wegens aankoop nieuw voertuig.',fotos:8,verkoper:'particulier',marktprijs:22000},
  {id:'2',merk:'Mercedes-Benz',model:'C220 CDI',bouwjaar:2018,km:142000,prijs:14900,brandstof:'Diesel',transmissie:'Automaat',locatie:'Gent',dagen:3,beschrijving:'Mercedes C220. Airco kapot (schatting €800). Leder, navigatie. Kleine deukjes achter bumper. Carfax beschikbaar.',fotos:6,verkoper:'particulier',marktprijs:18500},
  {id:'3',merk:'Audi',model:'A4 2.0 TDI',bouwjaar:2020,km:61000,prijs:24900,brandstof:'Diesel',transmissie:'Automaat',locatie:'Antwerpen',dagen:0,beschrijving:'Audi A4 S-Line perfecte staat. 1 eigenaar. Volledig Audi onderhoud. Virtual cockpit, matrix LED. Prijsbespreekbaar.',fotos:12,verkoper:'particulier',marktprijs:27500},
  {id:'4',merk:'Volkswagen',model:'Golf 7 GTI',bouwjaar:2017,km:98000,prijs:19500,brandstof:'Benzine',transmissie:'Manueel',locatie:'Brussel',dagen:2,beschrijving:'VW Golf GTI 245pk. Aangepaste vering. Stage 1 remap aanwezig. Slijtage zichtbaar op bekleding.',fotos:5,verkoper:'particulier',marktprijs:20000},
  {id:'5',merk:'Toyota',model:'RAV4 Hybrid',bouwjaar:2021,km:44000,prijs:31500,brandstof:'Hybride',transmissie:'Automaat',locatie:'Leuven',dagen:1,beschrijving:'Toyota RAV4 Hybrid AWD. Dealer onderhoud. Panodak, adaptieve cruise. Batterij gecontroleerd. Facturen beschikbaar.',fotos:15,verkoper:'particulier',marktprijs:34000},
  {id:'6',merk:'Ford',model:'Focus 1.0 EcoBoost',bouwjaar:2016,km:178000,prijs:6900,brandstof:'Benzine',transmissie:'Manueel',locatie:'Charleroi',dagen:8,beschrijving:'Ford Focus lichte roest op dorpels. Nieuwe koppeling 2022. Radio defect. APK tot 2026.',fotos:3,verkoper:'particulier',marktprijs:8500},
  {id:'7',merk:'Porsche',model:'Cayenne 3.0 TDI',bouwjaar:2015,km:112000,prijs:28900,brandstof:'Diesel',transmissie:'Automaat',locatie:'Kortrijk',dagen:0,beschrijving:'Porsche Cayenne diesel. Luchtvering recent vervangen €3200. Panoramadak, leder, 360° camera. Boekje aanwezig.',fotos:10,verkoper:'particulier',marktprijs:32000},
  {id:'8',merk:'Tesla',model:'Model 3 Long Range',bouwjaar:2020,km:67000,prijs:29900,brandstof:'Elektrisch',transmissie:'Automaat',locatie:'Mechelen',dagen:1,beschrijving:'Tesla Model 3 LR AWD. Batterij 94%. FSD pakket aanwezig. Supercharger credits. Alle documentatie.',fotos:18,verkoper:'particulier',marktprijs:35000},
  {id:'9',merk:'BMW',model:'5 Serie 520d',bouwjaar:2018,km:112000,prijs:22900,brandstof:'Diesel',transmissie:'Automaat',locatie:'Hasselt',dagen:0,beschrijving:'BMW 520d dealer onderhouden. BTW aftrekbaar. Groot nav, leder, trekhaak.',fotos:14,verkoper:'dealer',marktprijs:24500},
  {id:'10',merk:'Audi',model:'Q3 2.0 TDI',bouwjaar:2019,km:78000,prijs:26500,brandstof:'Diesel',transmissie:'Automaat',locatie:'Gent',dagen:1,beschrijving:'Audi Q3 S-Line. Professionele dealer. Garantie 12 maanden. Volledige Audi history.',fotos:20,verkoper:'dealer',marktprijs:27000},
];

const fmt = n => '€' + Math.round(n).toLocaleString('nl-BE');

function analyze(l) {
  const korting = l.marktprijs ? Math.round((1 - l.prijs / l.marktprijs) * 100) : 0;
  const desc = l.beschrijving.toLowerCase();
  const rood = [];
  const groen = [];
  if (desc.includes('remap') || desc.includes('stage')) rood.push('Chiptuning aanwezig');
  if (desc.includes('roest')) rood.push('Roestproblemen vermeld');
  if (desc.includes('kapot') || desc.includes('defect')) rood.push('Defect onderdeel');
  if (desc.includes('deuk') || desc.includes('kras')) rood.push('Schade vermeld');
  if (l.km > 150000) rood.push('Hoog km-stand');
  if (l.fotos < 4) rood.push('Weinig foto\'s');
  if (desc.includes('onderhoud') || desc.includes('factuur')) groen.push('Onderhoud gedocumenteerd');
  if (desc.includes('1 eigenaar')) groen.push('1 eigenaar');
  if (desc.includes('leder') || desc.includes('navigatie')) groen.push('Rijke uitrusting');
  if (l.fotos >= 10) groen.push('Veel foto\'s');
  if (l.dagen <= 1) groen.push('Verse advertentie');
  if (desc.includes('bespreekbaar')) groen.push('Prijs bespreekbaar');
  let score = 5;
  score += Math.min(3, Math.floor(korting / 5));
  score -= rood.length * 0.8;
  score += groen.length * 0.4;
  score = Math.max(1, Math.min(10, Math.round(score)));
  const marge = l.marktprijs ? Math.round((l.marktprijs - l.prijs) * 0.6) : 0;
  let advies = '';
  if (score >= 8) advies = korting + '% onder markt. Bel vandaag — gaat snel weg.';
  else if (score >= 6) advies = 'Goed potentieel. Onderhandel naar ' + fmt(Math.round(l.prijs * 0.93)) + '.';
  else if (rood.length > 0) advies = 'Let op: ' + rood[0] + '. Laat nakijken voor aankoop.';
  else advies = 'Beperkte marge. Enkel interessant als snelle doorverkoop.';
  const prio = score >= 8 ? 'nu bellen' : score >= 6 ? 'deze week' : 'niet interessant';
  return { score, koopje: score >= 7, korting, marge, rood: rood.slice(0, 3), groen: groen.slice(0, 3), advies, prio };
}

const ScoreBadge = ({ score }) => {
  const color = score >= 8 ? C.green : score >= 6 ? C.teal : score >= 4 ? C.amber : C.red;
  const emoji = score >= 8 ? '🔥' : score >= 6 ? '✅' : score >= 4 ? '⚠️' : '❌';
  return (
    <div style={{ width: 52, height: 52, borderRadius: '50%', background: color + '22', border: `2px solid ${color}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontSize: 17, fontWeight: 600, color }}>{score}</span>
      <span style={{ fontSize: 9 }}>{emoji}</span>
    </div>
  );
};

export default function App() {
  const [tab, setTab] = useState('scanner');
  const [filters, setFilters] = useState({ merk: 'alle', brandstof: 'alle', maxPrijs: 50000, minBouwjaar: 2015, maxKm: 200000, minScore: 0, particulier: true });
  const [results, setResults] = useState([]);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [sortBy, setSortBy] = useState('score');
  const [lastScan, setLastScan] = useState(null);

  const merken = ['alle', ...new Set(LISTINGS.map(l => l.merk))];

  const startScan = useCallback(async () => {
    setScanning(true); setProgress(0); setResults([]); setExpanded(null);
    const filtered = LISTINGS.filter(l =>
      (!filters.particulier || l.verkoper === 'particulier') &&
      (filters.merk === 'alle' || l.merk === filters.merk) &&
      (filters.brandstof === 'alle' || l.brandstof === filters.brandstof) &&
      l.prijs <= filters.maxPrijs &&
      l.bouwjaar >= filters.minBouwjaar &&
      l.km <= filters.maxKm
    );
    const analysed = [];
    for (let i = 0; i < filtered.length; i++) {
      await new Promise(r => setTimeout(r, 280));
      analysed.push({ ...filtered[i], analyse: analyze(filtered[i]) });
      setProgress(Math.round((i + 1) / filtered.length * 100));
      setResults([...analysed]);
    }
    setScanning(false);
    setLastScan(new Date().toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' }));
  }, [filters]);

  const sorted = [...results]
    .filter(l => l.analyse.score >= filters.minScore)
    .sort((a, b) => sortBy === 'score' ? b.analyse.score - a.analyse.score : sortBy === 'prijs' ? a.prijs - b.prijs : b.analyse.korting - a.analyse.korting);

  const koopjes = sorted.filter(l => l.analyse.koopje);

  return (
    <div style={{ background: C.bg, minHeight: '100vh', maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: '14px 16px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24 }}>🔍</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>2dehands Scanner</div>
              <div style={{ fontSize: 11, color: C.muted }}>{lastScan ? `Scan: ${lastScan}` : 'AI koopjes detector'}</div>
            </div>
          </div>
          {koopjes.length > 0 && (
            <div style={{ background: C.green + '22', border: `1px solid ${C.green}44`, borderRadius: 20, padding: '4px 10px', fontSize: 12, color: C.green, fontWeight: 700 }}>
              🔥 {koopjes.length} koopje{koopjes.length > 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, display: 'flex' }}>
        {[['scanner', '🔍 Scanner'], ['filters', '🎛️ Filters'], ['watchlist', `⭐ (${watchlist.length})`]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ flex: 1, padding: '10px 4px', border: 'none', background: 'transparent', color: tab === id ? C.text : C.muted, fontSize: 12, fontWeight: 500, cursor: 'pointer', borderBottom: tab === id ? `2px solid ${C.blue}` : '2px solid transparent' }}>
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 80px' }}>

        {/* FILTERS TAB */}
        {tab === 'filters' && (
          <div>
            {/* Particulier toggle */}
            <div onClick={() => setFilters(p => ({ ...p, particulier: !p.particulier }))}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: filters.particulier ? C.green + '18' : C.subtle, border: `1px solid ${filters.particulier ? C.green + '44' : C.border}`, borderRadius: 10, marginBottom: 14, cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: filters.particulier ? C.green : C.muted }}>👤 Alleen particulier</div>
                <div style={{ fontSize: 11, color: C.muted }}>{filters.particulier ? 'Dealers uitgefilterd ✓' : 'Ook dealers zichtbaar'}</div>
              </div>
              <div style={{ width: 36, height: 20, borderRadius: 10, background: filters.particulier ? C.green : C.border, position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: 2, left: filters.particulier ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 0.2s' }} />
              </div>
            </div>

            {[
              { label: 'Merk', type: 'select', key: 'merk', options: merken },
              { label: 'Brandstof', type: 'select', key: 'brandstof', options: ['alle', 'Diesel', 'Benzine', 'Hybride', 'Elektrisch'] },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 }}>{f.label}</div>
                <select value={filters[f.key]} onChange={e => setFilters(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', background: C.subtle, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: 14, outline: 'none' }}>
                  {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}

            {[
              { label: `Max prijs: ${fmt(filters.maxPrijs)}`, key: 'maxPrijs', min: 5000, max: 80000, step: 1000 },
              { label: `Min bouwjaar: ${filters.minBouwjaar}`, key: 'minBouwjaar', min: 2010, max: 2024, step: 1 },
              { label: `Max km: ${filters.maxKm.toLocaleString('nl-BE')}`, key: 'maxKm', min: 20000, max: 250000, step: 5000 },
              { label: `Min AI score: ${filters.minScore}/10`, key: 'minScore', min: 0, max: 9, step: 1 },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>{f.label}</div>
                <input type="range" min={f.min} max={f.max} step={f.step} value={filters[f.key]}
                  onChange={e => setFilters(p => ({ ...p, [f.key]: Number(e.target.value) }))}
                  style={{ width: '100%', accentColor: C.blue, height: 20 }} />
              </div>
            ))}

            <button onClick={() => { startScan(); setTab('scanner'); }}
              style={{ width: '100%', background: C.blue, border: 'none', borderRadius: 10, padding: 14, color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8 }}>
              🔍 Scan met deze filters
            </button>
          </div>
        )}

        {/* SCANNER TAB */}
        {tab === 'scanner' && (
          <div>
            {results.length === 0 && !scanning ? (
              <div style={{ textAlign: 'center', padding: '50px 16px' }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🚗</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: C.text }}>Klaar om te scannen</div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 28, lineHeight: 1.6 }}>
                  Stel filters in via het tabblad "Filters" en klik dan hier op scannen.
                </div>
                <button onClick={startScan}
                  style={{ background: C.blue, border: 'none', borderRadius: 10, padding: '14px 32px', color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
                  🔍 Start scan
                </button>
              </div>
            ) : (
              <>
                {scanning && (
                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 14, marginBottom: 14 }}>
                    <div style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>AI analyseert advertenties... {progress}%</div>
                    <div style={{ height: 6, background: C.subtle, borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${progress}%`, height: '100%', background: C.blue, borderRadius: 3, transition: 'width 0.3s' }} />
                    </div>
                  </div>
                )}

                {results.length > 0 && (
                  <>
                    {/* Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 14 }}>
                      {[
                        { label: 'Gescand', val: sorted.length, color: C.blue },
                        { label: '🔥 Koopjes', val: koopjes.length, color: C.green },
                        { label: 'Beste marge', val: sorted.length > 0 ? fmt(Math.max(...sorted.map(l => l.analyse.marge))) : '-', color: C.teal },
                      ].map((s, i) => (
                        <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 8px', textAlign: 'center' }}>
                          <div style={{ fontSize: 11, color: C.muted, marginBottom: 3 }}>{s.label}</div>
                          <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>{s.val}</div>
                        </div>
                      ))}
                    </div>

                    {/* Sorteer */}
                    <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
                      {[['score', 'Score'], ['prijs', 'Prijs'], ['korting', 'Korting']].map(([v, l]) => (
                        <button key={v} onClick={() => setSortBy(v)}
                          style={{ background: sortBy === v ? C.blue : C.subtle, border: `1px solid ${sortBy === v ? C.blue : C.border}`, color: sortBy === v ? '#fff' : C.muted, borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                          {l}
                        </button>
                      ))}
                    </div>

                    {/* Kaarten */}
                    {sorted.map(listing => {
                      const a = listing.analyse;
                      const isOpen = expanded === listing.id;
                      const inWl = watchlist.some(w => w.id === listing.id);
                      const scoreColor = a.score >= 8 ? C.green : a.score >= 6 ? C.teal : a.score >= 4 ? C.amber : C.red;

                      return (
                        <div key={listing.id} style={{ marginBottom: 10 }}>
                          <div onClick={() => setExpanded(isOpen ? null : listing.id)}
                            style={{ background: C.card, border: `1px solid ${a.koopje ? C.green + '55' : C.border}`, borderRadius: isOpen ? '10px 10px 0 0' : 10, padding: 14, cursor: 'pointer' }}>
                            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                              <ScoreBadge score={a.score} />
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                                  <span style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{listing.merk} {listing.model}</span>
                                  {listing.dagen === 0 && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 20, background: C.teal + '22', color: C.teal }}>Vandaag</span>}
                                  {a.prio === 'nu bellen' && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 20, background: C.green + '22', color: C.green, fontWeight: 600 }}>📞 Nu bellen</span>}
                                </div>
                                <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>
                                  {listing.bouwjaar} · {listing.km.toLocaleString('nl-BE')} km · {listing.locatie}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                                  <span style={{ fontSize: 20, fontWeight: 700, color: C.blue }}>{fmt(listing.prijs)}</span>
                                  {listing.marktprijs && (
                                    <span style={{ fontSize: 12, fontWeight: 600, color: a.korting > 0 ? C.green : C.red }}>
                                      {a.korting > 0 ? `▼ ${a.korting}%` : `▲ ${Math.abs(a.korting)}%`}
                                    </span>
                                  )}
                                  {a.marge > 0 && <span style={{ fontSize: 12, color: C.teal }}>+{fmt(a.marge)}</span>}
                                </div>
                                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                                  <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: listing.verkoper === 'particulier' ? C.green + '18' : C.amber + '18', color: listing.verkoper === 'particulier' ? C.green : C.amber }}>
                                    {listing.verkoper === 'particulier' ? '👤 Particulier' : '🏢 Dealer'}
                                  </span>
                                  <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: C.subtle, color: C.muted }}>{listing.brandstof}</span>
                                  <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: C.subtle, color: C.muted }}>📸 {listing.fotos}</span>
                                </div>
                              </div>
                              <button onClick={e => { e.stopPropagation(); setWatchlist(prev => inWl ? prev.filter(w => w.id !== listing.id) : [...prev, listing]); }}
                                style={{ background: inWl ? C.amber + '22' : C.subtle, border: `1px solid ${inWl ? C.amber + '44' : C.border}`, color: inWl ? C.amber : C.muted, borderRadius: 6, padding: '6px 8px', fontSize: 14, cursor: 'pointer', flexShrink: 0 }}>
                                {inWl ? '⭐' : '☆'}
                              </button>
                            </div>
                          </div>

                          {isOpen && (
                            <div style={{ background: C.card2, border: `1px solid ${C.border}`, borderTop: 'none', borderRadius: '0 0 10px 10px', padding: 14 }}>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                                <div>
                                  <div style={{ fontSize: 10, color: C.red, textTransform: 'uppercase', marginBottom: 5 }}>Rode vlaggen</div>
                                  {a.rood.length > 0 ? a.rood.map((r, i) => <div key={i} style={{ fontSize: 12, color: C.red, marginBottom: 3 }}>⚠️ {r}</div>) : <div style={{ fontSize: 12, color: C.green }}>✅ Geen</div>}
                                </div>
                                <div>
                                  <div style={{ fontSize: 10, color: C.green, textTransform: 'uppercase', marginBottom: 5 }}>Positieve punten</div>
                                  {a.groen.length > 0 ? a.groen.map((g, i) => <div key={i} style={{ fontSize: 12, color: C.green, marginBottom: 3 }}>✅ {g}</div>) : <div style={{ fontSize: 12, color: C.muted }}>-</div>}
                                </div>
                              </div>
                              <div style={{ background: C.subtle, borderRadius: 8, padding: 10, marginBottom: 10 }}>
                                <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', marginBottom: 4 }}>AI Advies</div>
                                <div style={{ fontSize: 13, color: C.text, lineHeight: 1.6 }}>{a.advies}</div>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                                {[
                                  { label: 'Marge', val: fmt(a.marge), color: a.marge > 0 ? C.green : C.red },
                                  { label: 'Prioriteit', val: a.prio, color: a.prio === 'nu bellen' ? C.green : a.prio === 'deze week' ? C.amber : C.red },
                                  { label: 'Marktwaarde', val: listing.marktprijs ? fmt(listing.marktprijs) : '?', color: C.teal },
                                ].map((s, i) => (
                                  <div key={i} style={{ background: C.subtle, borderRadius: 7, padding: '8px 10px' }}>
                                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 3 }}>{s.label}</div>
                                    <div style={{ fontSize: 12, fontWeight: 600, color: s.color }}>{s.val}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </>
                )}
              </>
            )}
          </div>
        )}

        {/* WATCHLIST TAB */}
        {tab === 'watchlist' && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>⭐ Watchlist</div>
            {watchlist.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 16px', color: C.muted }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>⭐</div>
                <div>Nog geen wagens bewaard. Scan eerst en tik op ☆ om wagens te bewaren.</div>
              </div>
            ) : (
              watchlist.map(l => (
                <div key={l.id} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 14, marginBottom: 10, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <ScoreBadge score={l.analyse.score} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{l.merk} {l.model}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{l.bouwjaar} · {l.km.toLocaleString('nl-BE')} km</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: C.blue, marginTop: 2 }}>{fmt(l.prijs)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.green }}>+{fmt(l.analyse.marge)}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>marge</div>
                    <button onClick={() => setWatchlist(prev => prev.filter(w => w.id !== l.id))}
                      style={{ marginTop: 6, background: C.red + '22', border: `1px solid ${C.red}44`, color: C.red, borderRadius: 6, padding: '4px 8px', fontSize: 11, cursor: 'pointer' }}>
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Bottom scan button */}
      {tab === 'scanner' && (
        <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480, padding: '10px 14px', background: C.bg, borderTop: `1px solid ${C.border}` }}>
          <button onClick={startScan} disabled={scanning}
            style={{ width: '100%', background: scanning ? C.subtle : C.blue, border: 'none', borderRadius: 10, padding: 14, color: '#fff', fontSize: 15, fontWeight: 700, cursor: scanning ? 'not-allowed' : 'pointer' }}>
            {scanning ? `Scannen... ${progress}%` : results.length > 0 ? '🔄 Opnieuw scannen' : '🔍 Scan nu'}
          </button>
        </div>
      )}
    </div>
  );
}
