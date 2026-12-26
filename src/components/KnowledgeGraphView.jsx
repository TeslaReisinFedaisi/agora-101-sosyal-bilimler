import React, { useState, useMemo } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  ARTICLES,
  DISCIPLINES,
  DISCIPLINE_MAP,
  LEVEL_MAP,
} from '../content/index.js';

export default function KnowledgeGraphView({ completed, onOpenArticle }) {
  const [selectedId, setSelectedId] = useState('sosyal-bilimler-nedir');
  const [hoveredId, setHoveredId] = useState(null);
  const [filterDiscipline, setFilterDiscipline] = useState('all');

  // Concentric spiral layout:
  // Center = SB-101, Inner ring = 101s, Mid ring = 201s, Outer ring = 301s, Apex = 401s
  const { nodes, edges } = useMemo(() => {
    const cx = 440;
    const cy = 290;
    const radiusByLevel = { 101: 120, 201: 195, 301: 252, 401: 270 };

    // Assign each discipline an angular sector, keeping 12 o'clock open for concentric ring labels
    const discAngles = {};
    const nonCenterDiscs = DISCIPLINES.filter((d) => d.id !== 'giris');
    nonCenterDiscs.forEach((d, idx) => {
      discAngles[d.id] = (idx / nonCenterDiscs.length) * Math.PI * 2 - Math.PI / 2 + 0.52;
    });
    discAngles.giris = Math.PI / 2;

    const computedNodes = ARTICLES.map((art) => {
      let x = cx;
      let y = cy;

      if (art.id === 'sosyal-bilimler-nedir') {
        x = cx;
        y = cy;
      } else if (art.id === 'disiplinlerarasi-sentez') {
        x = cx + 305;
        y = cy;
      } else {
        const baseAngle = discAngles[art.discipline] ?? 0;
        const siblings = ARTICLES.filter(
          (a) =>
            a.discipline === art.discipline &&
            a.level === art.level &&
            a.id !== 'sosyal-bilimler-nedir' &&
            a.id !== 'disiplinlerarasi-sentez'
        );
        const sIdx = siblings.findIndex((s) => s.id === art.id);
        const jitter = (sIdx - (siblings.length - 1) / 2) * 0.22;
        const levelOffset =
          art.level === 201 ? 0.14 : art.level === 301 ? -0.14 : 0;
        const angle = baseAngle + jitter + levelOffset;
        const r = radiusByLevel[art.level] ?? 160;
        x = cx + Math.cos(angle) * (r * 1.25);
        y = cy + Math.sin(angle) * r;
      }

      return {
        ...art,
        x,
        y,
        color: DISCIPLINE_MAP[art.discipline]?.color || '#1F4E5F',
      };
    });

    const nodeMap = Object.fromEntries(computedNodes.map((n) => [n.id, n]));
    const edgeSet = new Set();
    const computedEdges = [];

    computedNodes.forEach((n) => {
      (n.prerequisites || []).forEach((pid) => {
        if (!nodeMap[pid]) return;
        const key = `${pid}->${n.id}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          computedEdges.push({ from: pid, to: n.id, kind: 'prereq' });
        }
      });
      (n.relatedArticles || []).forEach((rid) => {
        if (!nodeMap[rid]) return;
        const sortedKey = [n.id, rid].sort().join('--');
        if (!edgeSet.has(sortedKey)) {
          edgeSet.add(sortedKey);
          computedEdges.push({ from: n.id, to: rid, kind: 'related' });
        }
      });
    });

    return { nodes: computedNodes, edges: computedEdges };
  }, []);

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const focusId = hoveredId || selectedId;
  const selectedNode = nodeMap[selectedId] || nodes[0];

  const connectedToFocus = useMemo(() => {
    const set = new Set([focusId]);
    edges.forEach((e) => {
      if (e.from === focusId) set.add(e.to);
      if (e.to === focusId) set.add(e.from);
    });
    return set;
  }, [focusId, edges]);

  return (
    <div className="page-container">
      <header className="page-header">
        <span className="page-eyebrow">Disiplinlerarası Bilgi Ağı</span>
        <h1>Kavram ve Ders İlişki Haritası</h1>
        <p>
          Merkezde <strong>SB-101</strong> yer alır; dış halkalara doğru açıldıkça disiplinler
          derinleşir (101 → 201 → 301 → 401). Bir düğüme tıklayarak önkoşullarını ve disiplinlerarası
          bağlantılarını inceleyin.
        </p>

        <div className="filter-bar">
          <button
            type="button"
            className={`filter-pill ${filterDiscipline === 'all' ? 'active' : ''}`}
            onClick={() => setFilterDiscipline('all')}
          >
            Tüm Disiplinler
          </button>
          {DISCIPLINES.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`filter-pill ${filterDiscipline === d.id ? 'active' : ''}`}
              onClick={() => setFilterDiscipline(d.id)}
            >
              <span className="tree-dot" style={{ backgroundColor: d.color }} />
              {d.shortName}
            </button>
          ))}
        </div>
      </header>

      <div className="graph-layout">
        <div className="graph-canvas-card">
          <svg viewBox="0 0 880 580" className="knowledge-svg" role="img" aria-label="Sosyal bilimler bilgi ağı">
            {/* Concentric guide rings */}
            <ellipse cx="440" cy="290" rx="150" ry="120" className="guide-ring" />
            <ellipse cx="440" cy="290" rx="244" ry="195" className="guide-ring" />
            <ellipse cx="440" cy="290" rx="315" ry="252" className="guide-ring" />
            <text x="440" y="164" className="ring-label">101 Temeller</text>
            <text x="340" y="108" className="ring-label">201 Yapı & Yöntem</text>
            <text x="340" y="44" className="ring-label">301 Kuramlar & 401 Sentez</text>

            {/* Edges */}
            {edges.map((e, i) => {
              const a = nodeMap[e.from];
              const b = nodeMap[e.to];
              if (!a || !b) return null;
              const isHighlighted = e.from === focusId || e.to === focusId;
              const dimmedByFilter =
                filterDiscipline !== 'all' &&
                a.discipline !== filterDiscipline &&
                b.discipline !== filterDiscipline;
              return (
                <line
                  key={i}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={`graph-edge ${e.kind} ${isHighlighted ? 'highlighted' : ''} ${
                    dimmedByFilter ? 'dimmed' : ''
                  }`}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              const isSelected = n.id === selectedId;
              const isConnected = connectedToFocus.has(n.id);
              const isDone = completed.includes(n.id);
              const matchesFilter =
                filterDiscipline === 'all' || n.discipline === filterDiscipline;
              const r = n.id === 'sosyal-bilimler-nedir' ? 26 : n.level === 401 ? 24 : 20;

              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x}, ${n.y})`}
                  className={`graph-node ${isSelected ? 'selected' : ''} ${
                    !isConnected || !matchesFilter ? 'faded' : ''
                  }`}
                  onClick={() => setSelectedId(n.id)}
                  onMouseEnter={() => setHoveredId(n.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {isSelected && <circle r={r + 7} className="node-halo" stroke={n.color} />}
                  <circle
                    r={r}
                    fill={n.color}
                    stroke={isDone ? '#38A169' : 'var(--bg-card)'}
                    strokeWidth={isDone ? 3.5 : 2.5}
                  />
                  <text y="4" textAnchor="middle" className="node-code">
                    {n.courseCode}
                  </text>
                  <text y={r + 15} textAnchor="middle" className="node-title">
                    {n.title.length > 26 ? `${n.title.slice(0, 24)}…` : n.title}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="graph-legend">
            <span><i className="legend-line solid" /> Önkoşul bağlantısı</span>
            <span><i className="legend-line dashed" /> Disiplinlerarası wiki bağı</span>
            <span><i className="legend-dot done" /> Tamamlanan ders</span>
          </div>
        </div>

        {/* Inspector Panel */}
        <aside className="graph-inspector">
          <span
            className="level-badge"
            style={{
              color: LEVEL_MAP[selectedNode.level]?.color,
              backgroundColor: LEVEL_MAP[selectedNode.level]?.badgeBg,
            }}
          >
            {selectedNode.courseCode} · {LEVEL_MAP[selectedNode.level]?.shortLabel}
          </span>
          <h2>{selectedNode.title}</h2>
          <p className="inspector-disc" style={{ color: selectedNode.color }}>
            {DISCIPLINE_MAP[selectedNode.discipline]?.name}
          </p>
          <p className="inspector-summary">{selectedNode.summary}</p>

          {completed.includes(selectedNode.id) && (
            <div className="inspector-done">
              <CheckCircle2 size={15} /> Bu dersi tamamladınız
            </div>
          )}

          <button
            type="button"
            className="btn-primary full-width"
            onClick={() => onOpenArticle(selectedNode.id)}
          >
            <span>Dersi Okuma Odasında Aç</span>
            <ArrowRight size={16} />
          </button>

          {selectedNode.prerequisites?.length > 0 && (
            <div className="inspector-group">
              <h4>Önkoşullar</h4>
              <div className="inspector-chips">
                {selectedNode.prerequisites.map((pid) => {
                  const p = nodeMap[pid];
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      className="inspector-chip"
                      onClick={() => setSelectedId(pid)}
                    >
                      {p.courseCode} · {p.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {selectedNode.relatedArticles?.length > 0 && (
            <div className="inspector-group">
              <h4>Bağlı Maddeler</h4>
              <div className="inspector-chips">
                {selectedNode.relatedArticles.map((rid) => {
                  const r = nodeMap[rid];
                  if (!r) return null;
                  return (
                    <button
                      key={rid}
                      type="button"
                      className="inspector-chip"
                      onClick={() => setSelectedId(rid)}
                    >
                      {r.courseCode} · {r.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
