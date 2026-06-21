"use client";
import { useState, useCallback } from 'react';

const C = {
  obs: '#0A0A0B',
  carbon: '#111114',
  graph: '#1C1C21',
  steel: '#2A2A32',
  mist: '#3D3D4A',
  smoke: '#6B6B7A',
  gold: '#C9A96E',
  goldL: '#E2C98A',
  goldD: '#8B6F3E',
  white: '#FAFAF8',
  rose: '#C4736A',
  violet: '#7B6FE2',
  ok: '#4CAF7D',
  err: '#E05252',
  warn: '#E0A552',
};

const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth}
    body{background:#0A0A0B;color:#FAFAF8;font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased}
    .d{font-family:'Cormorant Garamond',serif}
    ::-webkit-scrollbar{width:3px;height:3px}
    ::-webkit-scrollbar-thumb{background:#C9A96E33;border-radius:2px}
    input,select,textarea,button{font-family:inherit}
    @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.96)}to{opacity:1;transform:scale(1)}}
    @keyframes shimmer{0%,100%{opacity:0.07}50%{opacity:0.16}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes notifIn{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes progGrow{from{width:0}}
    .spin{animation:spin 0.8s linear infinite}
    .fadeUp{animation:fadeUp 0.4s ease both}

    .btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;border:none;outline:none;transition:all 0.2s;border-radius:2px;font-weight:500;letter-spacing:0.06em;text-transform:uppercase;font-size:12px;font-family:inherit}
    .btn-gold{background:linear-gradient(135deg,#C9A96E,#E2C98A);color:#0A0A0B;padding:11px 26px;font-weight:700}
    .btn-gold:hover{transform:translateY(-1px);box-shadow:0 8px 24px #C9A96E28;filter:brightness(1.06)}
    .btn-gold:disabled{opacity:0.35;cursor:not-allowed;transform:none;box-shadow:none}
    .btn-outline{background:transparent;color:#C9A96E;border:1px solid #C9A96E44;padding:10px 26px}
    .btn-outline:hover{border-color:#C9A96E;background:#C9A96E0D}
    .btn-ghost{background:transparent;color:#6B6B7A;border:1px solid #2A2A3244;padding:8px 16px;font-size:11px}
    .btn-ghost:hover{color:#FAFAF8;border-color:#3D3D4A;background:#1C1C21}
    .btn-danger{background:transparent;color:#E05252;border:1px solid #E0525233;padding:7px 13px;font-size:11px}
    .btn-danger:hover{background:#E0525211;border-color:#E05252}
    .btn-sm{padding:7px 14px!important;font-size:11px!important}

    .inp{background:#1C1C21;border:1px solid #2A2A3255;color:#FAFAF8;padding:11px 14px;font-size:13px;border-radius:3px;width:100%;outline:none;transition:border-color 0.2s}
    .inp:focus{border-color:#C9A96E55}
    .inp::placeholder{color:#2A2A32}
    select.inp{cursor:pointer}
    .lbl{font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#C9A96E;margin-bottom:5px;display:block}

    .card{background:#111114;border:1px solid #2A2A3222;border-radius:4px;transition:border-color 0.2s}
    .card-h:hover{border-color:#C9A96E28;transform:translateY(-2px);cursor:pointer}
    .stat{background:linear-gradient(135deg,#111114,#1C1C21);border:1px solid #2A2A3233;border-radius:4px;padding:20px;transition:all 0.3s}
    .stat:hover{border-color:#C9A96E28;transform:translateY(-2px)}

    .nav-link{display:flex;align-items:center;gap:10px;padding:9px 13px;color:#3D3D4A;font-size:12px;font-weight:500;letter-spacing:0.05em;text-transform:uppercase;cursor:pointer;border-radius:3px;transition:all 0.15s;border:none;background:none;width:100%;text-align:left}
    .nav-link:hover{color:#FAFAF8;background:#1C1C21}
    .nav-link.on{color:#C9A96E;background:#C9A96E0D;border-left:2px solid #C9A96E;padding-left:11px}

    .tag{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:2px;font-size:10px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase}
    .tg{background:#C9A96E20;color:#C9A96E}
    .tgr{background:#4CAF7D20;color:#4CAF7D}
    .tge{background:#E0525220;color:#E05252}
    .tgb{background:#7B6FE220;color:#7B6FE2}
    .tgm{background:#2A2A3244;color:#6B6B7A}
    .tgw{background:#E0A55220;color:#E0A552}

    .gitem{position:relative;overflow:hidden;border-radius:3px;cursor:pointer;background:#1C1C21}
    .gitem img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.5s}
    .gitem:hover img{transform:scale(1.05)}
    .ghov{position:absolute;inset:0;opacity:0;transition:opacity 0.25s;background:linear-gradient(to top,#0A0A0BDD,transparent 55%);display:flex;flex-direction:column;justify-content:flex-end;padding:12px}
    .gitem:hover .ghov{opacity:1}
    .wm{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:3;display:flex;align-items:center;justify-content:center}
    .wmt{font-family:'Cormorant Garamond',serif;font-size:13px;font-weight:300;letter-spacing:0.22em;color:white;opacity:0.13;animation:shimmer 4s ease infinite;white-space:nowrap;transform:rotate(-32deg) scale(1.5);text-shadow:0 1px 4px #00000088}
    .selc{position:absolute;top:9px;right:9px;width:25px;height:25px;border-radius:50%;border:2px solid rgba(255,255,255,0.6);background:transparent;display:flex;align-items:center;justify-content:center;transition:all 0.2s;z-index:4;pointer-events:none}
    .selc.on{background:#C9A96E;border-color:#C9A96E}

    .modal-bg{position:fixed;inset:0;background:#0A0A0BDD;z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn 0.2s ease}
    .modal-box{background:#111114;border:1px solid #2A2A3244;border-radius:6px;animation:scaleIn 0.22s ease;width:100%;max-height:92vh;overflow-y:auto}
    .pt{height:3px;background:#2A2A32;border-radius:2px;overflow:hidden}
    .pf{height:100%;background:linear-gradient(90deg,#C9A96E,#E2C98A);border-radius:2px;transition:width 0.4s}
    .notif{position:fixed;bottom:22px;right:22px;background:#1C1C21;border:1px solid #C9A96E33;border-radius:4px;padding:13px 17px;z-index:999;animation:notifIn 0.3s ease;max-width:340px;display:flex;align-items:center;gap:11px;box-shadow:0 16px 40px #00000055}
    .trow{display:grid;align-items:center;gap:14px;padding:12px 18px;border-bottom:1px solid #2A2A3211;transition:background 0.15s}
    .trow:last-child{border-bottom:none}
    .trow:hover{background:#1C1C2144}
    .upsell{background:linear-gradient(135deg,#C9A96E0D,#C9A96E1A);border:1px solid #C9A96E33;border-radius:4px;padding:12px 16px;display:flex;align-items:center;gap:11px}
    .plan-card{border-radius:5px;padding:26px;border:1px solid #2A2A3233;background:#111114;transition:all 0.3s}
    .plan-card:hover{transform:translateY(-3px)}
    .plan-card.feat{border-color:#C9A96E}
    @media(max-width:900px){.hide-desk{display:none!important}}
  `}</style>
);

// Icons
const I = ({ n, s = 16, c = 'currentColor', fill = 'none' }) => {
  const p = {
    home: (
      <>
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="7" r="4" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85" />
      </>
    ),
    bag: (
      <>
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </>
    ),
    box: (
      <>
        <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </>
    ),
    tag: (
      <>
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </>
    ),
    bar: (
      <>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </>
    ),
    cog: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    plus: (
      <>
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </>
    ),
    up: (
      <>
        <polyline points="16 16 12 12 8 16" />
        <line x1="12" y1="12" x2="12" y2="21" />
        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
      </>
    ),
    dl: (
      <>
        <polyline points="8 17 12 21 16 17" />
        <line x1="12" y1="12" x2="12" y2="21" />
        <path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.9" />
      </>
    ),
    chk: (
      <>
        <polyline points="20 6 9 17 4 12" />
      </>
    ),
    x: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    eye: (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    heart: (
      <>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </>
    ),
    cam: (
      <>
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
    vid: (
      <>
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </>
    ),
    zap: (
      <>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </>
    ),
    star: (
      <>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </>
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </>
    ),
    wa: (
      <>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </>
    ),
    spark: (
      <>
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </>
    ),
    print: (
      <>
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </>
    ),
    coupon: (
      <>
        <path d="M21 5H3a2 2 0 0 0-2 2v3a2 2 0 0 0 0 4v3c0 1.1.9 2 2 2h18a2 2 0 0 0 2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 0-2-2z" />
        <line x1="9" y1="9" x2="15" y2="15" />
        <line x1="9" y1="15" x2="15" y2="9" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </>
    ),
    menu: (
      <>
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    ),
    link: (
      <>
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    ),
    pix: (
      <>
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </>
    ),
    refresh: (
      <>
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
      </>
    ),
    img: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </>
    ),
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14H6L5 6" />
        <path d="M10 11v6M14 11v6" />
        <path d="M9 6V4h6v2" />
      </>
    ),
    edit: (
      <>
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </>
    ),
    dup: (
      <>
        <rect x="1" y="9" width="13" height="13" rx="2" />
        <path d="M5 5V3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2" />
      </>
    ),
    crown: (
      <>
        <path d="M2 20h20M5 20V10l7-7 7 7v10" />
      </>
    ),
    play: (
      <>
        <polygon points="5 3 19 12 5 21 5 3" />
      </>
    ),
    chevL: (
      <>
        <polyline points="15 18 9 12 15 6" />
      </>
    ),
    ai: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </>
    ),
    album: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </>
    ),
    filter: (
      <>
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
  };
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={c}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {p[n]}
    </svg>
  );
};

// Data
const PHOTOS = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  type: 'photo',
  thumb: `https://picsum.photos/seed/${i + 50}/400/300`,
  src: `https://picsum.photos/seed/${i + 50}/1200/800`,
  name: `IMG_${String(i + 1).padStart(4, '0')}.jpg`,
  size: `${(Math.random() * 7 + 2).toFixed(1)} MB`,
  price: [29.9, 29.9, 29.9, 39.9, 49.9][i % 5],
}));
const VIDEOS = Array.from({ length: 5 }, (_, i) => ({
  id: 100 + i,
  type: 'video',
  thumb: `https://picsum.photos/seed/${i + 300}/640/360`,
  name: `VIDEO_${String(i + 1).padStart(3, '0')}.mp4`,
  size: `${(Math.random() * 400 + 80).toFixed(0)} MB`,
  duration: `${Math.floor(Math.random() * 3 + 1)}:${String(
    Math.floor(Math.random() * 59)
  ).padStart(2, '0')}`,
  price: 89.9,
}));
const CLIENTS = [
  {
    id: 1,
    name: 'Ana Carolina Silva',
    email: 'ana@email.com',
    phone: '(15) 9 9123-4567',
    galleries: 3,
    spent: 1890,
    tag: 'VIP',
    joined: 'Jan 2025',
  },
  {
    id: 2,
    name: 'Família Rodrigues',
    email: 'rodrigues@email.com',
    phone: '(15) 9 8765-4321',
    galleries: 1,
    spent: 450,
    tag: 'Família',
    joined: 'Mar 2025',
  },
  {
    id: 3,
    name: 'Beatriz Mendonça',
    email: 'bea@email.com',
    phone: '(15) 9 7654-3210',
    galleries: 4,
    spent: 2340,
    tag: 'VIP',
    joined: 'Nov 2024',
  },
  {
    id: 4,
    name: 'Lima & Costa Casamento',
    email: 'lima@email.com',
    phone: '(15) 9 6543-2109',
    galleries: 1,
    spent: 2800,
    tag: 'Casamento',
    joined: 'Abr 2025',
  },
  {
    id: 5,
    name: 'Mariana Souza',
    email: 'mari@email.com',
    phone: '(15) 9 5432-1098',
    galleries: 2,
    spent: 680,
    tag: 'Novo',
    joined: 'Mai 2025',
  },
];
const GALLERIES = [
  {
    id: 1,
    name: 'Ensaio Ana Carolina',
    client: 'Ana Carolina Silva',
    date: '12/06/2025',
    photos: 47,
    videos: 2,
    status: 'Ativa',
    cat: 'Ensaio Feminino',
    cover: 'https://picsum.photos/seed/401/600/400',
    views: 128,
    sales: 3,
  },
  {
    id: 2,
    name: 'Casamento Lima & Costa',
    client: 'Lima & Costa',
    date: '10/06/2025',
    photos: 312,
    videos: 8,
    status: 'Ativa',
    cat: 'Casamento',
    cover: 'https://picsum.photos/seed/402/600/400',
    views: 89,
    sales: 1,
  },
  {
    id: 3,
    name: 'Família Rodrigues',
    client: 'Família Rodrigues',
    date: '05/06/2025',
    photos: 68,
    videos: 1,
    status: 'Expirada',
    cat: 'Família',
    cover: 'https://picsum.photos/seed/403/600/400',
    views: 44,
    sales: 1,
  },
  {
    id: 4,
    name: 'Gestante Beatriz',
    client: 'Beatriz Mendonça',
    date: '01/06/2025',
    photos: 89,
    videos: 3,
    status: 'Ativa',
    cat: 'Gestante',
    cover: 'https://picsum.photos/seed/404/600/400',
    views: 203,
    sales: 2,
  },
  {
    id: 5,
    name: 'Formatura Turma 2025',
    client: 'Escola Nova Era',
    date: '28/05/2025',
    photos: 240,
    videos: 5,
    status: 'Ativa',
    cat: 'Formatura',
    cover: 'https://picsum.photos/seed/405/600/400',
    views: 512,
    sales: 18,
  },
  {
    id: 6,
    name: 'Evento Corporativo',
    client: 'TechCo Brasil',
    date: '20/05/2025',
    photos: 133,
    videos: 4,
    status: 'Arquivada',
    cat: 'Corporativo',
    cover: 'https://picsum.photos/seed/406/600/400',
    views: 67,
    sales: 0,
  },
];
const ORDERS = [
  {
    id: '#2501',
    client: 'Ana Carolina Silva',
    date: '12/06/2025',
    value: 450,
    items: 10,
    status: 'Aprovado',
    method: 'PIX',
  },
  {
    id: '#2502',
    client: 'Família Rodrigues',
    date: '11/06/2025',
    value: 890,
    items: 3,
    status: 'Aprovado',
    method: 'Cartão',
  },
  {
    id: '#2503',
    client: 'Beatriz Mendonça',
    date: '10/06/2025',
    value: 299.9,
    items: 20,
    status: 'Pendente',
    method: 'PIX',
  },
  {
    id: '#2504',
    client: 'Lima & Costa',
    date: '09/06/2025',
    value: 2800,
    items: 'Completo',
    status: 'Aprovado',
    method: 'Cartão',
  },
  {
    id: '#2505',
    client: 'Mariana Souza',
    date: '08/06/2025',
    value: 149.9,
    items: 5,
    status: 'Cancelado',
    method: 'PIX',
  },
  {
    id: '#2506',
    client: 'Pedro Alves',
    date: '07/06/2025',
    value: 599,
    items: 'Premium',
    status: 'Aprovado',
    method: 'MP',
  },
];
const PKGS = [
  {
    id: 1,
    name: 'Foto Avulsa',
    price: 29.9,
    desc: '1 foto selecionada',
    type: 'foto',
    hot: false,
  },
  {
    id: 2,
    name: 'Pacote 5 Fotos',
    price: 120,
    desc: '5 fotos à sua escolha',
    type: 'foto',
    hot: false,
  },
  {
    id: 3,
    name: 'Pacote 10 Fotos',
    price: 199,
    desc: '10 fotos premium',
    type: 'foto',
    hot: true,
  },
  {
    id: 4,
    name: 'Pacote 20 Fotos',
    price: 349,
    desc: '20 fotos selecionadas',
    type: 'foto',
    hot: false,
  },
  {
    id: 5,
    name: 'Vídeo Avulso',
    price: 89.9,
    desc: '1 vídeo selecionado',
    type: 'video',
    hot: false,
  },
  {
    id: 6,
    name: 'Pacote 3 Vídeos',
    price: 229,
    desc: '3 vídeos à escolha',
    type: 'video',
    hot: false,
  },
  {
    id: 7,
    name: 'Pacote Premium',
    price: 599,
    desc: '20 fotos + 3 vídeos',
    type: 'misto',
    hot: true,
  },
  {
    id: 8,
    name: 'Coleção Completa',
    price: 999,
    desc: 'Todas as fotos e vídeos',
    type: 'completo',
    hot: false,
  },
];

// Helpers
const Av = ({ name, size = 36 }) => {
  const ini = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `${C.gold}28`,
        border: `1px solid ${C.gold}22`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.34,
        fontWeight: 700,
        color: C.gold,
        flexShrink: 0,
      }}
    >
      {ini}
    </div>
  );
};
const StTag = ({ s }) => {
  const m = {
    Aprovado: 'tgr',
    Pendente: 'tg',
    Cancelado: 'tge',
    Ativa: 'tgr',
    Expirada: 'tge',
    Arquivada: 'tgm',
  };
  return <span className={`tag ${m[s] || 'tgm'}`}>{s}</span>;
};
const useNotif = () => {
  const [n, setN] = useState(null);
  const show = useCallback((msg) => {
    setN(msg);
    setTimeout(() => setN(null), 3200);
  }, []);
  return [n, show];
};

// Sidebar
const Sidebar = ({ active, onNav, open, onClose }) => {
  const nav = [
    { id: 'dash', icon: 'home', label: 'Dashboard' },
    { id: 'galleries', icon: 'grid', label: 'Galerias' },
    { id: 'clients', icon: 'users', label: 'Clientes' },
    { id: 'orders', icon: 'bag', label: 'Pedidos' },
    { id: 'packages', icon: 'box', label: 'Pacotes' },
    { id: 'products', icon: 'print', label: 'Prod. Físicos' },
    { id: 'marketing', icon: 'tag', label: 'Marketing' },
    { id: 'reports', icon: 'bar', label: 'Relatórios' },
    { id: 'ai', icon: 'spark', label: 'IA' },
    { id: 'saas', icon: 'crown', label: 'Planos SaaS' },
    { id: 'settings', icon: 'cog', label: 'Configurações' },
  ];
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: '#0A0A0BAA',
            zIndex: 89,
          }}
        />
      )}
      <div
        style={{
          width: 220,
          minHeight: '100vh',
          background: C.carbon,
          borderRight: `1px solid ${C.steel}22`,
          display: 'flex',
          flexDirection: 'column',
          position: open ? 'fixed' : 'sticky',
          left: open ? 0 : 'auto',
          top: 0,
          zIndex: open ? 90 : 1,
          transform:
            !open && window.innerWidth < 900 ? 'translateX(-100%)' : 'none',
          transition: 'transform 0.3s ease',
        }}
      >
        <div
          style={{
            padding: '20px 16px 16px',
            borderBottom: `1px solid ${C.steel}18`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                background: `linear-gradient(135deg,${C.gold},${C.goldL})`,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <I n="cam" s={15} c={C.obs} />
            </div>
            <div>
              <div
                className="d"
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: C.white,
                  letterSpacing: '0.04em',
                }}
              >
                Studio M
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: C.goldD,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                Fotografia
              </div>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
          {nav.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${active === item.id ? 'on' : ''}`}
              onClick={() => {
                onNav(item.id);
                if (onClose) onClose();
              }}
            >
              <I
                n={item.icon}
                s={13}
                c={active === item.id ? C.gold : C.mist}
              />
              {item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: '10px 12px 16px' }}>
          <div
            style={{
              background: `${C.gold}0D`,
              border: `1px solid ${C.gold}22`,
              borderRadius: 4,
              padding: '10px 12px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 6,
              }}
            >
              <I n="zap" s={11} c={C.gold} />
              <span
                style={{
                  fontSize: 10,
                  color: C.gold,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                Premium
              </span>
            </div>
            <div style={{ fontSize: 10, color: C.mist, marginBottom: 5 }}>
              8 GB / 50 GB usados
            </div>
            <div className="pt">
              <div
                className="pf"
                style={{ width: '16%', animation: 'progGrow 1.2s ease' }}
              />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 10,
              padding: '6px 2px',
            }}
          >
            <Av name="Studio M" size={26} />
            <div>
              <div style={{ fontSize: 11, color: C.white, fontWeight: 500 }}>
                Studio M
              </div>
              <div style={{ fontSize: 10, color: C.smoke }}>
                m.studio.fotos@gmail.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// Dashboard
const Dashboard = ({ onNav, showNotif }) => {
  const stats = [
    {
      label: 'Faturamento Mensal',
      value: 'R$ 12.480',
      sub: '+18% vs mai',
      icon: 'bar',
      pos: true,
    },
    {
      label: 'Galerias Ativas',
      value: '23',
      sub: '+3 esta semana',
      icon: 'grid',
      pos: true,
    },
    {
      label: 'Clientes',
      value: '148',
      sub: '+12 este mês',
      icon: 'users',
      pos: true,
    },
    { label: 'Conversão', value: '67%', sub: '+5 pts', icon: 'zap', pos: true },
    {
      label: 'Ticket Médio',
      value: 'R$ 347',
      sub: '+R$42',
      icon: 'tag',
      pos: true,
    },
    {
      label: 'Downloads',
      value: '1.204',
      sub: 'este mês',
      icon: 'dl',
      pos: null,
    },
  ];
  const bars = [
    { m: 'Jan', v: 4200 },
    { m: 'Fev', v: 5800 },
    { m: 'Mar', v: 7200 },
    { m: 'Abr', v: 8900 },
    { m: 'Mai', v: 10400 },
    { m: 'Jun', v: 12480 },
  ];
  const maxV = Math.max(...bars.map((b) => b.v));
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h2
            className="d"
            style={{ fontSize: 26, fontWeight: 400, color: C.white }}
          >
            Bom dia, Studio M 👋
          </h2>
          <p style={{ fontSize: 12, color: C.smoke, marginTop: 3 }}>
            Junho 2025 · Plano Premium · (15) 9 9807-6359
          </p>
        </div>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => onNav('galleries')}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <I n="plus" s={12} c={C.gold} /> Nova Galeria
        </button>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(185px,1fr))',
          gap: 13,
          marginBottom: 22,
        }}
      >
        {stats.map((s, i) => (
          <div key={i} className="stat">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 13,
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  background: `${C.gold}12`,
                  borderRadius: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <I n={s.icon} s={13} c={C.gold} />
              </div>
              {s.pos !== null && (
                <span
                  style={{
                    fontSize: 10,
                    color: s.pos ? C.ok : C.err,
                    fontWeight: 600,
                  }}
                >
                  {s.pos ? '▲' : '▼'} {s.sub}
                </span>
              )}
            </div>
            <div
              className="d"
              style={{
                fontSize: 25,
                fontWeight: 300,
                color: C.white,
                marginBottom: 2,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: 10,
                color: C.smoke,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {s.label}
            </div>
            {s.pos === null && (
              <div style={{ fontSize: 10, color: C.mist, marginTop: 1 }}>
                {s.sub}
              </div>
            )}
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 18,
          marginBottom: 18,
        }}
      >
        <div className="card" style={{ padding: '20px 22px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 18,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 10,
                  color: C.smoke,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 3,
                }}
              >
                Faturamento 2025
              </div>
              <div className="d" style={{ fontSize: 22, color: C.gold }}>
                R$ 48.980
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: C.smoke }}>Crescimento</div>
              <div style={{ fontSize: 14, color: C.ok, fontWeight: 700 }}>
                ▲ 197%
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 7,
              height: 110,
            }}
          >
            {bars.map((b, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <div
                  style={{
                    fontSize: 8,
                    color: i === bars.length - 1 ? C.gold : C.smoke,
                  }}
                >
                  {i === bars.length - 1 ? `${(b.v / 1000).toFixed(1)}k` : ''}
                </div>
                <div
                  style={{
                    width: '100%',
                    height: `${(b.v / maxV) * 100}%`,
                    minHeight: 4,
                    background:
                      i === bars.length - 1
                        ? `linear-gradient(to top,${C.gold},${C.goldL})`
                        : `${C.gold}25`,
                    borderRadius: '2px 2px 0 0',
                  }}
                />
                <div style={{ fontSize: 9, color: C.smoke }}>{b.m}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: '18px 20px' }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 14,
            }}
          >
            Ações Rápidas
          </div>
          {[
            {
              label: 'Nova galeria',
              icon: 'grid',
              a: () => onNav('galleries'),
            },
            { label: 'Novo cliente', icon: 'users', a: () => onNav('clients') },
            { label: 'Ver pedidos', icon: 'bag', a: () => onNav('orders') },
            { label: 'Insights IA', icon: 'spark', a: () => onNav('ai') },
          ].map((a) => (
            <button
              key={a.label}
              onClick={a.a}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                background: 'none',
                border: `1px solid ${C.steel}33`,
                borderRadius: 3,
                padding: '9px 11px',
                color: C.white,
                fontSize: 12,
                cursor: 'pointer',
                width: '100%',
                marginBottom: 7,
                transition: 'all 0.2s',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${C.gold}44`;
                e.currentTarget.style.background = `${C.gold}08`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${C.steel}33`;
                e.currentTarget.style.background = 'none';
              }}
            >
              <I n={a.icon} s={13} c={C.gold} />
              {a.label}
            </button>
          ))}
        </div>
      </div>
      <div className="card" style={{ padding: '18px 22px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            Pedidos Recentes
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => onNav('orders')}
          >
            Ver todos →
          </button>
        </div>
        {ORDERS.slice(0, 5).map((o) => (
          <div
            key={o.id}
            className="trow"
            style={{ gridTemplateColumns: '80px 1fr 85px 100px 90px' }}
          >
            <div style={{ fontSize: 12, color: C.gold, fontWeight: 700 }}>
              {o.id}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Av name={o.client} size={26} />
              <div>
                <div style={{ fontSize: 12, color: C.white, fontWeight: 500 }}>
                  {o.client.split(' ').slice(0, 2).join(' ')}
                </div>
                <div style={{ fontSize: 10, color: C.smoke }}>
                  {o.date} · {o.method}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.white }}>
              R$ {Number(o.value).toLocaleString()}
            </div>
            <div style={{ fontSize: 11, color: C.smoke }}>
              {typeof o.items === 'number' ? `${o.items} arq.` : o.items}
            </div>
            <StTag s={o.status} />
          </div>
        ))}
      </div>
    </div>
  );
};

const GalleriesView = ({ onOpen, showNotif }) => {
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('Todas');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    name: '',
    client: '',
    cat: 'Ensaio Feminino',
    password: '',
  });
  const cats = [
    'Todas',
    'Ensaio Feminino',
    'Casamento',
    'Gestante',
    'Família',
    'Formatura',
    'Corporativo',
  ];
  const filtered = GALLERIES.filter(
    (g) =>
      (filter === 'Todas' || g.cat === filter) &&
      (g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.client.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 22,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h2
            className="d"
            style={{ fontSize: 26, fontWeight: 400, color: C.white }}
          >
            Galerias
          </h2>
          <p style={{ fontSize: 12, color: C.smoke }}>
            {GALLERIES.length} galerias ·{' '}
            {GALLERIES.filter((g) => g.status === 'Ativa').length} ativas
          </p>
        </div>
        <button className="btn btn-gold" onClick={() => setShowCreate(true)}>
          <I n="plus" s={13} c={C.obs} /> Nova Galeria
        </button>
      </div>
      <div
        style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}
      >
        <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
          <input
            className="inp"
            placeholder="Buscar galeria ou cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 34 }}
          />
          <div
            style={{
              position: 'absolute',
              left: 11,
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
            }}
          >
            <I n="search" s={13} c={C.mist} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {cats.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '7px 13px',
                fontSize: 11,
                borderRadius: 2,
                cursor: 'pointer',
                border: 'none',
                background: filter === cat ? C.gold : `${C.steel}44`,
                color: filter === cat ? C.obs : C.smoke,
                fontWeight: filter === cat ? 700 : 400,
                transition: 'all 0.15s',
                fontFamily: 'inherit',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(265px,1fr))',
          gap: 16,
        }}
      >
        {filtered.map((g) => (
          <div
            key={g.id}
            className="card card-h"
            onClick={() => onOpen(g)}
            style={{ overflow: 'hidden', transition: 'all 0.25s' }}
          >
            <div
              style={{ height: 170, position: 'relative', overflow: 'hidden' }}
            >
              <img
                src={g.cover}
                alt={g.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.68)',
                  transition: 'transform 0.5s',
                }}
              />
              <div style={{ position: 'absolute', top: 10, left: 10 }}>
                <span className="tag tgm" style={{ fontSize: 9 }}>
                  {g.cat}
                </span>
              </div>
              <div style={{ position: 'absolute', top: 10, right: 10 }}>
                <StTag s={g.status} />
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top,#0A0A0BEE,transparent)',
                  padding: '18px 13px 10px',
                }}
              >
                <div
                  className="d"
                  style={{ fontSize: 16, color: C.white, fontWeight: 400 }}
                >
                  {g.name}
                </div>
                <div style={{ fontSize: 11, color: '#FAFAF8AA', marginTop: 2 }}>
                  {g.client}
                </div>
              </div>
            </div>
            <div style={{ padding: '12px 13px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 9,
                }}
              >
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ fontSize: 11, color: C.smoke }}>
                    <I n="img" s={10} c={C.mist} /> {g.photos}
                  </span>
                  <span style={{ fontSize: 11, color: C.smoke }}>
                    <I n="vid" s={10} c={C.mist} /> {g.videos}
                  </span>
                  <span style={{ fontSize: 11, color: C.smoke }}>
                    <I n="eye" s={10} c={C.mist} /> {g.views}
                  </span>
                </div>
                <div style={{ fontSize: 10, color: C.smoke }}>{g.date}</div>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ flex: 1 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen(g);
                  }}
                >
                  Abrir
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNotif('Link copiado!');
                  }}
                >
                  <I n="link" s={11} />
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <I n="wa" s={11} />
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <I n="dup" s={11} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showCreate && (
        <div className="modal-bg" onClick={() => setShowCreate(false)}>
          <div
            className="modal-box"
            style={{ maxWidth: 450, padding: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 22,
              }}
            >
              <h3
                className="d"
                style={{ fontSize: 22, fontWeight: 400, color: C.white }}
              >
                Nova Galeria
              </h3>
              <button
                className="btn btn-ghost"
                style={{
                  width: 28,
                  height: 28,
                  padding: 0,
                  borderRadius: '50%',
                }}
                onClick={() => setShowCreate(false)}
              >
                <I n="x" s={13} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <div>
                <label className="lbl">Nome</label>
                <input
                  className="inp"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Ex: Ensaio Ana Carolina"
                />
              </div>
              <div>
                <label className="lbl">Senha de acesso</label>
                <input
                  className="inp"
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  placeholder="Deixe vazio para galeria pública"
                />
              </div>
              <div>
                <label className="lbl">Cliente</label>
                <select
                  className="inp"
                  value={form.client}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, client: e.target.value }))
                  }
                >
                  <option value="">Selecionar...</option>
                  {CLIENTS.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="lbl">Categoria</label>
                <select
                  className="inp"
                  value={form.cat}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, cat: e.target.value }))
                  }
                >
                  {[
                    'Ensaio Feminino',
                    'Ensaio Infantil',
                    'Casamento',
                    'Gestante',
                    'Família',
                    'Formatura',
                    'Corporativo',
                    'Reels',
                    'Drone',
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="lbl">Expiração</label>
                <input className="inp" type="date" />
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                <button
                  className="btn btn-ghost"
                  style={{ flex: 1 }}
                  onClick={() => setShowCreate(false)}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-gold"
                  style={{ flex: 2 }}
                  onClick={() => {
                    setShowCreate(false);
                    showNotif('Galeria criada!');
                  }}
                >
                  Criar Galeria
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const GalleryDetail = ({ gallery, onBack, showNotif }) => {
  const [tab, setTab] = useState('fotos');
  const [uploading, setUploading] = useState(false);
  const [prog, setProg] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [sel, setSel] = useState(new Set());

  const startUpload = () => {
    setUploading(true);
    setProg(0);
    const iv = setInterval(
      () =>
        setProg((p) => {
          if (p >= 100) {
            clearInterval(iv);
            setUploading(false);
            showNotif('12 arquivos enviados!');
            return 100;
          }
          return p + 2;
        }),
      60
    );
  };
  const toggleSel = (id) =>
    setSel((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <div style={{ animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          padding: '14px 24px',
          borderBottom: `1px solid ${C.steel}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          background: `${C.carbon}EE`,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <button className="btn btn-ghost btn-sm" onClick={onBack}>
            <I n="chevL" s={12} /> Galerias
          </button>
          <div>
            <div
              className="d"
              style={{ fontSize: 18, color: C.white, fontWeight: 400 }}
            >
              {gallery.name}
            </div>
            <div style={{ fontSize: 11, color: C.smoke }}>
              {gallery.client} · {gallery.cat}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          {sel.size > 0 && (
            <button className="btn btn-danger btn-sm">
              {sel.size} sel. · Remover
            </button>
          )}
          <button className="btn btn-ghost btn-sm">
            <I n="link" s={12} /> Link
          </button>
          <button className="btn btn-ghost btn-sm">
            <I n="wa" s={12} /> WhatsApp
          </button>
          <button
            className="btn btn-gold btn-sm"
            onClick={() => showNotif('Link copiado!')}
          >
            <I n="share" s={12} c={C.obs} /> Compartilhar
          </button>
        </div>
      </div>
      <div style={{ padding: '22px 24px' }}>
        <div
          onClick={startUpload}
          style={{
            border: `2px dashed ${C.gold}28`,
            borderRadius: 4,
            padding: '24px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            marginBottom: 20,
            background: `${C.gold}04`,
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.borderColor = `${C.gold}55`)
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.borderColor = `${C.gold}28`)
          }
        >
          {uploading ? (
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 9,
                  marginBottom: 9,
                }}
              >
                <div className="spin">
                  <I n="refresh" s={15} c={C.gold} />
                </div>
                <span style={{ fontSize: 13, color: C.gold, fontWeight: 500 }}>
                  Enviando... {prog}%
                </span>
              </div>
              <div className="pt" style={{ maxWidth: 340, margin: '0 auto' }}>
                <div className="pf" style={{ width: `${prog}%` }} />
              </div>
            </div>
          ) : (
            <>
              <I n="up" s={24} c={C.gold} />
              <div
                style={{
                  fontSize: 13,
                  color: C.white,
                  marginTop: 9,
                  fontWeight: 500,
                }}
              >
                Arraste ou clique para enviar
              </div>
              <div style={{ fontSize: 11, color: C.smoke, marginTop: 4 }}>
                JPG · PNG · WEBP · MP4 · MOV · Múltiplos · até 4 GB
              </div>
            </>
          )}
        </div>
        <div
          style={{
            display: 'flex',
            borderBottom: `1px solid ${C.steel}22`,
            marginBottom: 18,
          }}
        >
          {[
            { id: 'fotos', label: `Fotos (${PHOTOS.length})` },
            { id: 'videos', label: `Vídeos (${VIDEOS.length})` },
            { id: 'config', label: 'Config.' },
            { id: 'stats', label: 'Stats' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '9px 16px',
                fontSize: 12,
                cursor: 'pointer',
                color: tab === t.id ? C.gold : C.smoke,
                borderBottom:
                  tab === t.id
                    ? `2px solid ${C.gold}`
                    : '2px solid transparent',
                fontFamily: 'inherit',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                fontWeight: 500,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === 'fotos' && (
          <div style={{ columns: 'repeat(auto-fill, 175px)', columnGap: 5 }}>
            {PHOTOS.map((p) => (
              <div
                key={p.id}
                className="gitem"
                style={{
                  breakInside: 'avoid',
                  marginBottom: 5,
                  aspectRatio: '4/3',
                  border: sel.has(p.id)
                    ? `2px solid ${C.gold}`
                    : '2px solid transparent',
                  transition: 'border-color 0.15s',
                }}
                onClick={() => setLightbox(p)}
              >
                <img src={p.thumb} alt={p.name} />
                <div className="wm">
                  <div className="wmt">
                    Studio M · @studio_m · Studio M · @studio_m
                  </div>
                </div>
                <div className="ghov">
                  <div style={{ fontSize: 11, color: C.white }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: '#FAFAF877' }}>
                    {p.size}
                  </div>
                </div>
                <div
                  className={`selc ${sel.has(p.id) ? 'on' : ''}`}
                  style={{ cursor: 'pointer', pointerEvents: 'all' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSel(p.id);
                  }}
                >
                  {sel.has(p.id) && <I n="chk" s={11} c={C.obs} />}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'videos' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(275px,1fr))',
              gap: 13,
            }}
          >
            {VIDEOS.map((v) => (
              <div key={v.id} className="gitem" style={{ aspectRatio: '16/9' }}>
                <img src={v.thumb} alt={v.name} />
                <div className="wm">
                  <div className="wmt">Studio M · @studio_m · Studio M</div>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: '#0A0A0B99',
                      border: `1px solid ${C.gold}55`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <I n="play" s={18} c={C.gold} />
                  </div>
                </div>
                <div className="ghov">
                  <div
                    style={{ fontSize: 12, color: C.white, fontWeight: 500 }}
                  >
                    {v.name}
                  </div>
                  <div style={{ fontSize: 11, color: '#FAFAF877' }}>
                    {v.duration} · {v.size}
                  </div>
                </div>
                <div style={{ position: 'absolute', top: 9, right: 9 }}>
                  <span className="tag tg" style={{ fontSize: 9 }}>
                    R$ {v.price.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'config' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 22,
              maxWidth: 740,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { l: 'Senha', ph: 'foto2025', t: 'password' },
                { l: 'Expiração', ph: '', t: 'date' },
                { l: 'Limite de downloads', ph: '3', t: 'number' },
                {
                  l: "Texto da marca d'água",
                  ph: 'Studio M · @studio_m',
                  t: 'text',
                },
              ].map((f) => (
                <div key={f.l}>
                  <label className="lbl">{f.l}</label>
                  <input className="inp" type={f.t} placeholder={f.ph} />
                </div>
              ))}
              <div>
                <label className="lbl">Posição da marca d'água</label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['Diagonal', 'Central', 'Repetida', 'Canto'].map((p) => (
                    <button key={p} className="btn btn-ghost btn-sm">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <button
                className="btn btn-gold"
                onClick={() => showNotif('Configurações salvas!')}
              >
                Salvar
              </button>
            </div>
            <div className="card" style={{ padding: 18 }}>
              <div
                style={{
                  fontSize: 10,
                  color: C.smoke,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 12,
                }}
              >
                Subcategorias
              </div>
              {[
                'Cerimônia',
                'Festa',
                'Família',
                'Making Of',
                'Drone',
                'Bastidores',
              ].map((s) => (
                <div
                  key={s}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: `1px solid ${C.steel}18`,
                  }}
                >
                  <span style={{ fontSize: 12, color: C.white }}>{s}</span>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <button
                      className="btn btn-ghost"
                      style={{ padding: '4px 8px', fontSize: 10 }}
                    >
                      <I n="edit" s={10} />
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '4px 8px', fontSize: 10 }}
                    >
                      <I n="trash" s={10} />
                    </button>
                  </div>
                </div>
              ))}
              <button
                className="btn btn-ghost btn-sm"
                style={{ marginTop: 10, width: '100%' }}
              >
                <I n="plus" s={11} /> Adicionar
              </button>
            </div>
          </div>
        )}
        {tab === 'stats' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(175px,1fr))',
              gap: 13,
              maxWidth: 740,
            }}
          >
            {[
              { l: 'Visualizações', v: gallery.views, icon: 'eye' },
              { l: 'Fotos', v: gallery.photos, icon: 'img' },
              { l: 'Vídeos', v: gallery.videos, icon: 'vid' },
              { l: 'Vendas', v: gallery.sales, icon: 'bag' },
            ].map((s) => (
              <div key={s.l} className="stat">
                <I n={s.icon} s={17} c={C.gold} />
                <div
                  className="d"
                  style={{
                    fontSize: 26,
                    color: C.white,
                    margin: '10px 0 2px',
                    fontWeight: 300,
                  }}
                >
                  {s.v}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: C.smoke,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {lightbox && (
        <div
          className="modal-bg"
          style={{ padding: 0 }}
          onClick={() => setLightbox(null)}
        >
          <div
            style={{ position: 'relative', maxWidth: '90vw' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt=""
              style={{
                maxWidth: '88vw',
                maxHeight: '84vh',
                objectFit: 'contain',
                borderRadius: 3,
              }}
            />
            <div className="wm" style={{ position: 'fixed' }}>
              <div className="wmt" style={{ fontSize: 18 }}>
                Studio M · @studio_m · Studio M · @studio_m · Studio M
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top,#0A0A0BCC,transparent)',
                padding: '18px 16px 12px',
                borderRadius: '0 0 3px 3px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: C.white }}>
                  {lightbox.name} · {lightbox.size}
                </div>
                <div style={{ fontSize: 12, color: C.gold }}>
                  R$ {lightbox.price.toFixed(2)}
                </div>
              </div>
              <button
                className="btn btn-gold btn-sm"
                onClick={() => {
                  toggleSel(lightbox.id);
                  setLightbox(null);
                }}
              >
                Selecionar
              </button>
            </div>
            <button
              className="btn btn-ghost"
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                background: '#0A0A0BAA',
                border: 'none',
                width: 34,
                height: 34,
                padding: 0,
                borderRadius: '50%',
              }}
              onClick={() => setLightbox(null)}
            >
              <I n="x" s={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ClientsView = ({ showNotif }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [sel, setSel] = useState(null);
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 22,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h2
            className="d"
            style={{ fontSize: 26, fontWeight: 400, color: C.white }}
          >
            Clientes
          </h2>
          <p style={{ fontSize: 12, color: C.smoke }}>
            {CLIENTS.length} clientes · R${' '}
            {CLIENTS.reduce((s, c) => s + c.spent, 0).toLocaleString()} em
            vendas
          </p>
        </div>
        <div style={{ display: 'flex', gap: 7 }}>
          <button className="btn btn-ghost btn-sm">
            <I n="up" s={12} /> Importar
          </button>
          <button className="btn btn-gold" onClick={() => setShowAdd(true)}>
            <I n="plus" s={13} c={C.obs} /> Novo Cliente
          </button>
        </div>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          className="trow"
          style={{
            gridTemplateColumns: '2fr 1.1fr 0.9fr 90px 110px 120px',
            background: `${C.steel}11`,
          }}
        >
          {['Cliente', 'Contato', 'Galerias', 'Total', 'Tag', ''].map((h) => (
            <div
              key={h}
              style={{
                fontSize: 9,
                color: C.smoke,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {h}
            </div>
          ))}
        </div>
        {CLIENTS.map((cl) => (
          <div
            key={cl.id}
            className="trow"
            style={{ gridTemplateColumns: '2fr 1.1fr 0.9fr 90px 110px 120px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Av name={cl.name} size={32} />
              <div>
                <div style={{ fontSize: 13, color: C.white, fontWeight: 500 }}>
                  {cl.name}
                </div>
                <div style={{ fontSize: 10, color: C.smoke }}>
                  desde {cl.joined}
                </div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.smoke }}>{cl.email}</div>
              <div style={{ fontSize: 11, color: C.smoke }}>{cl.phone}</div>
            </div>
            <div style={{ fontSize: 13, color: C.white }}>
              {cl.galleries} gal.
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.gold }}>
              R$ {cl.spent.toLocaleString()}
            </div>
            <span
              className={`tag ${
                cl.tag === 'VIP' ? 'tg' : cl.tag === 'Novo' ? 'tgb' : 'tgm'
              }`}
            >
              {cl.tag}
            </span>
            <div style={{ display: 'flex', gap: 5 }}>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setSel(cl)}
              >
                <I n="eye" s={11} />
              </button>
              <button className="btn btn-ghost btn-sm">
                <I n="wa" s={11} />
              </button>
              <button className="btn btn-ghost btn-sm">
                <I n="mail" s={11} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {sel && (
        <div className="modal-bg" onClick={() => setSel(null)}>
          <div
            className="modal-box"
            style={{ maxWidth: 480, padding: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 18,
              }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Av name={sel.name} size={44} />
                <div>
                  <div
                    className="d"
                    style={{ fontSize: 20, color: C.white, fontWeight: 400 }}
                  >
                    {sel.name}
                  </div>
                  <div style={{ fontSize: 11, color: C.smoke }}>
                    desde {sel.joined}
                  </div>
                </div>
              </div>
              <button
                className="btn btn-ghost"
                style={{
                  width: 28,
                  height: 28,
                  padding: 0,
                  borderRadius: '50%',
                }}
                onClick={() => setSel(null)}
              >
                <I n="x" s={13} />
              </button>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 12,
                marginBottom: 18,
              }}
            >
              {[
                { l: 'Total', v: `R$ ${sel.spent.toLocaleString()}` },
                { l: 'Galerias', v: sel.galleries },
                { l: 'Tag', v: sel.tag },
              ].map((s) => (
                <div key={s.l} className="stat" style={{ padding: 13 }}>
                  <div className="d" style={{ fontSize: 18, color: C.gold }}>
                    {s.v}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: C.smoke,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginTop: 2,
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
            {[
              { label: 'E-mail', value: sel.email, icon: 'mail' },
              { label: 'WhatsApp', value: sel.phone, icon: 'phone' },
            ].map((f) => (
              <div
                key={f.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 13px',
                  background: C.graph,
                  borderRadius: 3,
                  marginBottom: 8,
                }}
              >
                <I n={f.icon} s={13} c={C.gold} />
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      color: C.smoke,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {f.label}
                  </div>
                  <div style={{ fontSize: 13, color: C.white }}>{f.value}</div>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
              <button className="btn btn-ghost" style={{ flex: 1 }}>
                <I n="wa" s={13} /> WhatsApp
              </button>
              <button className="btn btn-ghost" style={{ flex: 1 }}>
                <I n="mail" s={13} /> E-mail
              </button>
              <button className="btn btn-gold" style={{ flex: 1 }}>
                Nova Galeria
              </button>
            </div>
          </div>
        </div>
      )}
      {showAdd && (
        <div className="modal-bg" onClick={() => setShowAdd(false)}>
          <div
            className="modal-box"
            style={{ maxWidth: 420, padding: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              className="d"
              style={{
                fontSize: 22,
                fontWeight: 400,
                color: C.white,
                marginBottom: 20,
              }}
            >
              Novo Cliente
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              {[
                { l: 'Nome completo', ph: 'Ana Carolina Silva' },
                { l: 'E-mail', ph: 'ana@email.com' },
                { l: 'WhatsApp', ph: '(15) 9 9807-6359' },
                { l: 'Tags', ph: 'VIP, Casamento...' },
                { l: 'Observações', ph: 'Notas internas...' },
              ].map((f) => (
                <div key={f.l}>
                  <label className="lbl">{f.l}</label>
                  <input className="inp" placeholder={f.ph} />
                </div>
              ))}
              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                <button
                  className="btn btn-ghost"
                  style={{ flex: 1 }}
                  onClick={() => setShowAdd(false)}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-gold"
                  style={{ flex: 2 }}
                  onClick={() => {
                    setShowAdd(false);
                    showNotif('Cliente cadastrado!');
                  }}
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const OrdersView = () => {
  const [filter, setFilter] = useState('Todos');
  const filtered =
    filter === 'Todos' ? ORDERS : ORDERS.filter((o) => o.status === filter);
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div style={{ marginBottom: 22 }}>
        <h2
          className="d"
          style={{ fontSize: 26, fontWeight: 400, color: C.white }}
        >
          Pedidos
        </h2>
        <p style={{ fontSize: 12, color: C.smoke }}>
          R${' '}
          {ORDERS.filter((o) => o.status === 'Aprovado')
            .reduce((s, o) => s + Number(o.value), 0)
            .toLocaleString()}{' '}
          aprovados este mês
        </p>
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {['Todos', 'Aprovado', 'Pendente', 'Cancelado'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '7px 15px',
              fontSize: 11,
              borderRadius: 2,
              cursor: 'pointer',
              border: 'none',
              fontFamily: 'inherit',
              background: filter === f ? C.gold : `${C.steel}44`,
              color: filter === f ? C.obs : C.smoke,
              fontWeight: filter === f ? 700 : 400,
              transition: 'all 0.15s',
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          className="trow"
          style={{
            gridTemplateColumns: '80px 1.6fr 90px 110px 90px 100px 110px',
            background: `${C.steel}11`,
          }}
        >
          {[
            'Pedido',
            'Cliente',
            'Data',
            'Valor',
            'Itens',
            'Método',
            'Status',
          ].map((h) => (
            <div
              key={h}
              style={{
                fontSize: 9,
                color: C.smoke,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {h}
            </div>
          ))}
        </div>
        {filtered.map((o) => (
          <div
            key={o.id}
            className="trow"
            style={{
              gridTemplateColumns: '80px 1.6fr 90px 110px 90px 100px 110px',
            }}
          >
            <div style={{ fontSize: 12, color: C.gold, fontWeight: 700 }}>
              {o.id}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Av name={o.client} size={26} />
              <div style={{ fontSize: 12, color: C.white, fontWeight: 500 }}>
                {o.client.split(' ').slice(0, 2).join(' ')}
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.smoke }}>{o.date}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.white }}>
              R$ {Number(o.value).toLocaleString()}
            </div>
            <div style={{ fontSize: 11, color: C.smoke }}>
              {typeof o.items === 'number' ? `${o.items} arq.` : o.items}
            </div>
            <div style={{ fontSize: 11, color: C.smoke }}>{o.method}</div>
            <StTag s={o.status} />
          </div>
        ))}
      </div>
    </div>
  );
};

const PackagesView = ({ showNotif }) => {
  const tc = { foto: C.gold, video: C.violet, misto: C.rose, completo: C.ok };
  const tl = {
    foto: 'Foto',
    video: 'Vídeo',
    misto: 'Premium',
    completo: 'Completo',
  };
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 22,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h2
            className="d"
            style={{ fontSize: 26, fontWeight: 400, color: C.white }}
          >
            Pacotes & Preços
          </h2>
          <p style={{ fontSize: 12, color: C.smoke }}>
            {PKGS.length} pacotes configurados
          </p>
        </div>
        <button
          className="btn btn-gold"
          onClick={() => showNotif('Novo pacote criado!')}
        >
          <I n="plus" s={13} c={C.obs} /> Novo Pacote
        </button>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(225px,1fr))',
          gap: 15,
        }}
      >
        {PKGS.map((p) => (
          <div
            key={p.id}
            className="card"
            style={{ padding: 20, position: 'relative' }}
          >
            {p.hot && (
              <div
                style={{
                  position: 'absolute',
                  top: -1,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg,${C.gold},${C.goldL})`,
                  borderRadius: '4px 4px 0 0',
                }}
              />
            )}
            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 8,
                }}
              >
                <span
                  className="tag"
                  style={{ background: `${tc[p.type]}18`, color: tc[p.type] }}
                >
                  <I
                    n={p.type === 'video' ? 'vid' : 'cam'}
                    s={9}
                    c={tc[p.type]}
                  />
                  {tl[p.type]}
                </span>
                {p.hot && (
                  <span className="tag tg" style={{ fontSize: 9 }}>
                    Popular
                  </span>
                )}
              </div>
              <div
                className="d"
                style={{ fontSize: 17, color: C.white, fontWeight: 400 }}
              >
                {p.name}
              </div>
              <div style={{ fontSize: 11, color: C.smoke, marginTop: 3 }}>
                {p.desc}
              </div>
            </div>
            <div
              className="d"
              style={{
                fontSize: 24,
                fontWeight: 300,
                color: C.gold,
                marginBottom: 14,
              }}
            >
              R$ {p.price.toFixed(2)}
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
              <button className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
                Editar
              </button>
              <button className="btn btn-ghost btn-sm">
                <I n="dup" s={11} />
              </button>
              <button className="btn btn-danger btn-sm">
                <I n="trash" s={11} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductsView = () => {
  const prods = [
    {
      name: 'Álbum Fotográfico 30×30',
      price: 480,
      cat: 'Álbum',
      img: 'https://picsum.photos/seed/p1/300/200',
      desc: '30 páginas, capa dura, acabamento em linho',
    },
    {
      name: 'Fotolivro 25×25',
      price: 280,
      cat: 'Livro',
      img: 'https://picsum.photos/seed/p2/300/200',
      desc: '60 páginas, impressão UV, encadernação italiana',
    },
    {
      name: 'Quadro Decorativo 60×80',
      price: 340,
      cat: 'Quadro',
      img: 'https://picsum.photos/seed/p3/300/200',
      desc: 'Impressão HD, moldura premium, vidro antirreflexo',
    },
    {
      name: 'Tela Canvas 40×60',
      price: 220,
      cat: 'Canvas',
      img: 'https://picsum.photos/seed/p4/300/200',
      desc: 'Impressão em tecido, chassi de madeira nobre',
    },
    {
      name: 'Impressão 20×30 (5 un.)',
      price: 90,
      cat: 'Impressão',
      img: 'https://picsum.photos/seed/p5/300/200',
      desc: 'Papel Fuji Cristal, fosco ou brilho',
    },
    {
      name: 'Porta-Retratos Kit 3 peças',
      price: 160,
      cat: 'Kit',
      img: 'https://picsum.photos/seed/p6/300/200',
      desc: '10×15, 15×21, 20×30',
    },
  ];
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 22,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <h2
            className="d"
            style={{ fontSize: 26, fontWeight: 400, color: C.white }}
          >
            Produtos Físicos
          </h2>
          <p style={{ fontSize: 12, color: C.smoke }}>
            Álbuns, quadros, impressões e mais
          </p>
        </div>
        <button className="btn btn-gold">
          <I n="plus" s={13} c={C.obs} /> Novo Produto
        </button>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(255px,1fr))',
          gap: 16,
        }}
      >
        {prods.map((p, i) => (
          <div key={i} className="card card-h" style={{ overflow: 'hidden' }}>
            <div
              style={{ height: 155, overflow: 'hidden', position: 'relative' }}
            >
              <img
                src={p.img}
                alt={p.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.72)',
                  transition: 'transform 0.5s',
                }}
              />
              <div style={{ position: 'absolute', top: 9, left: 9 }}>
                <span className="tag tg" style={{ fontSize: 9 }}>
                  {p.cat}
                </span>
              </div>
            </div>
            <div style={{ padding: '13px 14px' }}>
              <div
                style={{
                  fontSize: 14,
                  color: C.white,
                  fontWeight: 500,
                  marginBottom: 3,
                }}
              >
                {p.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: C.smoke,
                  marginBottom: 11,
                  lineHeight: 1.5,
                }}
              >
                {p.desc}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div className="d" style={{ fontSize: 20, color: C.gold }}>
                  R$ {p.price.toFixed(2)}
                </div>
                <div style={{ display: 'flex', gap: 5 }}>
                  <button className="btn btn-ghost btn-sm">Editar</button>
                  <button className="btn btn-danger btn-sm">
                    <I n="trash" s={11} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MarketingView = ({ showNotif }) => {
  const [coupon, setCoupon] = useState({
    code: 'STUDIO10',
    type: 'percent',
    value: '10',
    min: '0',
  });
  const coupons = [
    { code: 'STUDIO10', type: '10%', uses: 12, status: 'Ativa' },
    { code: 'MAESAMADAS', type: '15%', uses: 34, status: 'Expirado' },
    { code: 'PRIMEIRA', type: 'R$50', uses: 7, status: 'Ativa' },
  ];
  const camps = [
    {
      name: 'Black Friday',
      discount: '30%',
      status: 'Inativa',
      period: '28–30 Nov',
    },
    {
      name: 'Mês das Mães',
      discount: '15%',
      status: 'Ativa',
      period: 'Mai 2025',
    },
    {
      name: 'Verão 2026',
      discount: '20%',
      status: 'Agendada',
      period: 'Dez–Jan',
    },
  ];
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div style={{ marginBottom: 22 }}>
        <h2
          className="d"
          style={{ fontSize: 26, fontWeight: 400, color: C.white }}
        >
          Marketing
        </h2>
        <p style={{ fontSize: 12, color: C.smoke }}>
          Cupons, campanhas e descontos
        </p>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.25fr',
          gap: 20,
          maxWidth: 860,
        }}
      >
        <div className="card" style={{ padding: 22 }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <I n="coupon" s={12} c={C.gold} /> Criar Cupom
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label className="lbl">Código</label>
              <input
                className="inp"
                value={coupon.code}
                onChange={(e) =>
                  setCoupon((p) => ({
                    ...p,
                    code: e.target.value.toUpperCase(),
                  }))
                }
              />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 9,
              }}
            >
              <div>
                <label className="lbl">Tipo</label>
                <select
                  className="inp"
                  value={coupon.type}
                  onChange={(e) =>
                    setCoupon((p) => ({ ...p, type: e.target.value }))
                  }
                >
                  <option value="percent">Percentual (%)</option>
                  <option value="fixed">Valor fixo (R$)</option>
                </select>
              </div>
              <div>
                <label className="lbl">Valor</label>
                <input
                  className="inp"
                  type="number"
                  value={coupon.value}
                  onChange={(e) =>
                    setCoupon((p) => ({ ...p, value: e.target.value }))
                  }
                />
              </div>
            </div>
            <div>
              <label className="lbl">Pedido mínimo (R$)</label>
              <input
                className="inp"
                type="number"
                value={coupon.min}
                onChange={(e) =>
                  setCoupon((p) => ({ ...p, min: e.target.value }))
                }
                placeholder="0 = sem mínimo"
              />
            </div>
            <div>
              <label className="lbl">Validade</label>
              <input className="inp" type="date" />
            </div>
            <button
              className="btn btn-gold"
              onClick={() => showNotif(`Cupom ${coupon.code} criado!`)}
            >
              Criar Cupom
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <div
              style={{
                fontSize: 10,
                color: C.smoke,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 13,
              }}
            >
              Cupons Ativos
            </div>
            {coupons.map((cp) => (
              <div
                key={cp.code}
                className="trow"
                style={{ gridTemplateColumns: '1fr auto auto' }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      color: C.gold,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                    }}
                  >
                    {cp.code}
                  </div>
                  <div style={{ fontSize: 10, color: C.smoke }}>
                    {cp.type} · {cp.uses} usos
                  </div>
                </div>
                <span
                  className={`tag ${cp.status === 'Ativa' ? 'tgr' : 'tgm'}`}
                >
                  {cp.status}
                </span>
                <button className="btn btn-danger btn-sm">
                  <I n="trash" s={10} />
                </button>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div
              style={{
                fontSize: 10,
                color: C.smoke,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: 13,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              Campanhas{' '}
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => showNotif('Campanha criada!')}
              >
                <I n="plus" s={10} /> Nova
              </button>
            </div>
            {camps.map((cp) => (
              <div
                key={cp.name}
                className="trow"
                style={{ gridTemplateColumns: '1fr auto auto' }}
              >
                <div>
                  <div
                    style={{ fontSize: 13, color: C.white, fontWeight: 500 }}
                  >
                    {cp.name}
                  </div>
                  <div style={{ fontSize: 10, color: C.smoke }}>
                    {cp.period} · {cp.discount}
                  </div>
                </div>
                <span
                  className={`tag ${
                    cp.status === 'Ativa'
                      ? 'tgr'
                      : cp.status === 'Agendada'
                      ? 'tgw'
                      : 'tgm'
                  }`}
                >
                  {cp.status}
                </span>
                <button className="btn btn-ghost btn-sm">
                  <I n="edit" s={10} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ReportsView = () => {
  const monthly = [
    { m: 'Jan', v: 4200 },
    { m: 'Fev', v: 5800 },
    { m: 'Mar', v: 7200 },
    { m: 'Abr', v: 8900 },
    { m: 'Mai', v: 10400 },
    { m: 'Jun', v: 12480 },
  ];
  const maxV = Math.max(...monthly.map((d) => d.v));
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div style={{ marginBottom: 22 }}>
        <h2
          className="d"
          style={{ fontSize: 26, fontWeight: 400, color: C.white }}
        >
          Relatórios
        </h2>
        <p style={{ fontSize: 12, color: C.smoke }}>Análises 2025</p>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 13,
          marginBottom: 20,
        }}
      >
        {[
          { l: 'Faturamento Total', v: 'R$ 48.980', sub: '6 meses' },
          { l: 'Ticket Médio', v: 'R$ 347', sub: '+R$42' },
          { l: 'Conversão', v: '67%', sub: '+5 pts' },
          { l: 'Recorrentes', v: '38%', sub: '2+ compras' },
        ].map((s) => (
          <div key={s.l} className="stat">
            <div
              className="d"
              style={{ fontSize: 21, color: C.gold, marginBottom: 4 }}
            >
              {s.v}
            </div>
            <div
              style={{
                fontSize: 10,
                color: C.smoke,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {s.l}
            </div>
            <div style={{ fontSize: 10, color: C.mist, marginTop: 2 }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 18,
          marginBottom: 18,
        }}
      >
        <div className="card" style={{ padding: 22 }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 18,
            }}
          >
            Faturamento Mensal
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 9,
              height: 120,
            }}
          >
            {monthly.map((d, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <div style={{ fontSize: 9, color: C.gold }}>
                  {i === monthly.length - 1
                    ? `R$${(d.v / 1000).toFixed(1)}k`
                    : ''}
                </div>
                <div
                  style={{
                    width: '100%',
                    height: `${(d.v / maxV) * 100}%`,
                    minHeight: 4,
                    background:
                      i === monthly.length - 1
                        ? `linear-gradient(to top,${C.gold},${C.goldL})`
                        : `${C.gold}28`,
                    borderRadius: '2px 2px 0 0',
                  }}
                />
                <div style={{ fontSize: 9, color: C.smoke }}>{d.m}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: 22 }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 15,
            }}
          >
            Top Clientes
          </div>
          {CLIENTS.sort((a, b) => b.spent - a.spent).map((cl, i) => (
            <div
              key={cl.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                padding: '7px 0',
                borderBottom: `1px solid ${C.steel}18`,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: C.mist,
                  width: 14,
                  fontWeight: 700,
                }}
              >
                #{i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: C.white, marginBottom: 3 }}>
                  {cl.name.split(' ')[0]}
                </div>
                <div className="pt">
                  <div
                    className="pf"
                    style={{ width: `${(cl.spent / 2800) * 100}%` }}
                  />
                </div>
              </div>
              <div style={{ fontSize: 12, color: C.gold, fontWeight: 700 }}>
                R$ {cl.spent.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card" style={{ padding: 22 }}>
        <div
          style={{
            fontSize: 10,
            color: C.smoke,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: 16,
          }}
        >
          Fotos Mais Selecionadas
        </div>
        {PHOTOS.slice(0, 5).map((p, i) => (
          <div
            key={p.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: C.smoke,
                width: 16,
                fontWeight: 700,
              }}
            >
              #{i + 1}
            </div>
            <img
              src={p.thumb}
              alt=""
              style={{
                width: 50,
                height: 34,
                objectFit: 'cover',
                borderRadius: 2,
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: C.white, marginBottom: 3 }}>
                {p.name}
              </div>
              <div className="pt">
                <div className="pf" style={{ width: `${90 - i * 13}%` }} />
              </div>
            </div>
            <div style={{ fontSize: 11, color: C.gold, fontWeight: 700 }}>
              {90 - i * 13}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AIView = () => {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState(null);
  const insights = [
    {
      title: 'Fotos de Close-up Vendem 3× Mais',
      desc: 'Analisando 1.204 seleções, fotos com enquadramento fechado têm taxa 3,2× maior que planos abertos.',
      action: 'Ver recomendadas',
      cat: 'Seleção',
      cc: C.gold,
    },
    {
      title: 'Melhor Horário para Liberar Galeria',
      desc: 'Clientes que recebem o link entre 19h–21h têm 68% mais chance de visualizar na mesma hora, conversão +24%.',
      action: 'Agendar envio',
      cat: 'Conversão',
      cc: C.ok,
    },
    {
      title: 'Pacote 10 Fotos é o Favorito',
      desc: '44% das compras são do Pacote 10. Clientes que adicionam 8 fotos têm 87% de chance de fechar.',
      action: 'Config. upsell',
      cat: 'Upsell',
      cc: C.rose,
    },
    {
      title: 'Clientes VIP Compram no 1° Acesso',
      desc: '71% das clientes VIP finalizam o pedido na primeira sessão. Impacto visual inicial é decisivo.',
      action: 'Ver galerias',
      cat: 'Comportamento',
      cc: C.violet,
    },
    {
      title: 'Oportunidade: Ensaios Recém-Nascido',
      desc: '3 clientes gestantes têm data prevista em ≤3 meses. Potencial de R$ 2.400 em novos ensaios.',
      action: 'Criar campanha',
      cat: 'Oportunidade',
      cc: C.warn,
    },
  ];
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 6,
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            background: `${C.gold}16`,
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <I n="spark" s={17} c={C.gold} />
        </div>
        <h2
          className="d"
          style={{ fontSize: 26, fontWeight: 400, color: C.white }}
        >
          Inteligência IA
        </h2>
      </div>
      <p style={{ fontSize: 12, color: C.smoke, marginBottom: 22 }}>
        Análise automática de comportamento e oportunidades
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 13,
          marginBottom: 22,
        }}
      >
        {[
          { l: 'Oportunidades', v: '5', icon: 'zap', cc: C.gold },
          { l: 'Receita potencial', v: 'R$ 4.800', icon: 'bar', cc: C.ok },
          { l: 'Conversão prevista', v: '73%', icon: 'spark', cc: C.violet },
        ].map((s) => (
          <div key={s.l} className="stat" style={{ borderColor: `${s.cc}22` }}>
            <I n={s.icon} s={17} c={s.cc} />
            <div
              className="d"
              style={{ fontSize: 23, color: s.cc, margin: '9px 0 2px' }}
            >
              {s.v}
            </div>
            <div
              style={{
                fontSize: 10,
                color: C.smoke,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {s.l}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 13,
          marginBottom: 20,
        }}
      >
        {insights.map((ins, i) => (
          <div
            key={i}
            className="card"
            style={{ padding: 20, borderLeft: `3px solid ${ins.cc}` }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 18,
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    marginBottom: 7,
                  }}
                >
                  <span
                    className="tag"
                    style={{ background: `${ins.cc}18`, color: ins.cc }}
                  >
                    {ins.cat}
                  </span>
                  <div
                    style={{ fontSize: 13, color: C.white, fontWeight: 500 }}
                  >
                    {ins.title}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: C.smoke, lineHeight: 1.65 }}>
                  {ins.desc}
                </div>
              </div>
              <button
                className="btn btn-outline btn-sm"
                style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
              >
                {ins.action}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 22 }}>
        <div
          style={{
            fontSize: 10,
            color: C.smoke,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: 14,
          }}
        >
          <I n="ai" s={12} c={C.gold} /> Perguntar à IA
        </div>
        <div style={{ display: 'flex', gap: 9 }}>
          <input
            className="inp"
            placeholder="Ex: Quais clientes têm mais potencial este mês?"
            style={{ flex: 1 }}
          />
          <button
            className="btn btn-gold"
            onClick={() => {
              setLoading(true);
              setTimeout(() => {
                setLoading(false);
                setInsight(
                  'Analisando seu histórico: Ana Carolina visualizou a galeria 4× sem comprar — sugestão: cupom de 10% com 48h de validade. Beatriz tem padrão de compra alta recorrente — libere galeria de recém-nascido.'
                );
              }, 1800);
            }}
          >
            {loading ? (
              <span className="spin">
                <I n="refresh" s={13} c={C.obs} />
              </span>
            ) : (
              'Analisar'
            )}
          </button>
        </div>
        {insight && (
          <div
            style={{
              marginTop: 13,
              padding: 15,
              background: `${C.gold}08`,
              border: `1px solid ${C.gold}22`,
              borderRadius: 3,
              display: 'flex',
              gap: 9,
              alignItems: 'flex-start',
            }}
          >
            <I n="spark" s={13} c={C.gold} />
            <p style={{ fontSize: 13, color: C.white, lineHeight: 1.65 }}>
              {insight}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const SaasView = () => {
  const [billing, setBilling] = useState('monthly');
  const plans = [
    {
      name: 'Inicial',
      price: { monthly: 97, annual: 77 },
      cc: C.mist,
      limit: { g: 5, c: 20, s: '2 GB', v: false },
      features: [
        '5 galerias',
        '20 clientes',
        'Proteção por senha',
        "Marca d'água",
        'Pagamento PIX',
        'Suporte e-mail',
      ],
    },
    {
      name: 'Profissional',
      price: { monthly: 197, annual: 157 },
      cc: C.gold,
      feat: true,
      limit: { g: 30, c: 100, s: '20 GB', v: true },
      features: [
        '30 galerias',
        '100 clientes',
        'Upload de vídeos',
        'Domínio personalizado',
        'E-mails automáticos',
        'WhatsApp integrado',
        'Relatórios avançados',
        'Suporte prioritário',
      ],
    },
    {
      name: 'Premium',
      price: { monthly: 397, annual: 317 },
      cc: C.violet,
      limit: { g: '∞', c: '∞', s: '50 GB', v: true },
      features: [
        'Galerias ilimitadas',
        'Clientes ilimitados',
        'Inteligência IA',
        'Produtos físicos',
        'White-label',
        'API access',
        'Suporte dedicado',
        'White-label completo',
      ],
    },
  ];
  return (
    <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h2
          className="d"
          style={{
            fontSize: 28,
            fontWeight: 300,
            color: C.white,
            marginBottom: 7,
          }}
        >
          Planos & Assinatura
        </h2>
        <p style={{ fontSize: 12, color: C.smoke, marginBottom: 18 }}>
          Plano atual: <strong style={{ color: C.gold }}>Premium</strong>
        </p>
        <div
          style={{
            display: 'inline-flex',
            background: C.graph,
            borderRadius: 3,
            padding: 3,
          }}
        >
          {['monthly', 'annual'].map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              style={{
                padding: '7px 20px',
                border: 'none',
                borderRadius: 2,
                cursor: 'pointer',
                fontSize: 11,
                fontFamily: 'inherit',
                background: billing === b ? C.gold : 'transparent',
                color: billing === b ? C.obs : C.smoke,
                fontWeight: billing === b ? 700 : 400,
                transition: 'all 0.2s',
              }}
            >
              {b === 'monthly' ? 'Mensal' : 'Anual (-20%)'}
            </button>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 18,
          maxWidth: 860,
          margin: '0 auto',
        }}
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`plan-card ${plan.feat ? 'feat' : ''}`}
            style={{ position: 'relative' }}
          >
            {plan.feat && (
              <div
                style={{
                  position: 'absolute',
                  top: -11,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: `linear-gradient(135deg,${C.gold},${C.goldL})`,
                  color: C.obs,
                  fontSize: 9,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '3px 12px',
                  borderRadius: 2,
                  whiteSpace: 'nowrap',
                }}
              >
                Mais popular
              </div>
            )}
            <div style={{ marginBottom: 18 }}>
              <div
                style={{
                  fontSize: 10,
                  color: plan.cc,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 7,
                }}
              >
                {plan.name}
              </div>
              <div
                className="d"
                style={{ fontSize: 30, color: C.white, fontWeight: 300 }}
              >
                R$ {plan.price[billing]}
                <span style={{ fontSize: 12, color: C.smoke, fontWeight: 400 }}>
                  /mês
                </span>
              </div>
              {billing === 'annual' && (
                <div style={{ fontSize: 11, color: C.ok, marginTop: 3 }}>
                  Economia R$ {(plan.price.monthly - plan.price.annual) * 12}
                  /ano
                </div>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 7,
                marginBottom: 20,
                fontSize: 12,
              }}
            >
              {[
                `${plan.limit.g} galerias`,
                `${plan.limit.c} clientes`,
                plan.limit.s + ' armazenamento',
                plan.limit.v ? 'Vídeos inclusos' : 'Apenas fotos',
              ].map((l) => (
                <div
                  key={l}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    color: C.smoke,
                  }}
                >
                  <I n="chk" s={11} c={plan.cc} />
                  {l}
                </div>
              ))}
            </div>
            <div
              style={{
                height: 1,
                background: `${C.steel}33`,
                marginBottom: 16,
              }}
            />
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 7,
                marginBottom: 20,
              }}
            >
              {plan.features.map((f) => (
                <div
                  key={f}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    fontSize: 11,
                    color: C.smoke,
                  }}
                >
                  <I n="chk" s={10} c={C.gold} />
                  {f}
                </div>
              ))}
            </div>
            <button
              className={`btn ${plan.feat ? 'btn-gold' : 'btn-outline'}`}
              style={{ width: '100%' }}
            >
              {plan.name === 'Premium' ? 'Plano atual' : `Assinar ${plan.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const SettingsView = ({ showNotif }) => (
  <div style={{ padding: '26px 26px', animation: 'fadeUp 0.4s ease both' }}>
    <div style={{ marginBottom: 22 }}>
      <h2
        className="d"
        style={{ fontSize: 26, fontWeight: 400, color: C.white }}
      >
        Configurações
      </h2>
      <p style={{ fontSize: 12, color: C.smoke }}>
        Studio M · m.studio.fotos@gmail.com · (15) 9 9807-6359
      </p>
    </div>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 20,
        maxWidth: 880,
      }}
    >
      <div className="card" style={{ padding: 22 }}>
        <div
          style={{
            fontSize: 10,
            color: C.smoke,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: 16,
          }}
        >
          Perfil & Marca
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: '50%',
              background: `linear-gradient(135deg,${C.gold},${C.goldL})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            <span className="d" style={{ fontSize: 26, color: C.obs }}>
              M
            </span>
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 20,
                height: 20,
                background: C.graph,
                borderRadius: '50%',
                border: `2px solid ${C.carbon}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <I n="cam" s={10} c={C.gold} />
            </div>
          </div>
        </div>
        {[
          { l: 'Nome do estúdio', v: 'Studio M' },
          { l: 'E-mail', v: 'm.studio.fotos@gmail.com' },
          { l: 'WhatsApp', v: '(15) 9 9807-6359' },
          { l: 'Domínio personalizado', v: 'galeria.studiom.com.br' },
          { l: 'Bio', v: 'Fotografia de memórias que duram para sempre.' },
        ].map((f) => (
          <div key={f.l} style={{ marginBottom: 11 }}>
            <label className="lbl">{f.l}</label>
            <input className="inp" defaultValue={f.v} />
          </div>
        ))}
        <button
          className="btn btn-gold"
          style={{ width: '100%', marginTop: 5 }}
          onClick={() => showNotif('Perfil salvo!')}
        >
          Salvar Perfil
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ padding: 20 }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 14,
            }}
          >
            Marca D'água
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div>
              <label className="lbl">Texto</label>
              <input className="inp" defaultValue="Studio M · @studio_m" />
            </div>
            <div>
              <label className="lbl">Opacidade</label>
              <input
                type="range"
                min="5"
                max="50"
                defaultValue="13"
                style={{ width: '100%', accentColor: C.gold }}
              />
            </div>
            <div>
              <label className="lbl">Posição</label>
              <div style={{ display: 'flex', gap: 5 }}>
                {['Diagonal', 'Central', 'Repetida'].map((p) => (
                  <button key={p} className="btn btn-ghost btn-sm">
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div
              style={{
                position: 'relative',
                height: 74,
                background: C.graph,
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <img
                src={PHOTOS[0].thumb}
                alt=""
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.45,
                }}
              />
              <div className="wm">
                <div className="wmt">
                  Studio M · @studio_m · Studio M · @studio_m
                </div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 5,
                  left: 7,
                  fontSize: 9,
                  color: '#FAFAF855',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                Prévia
              </div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 14,
            }}
          >
            Pagamentos · Mercado Pago
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label className="lbl">Access Token</label>
              <input
                className="inp"
                type="password"
                defaultValue="APP_USR-xxxxxxxxxxxxxxxx"
              />
            </div>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {['PIX ✓', 'Crédito ✓', 'Débito ✓', 'MP ✓'].map((m) => (
                <span key={m} className="tag tgr" style={{ fontSize: 9 }}>
                  {m}
                </span>
              ))}
            </div>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => showNotif('Conexão OK ✓')}
            >
              Testar conexão
            </button>
          </div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div
            style={{
              fontSize: 10,
              color: C.smoke,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 13,
            }}
          >
            E-mails Automáticos
          </div>
          {[
            'Galeria criada',
            'Galeria liberada',
            'Próxima do vencimento',
            'Pagamento aprovado',
            'Download liberado',
          ].map((e) => (
            <div
              key={e}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: `1px solid ${C.steel}18`,
              }}
            >
              <span style={{ fontSize: 12, color: C.white }}>{e}</span>
              <div
                style={{
                  width: 36,
                  height: 18,
                  borderRadius: 9,
                  background: `linear-gradient(135deg,${C.gold},${C.goldL})`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 2px',
                  justifyContent: 'flex-end',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    background: C.white,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ClientGallery = ({ onBack }) => {
  const [tab, setTab] = useState('all');
  const [sel, setSel] = useState(new Set());
  const [favs, setFavs] = useState(new Set([1, 5, 9]));
  const [showPay, setShowPay] = useState(false);
  const [method, setMethod] = useState('pix');
  const [paid, setPaid] = useState(false);
  const [lb, setLb] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponOk, setCouponOk] = useState(false);

  const all = [...PHOTOS, ...VIDEOS];
  const items =
    tab === 'all'
      ? all
      : tab === 'photos'
      ? PHOTOS
      : tab === 'videos'
      ? VIDEOS
      : all.filter((i) => favs.has(i.id));
  const toggle = (id) =>
    setSel((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const toggleFav = (id) =>
    setFavs((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const selItems = all.filter((i) => sel.has(i.id));
  const sub = selItems.reduce((s, i) => s + i.price, 0);
  const disc = couponOk ? sub * 0.1 : 0;
  const total = sub - disc;

  const getUpsell = () => {
    const pc = selItems.filter((i) => i.type === 'photo').length;
    if (pc >= 8 && pc < 10)
      return {
        msg: `Adicione mais ${10 - pc} foto${
          10 - pc > 1 ? 's' : ''
        } e economize com o Pacote 10!`,
        icon: 'zap',
      };
    if (pc >= 5 && pc < 8)
      return {
        msg: `Você está a ${8 - pc} fotos do Pacote 10 com preço especial.`,
        icon: 'tag',
      };
    if (total > 0 && total < 600)
      return {
        msg: `Faltam R$ ${(600 - total).toFixed(
          2
        )} para o Pacote Premium (20 fotos + 3 vídeos).`,
        icon: 'spark',
      };
    if (total >= 600 && total < 999)
      return {
        msg: `Você está a R$ ${(999 - total).toFixed(2)} da Coleção Completa!`,
        icon: 'star',
      };
    return null;
  };
  const ups = getUpsell();

  if (paid)
    return (
      <div
        style={{
          minHeight: '100vh',
          background: C.obs,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 32,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 74,
            height: 74,
            borderRadius: '50%',
            background: `${C.ok}18`,
            border: `2px solid ${C.ok}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 20,
          }}
        >
          <I n="chk" s={30} c={C.ok} />
        </div>
        <div
          className="d"
          style={{
            fontSize: 32,
            fontWeight: 300,
            color: C.white,
            marginBottom: 7,
          }}
        >
          Pagamento aprovado!
        </div>
        <p style={{ fontSize: 13, color: C.smoke, marginBottom: 5 }}>
          Seus arquivos estão prontos para download.
        </p>
        <p style={{ fontSize: 11, color: C.mist, marginBottom: 28 }}>
          Link enviado para seu e-mail com validade de 30 dias.
        </p>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 9,
            width: '100%',
            maxWidth: 360,
            marginBottom: 24,
          }}
        >
          {selItems.map((item) => (
            <div
              key={item.id}
              className="card"
              style={{
                padding: '12px 15px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <I
                  n={item.type === 'video' ? 'vid' : 'img'}
                  s={13}
                  c={C.gold}
                />
                <span style={{ fontSize: 12, color: C.white }}>
                  {item.name}
                </span>
              </div>
              <button className="btn btn-gold btn-sm">
                <I n="dl" s={11} c={C.obs} /> Baixar
              </button>
            </div>
          ))}
        </div>
        <button
          className="btn btn-ghost"
          onClick={() => {
            setPaid(false);
            setSel(new Set());
            setShowPay(false);
          }}
        >
          ← Voltar à galeria
        </button>
      </div>
    );

  return (
    <div style={{ minHeight: '100vh', background: C.obs }}>
      {/* Header */}
      <div
        style={{
          padding: '15px 22px',
          borderBottom: `1px solid ${C.steel}22`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          background: `${C.obs}EE`,
          backdropFilter: 'blur(12px)',
          zIndex: 10,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <button className="btn btn-ghost btn-sm" onClick={onBack}>
            ← Admin
          </button>
          <div>
            <div
              className="d"
              style={{ fontSize: 17, color: C.white, fontWeight: 400 }}
            >
              Ensaio Ana Carolina
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ fontSize: 10, color: C.smoke }}>Studio M</span>
              <span style={{ fontSize: 10, color: C.mist }}>·</span>
              <I n="lock" s={10} c={C.mist} />
              <span style={{ fontSize: 10, color: C.smoke }}>
                Galeria privada
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          {sel.size > 0 && (
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, color: C.white, fontWeight: 700 }}>
                {sel.size} selecionado{sel.size > 1 ? 's' : ''}
              </div>
              <div style={{ fontSize: 12, color: C.gold }}>
                R$ {total.toFixed(2)}
              </div>
            </div>
          )}
          <button
            className="btn btn-gold"
            disabled={sel.size === 0}
            onClick={() => setShowPay(true)}
          >
            <I n="bag" s={13} c={C.obs} /> Finalizar
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          padding: '0 22px',
          borderBottom: `1px solid ${C.steel}22`,
        }}
      >
        {[
          { id: 'all', l: 'Todos' },
          { id: 'photos', l: `Fotos (${PHOTOS.length})` },
          { id: 'videos', l: `Vídeos (${VIDEOS.length})` },
          { id: 'favs', l: `Favoritos (${favs.size})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              background: 'none',
              border: 'none',
              padding: '10px 15px',
              fontSize: 11,
              cursor: 'pointer',
              color: tab === t.id ? C.gold : C.smoke,
              borderBottom:
                tab === t.id ? `2px solid ${C.gold}` : '2px solid transparent',
              fontFamily: 'inherit',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: 500,
            }}
          >
            {t.l}
          </button>
        ))}
      </div>

      {/* Upsell */}
      {ups && (
        <div style={{ padding: '9px 22px' }}>
          <div className="upsell">
            <I n={ups.icon} s={14} c={C.gold} />
            <span style={{ fontSize: 12, color: C.gold }}>{ups.msg}</span>
          </div>
        </div>
      )}

      {/* Grid */}
      <div style={{ padding: '14px 22px' }}>
        <div style={{ columns: 'repeat(auto-fill, 195px)', columnGap: 5 }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                breakInside: 'avoid',
                marginBottom: 5,
                position: 'relative',
              }}
            >
              <div
                className="gitem"
                style={{
                  aspectRatio: item.type === 'video' ? '16/9' : '3/2',
                  border: sel.has(item.id)
                    ? `2px solid ${C.gold}`
                    : '2px solid transparent',
                  transition: 'border-color 0.15s',
                }}
                onClick={() => (item.type === 'photo' ? setLb(item) : null)}
              >
                <img src={item.thumb} alt={item.name} />
                <div className="wm">
                  <div className="wmt">
                    Studio M · @studio_m · Studio M · @studio_m · Studio M
                  </div>
                </div>
                {item.type === 'video' && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        background: '#0A0A0B99',
                        border: `1px solid ${C.gold}55`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <I n="play" s={17} c={C.gold} />
                    </div>
                  </div>
                )}
                <div className="ghov">
                  <div style={{ fontSize: 12, color: C.gold, fontWeight: 700 }}>
                    R$ {item.price.toFixed(2)}
                  </div>
                  <div style={{ fontSize: 10, color: '#FAFAF877' }}>
                    {item.name}
                  </div>
                </div>
                {/* Select */}
                <div
                  className={`selc ${sel.has(item.id) ? 'on' : ''}`}
                  style={{ cursor: 'pointer', pointerEvents: 'all' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(item.id);
                  }}
                >
                  {sel.has(item.id) && <I n="chk" s={11} c={C.obs} />}
                </div>
                {/* Fav */}
                <div
                  style={{
                    position: 'absolute',
                    top: 9,
                    left: 9,
                    cursor: 'pointer',
                    zIndex: 4,
                    opacity: favs.has(item.id) ? 1 : 0,
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = favs.has(item.id)
                      ? '1'
                      : '0';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFav(item.id);
                  }}
                >
                  <I
                    n="heart"
                    s={14}
                    c={C.rose}
                    fill={favs.has(item.id) ? C.rose : 'none'}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lb && (
        <div
          className="modal-bg"
          style={{ padding: 0 }}
          onClick={() => setLb(null)}
        >
          <div
            style={{ position: 'relative', maxWidth: '90vw' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lb.src}
              alt=""
              style={{
                maxWidth: '88vw',
                maxHeight: '84vh',
                objectFit: 'contain',
                borderRadius: 3,
              }}
            />
            <div className="wm" style={{ position: 'fixed' }}>
              <div className="wmt" style={{ fontSize: 18 }}>
                Studio M · @studio_m · Studio M · @studio_m · Studio M
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top,#0A0A0BCC,transparent)',
                padding: '18px 15px 12px',
                borderRadius: '0 0 3px 3px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: C.white, fontWeight: 500 }}>
                  {lb.name}
                </div>
                <div style={{ fontSize: 12, color: C.gold }}>
                  R$ {lb.price.toFixed(2)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 7 }}>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => toggleFav(lb.id)}
                >
                  <I
                    n="heart"
                    s={12}
                    c={favs.has(lb.id) ? C.rose : C.smoke}
                    fill={favs.has(lb.id) ? C.rose : 'none'}
                  />
                </button>
                <button
                  className="btn btn-gold btn-sm"
                  onClick={() => {
                    toggle(lb.id);
                    setLb(null);
                  }}
                >
                  {sel.has(lb.id) ? 'Remover' : 'Selecionar'}
                </button>
              </div>
            </div>
            <button
              className="btn btn-ghost"
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                background: '#0A0A0BAA',
                border: 'none',
                width: 32,
                height: 32,
                padding: 0,
                borderRadius: '50%',
              }}
              onClick={() => setLb(null)}
            >
              <I n="x" s={13} />
            </button>
          </div>
        </div>
      )}

      {/* Payment modal */}
      {showPay && (
        <div className="modal-bg">
          <div className="modal-box" style={{ maxWidth: 460, padding: 0 }}>
            <div
              style={{
                padding: '20px 24px 16px',
                borderBottom: `1px solid ${C.steel}22`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div
                  className="d"
                  style={{ fontSize: 22, fontWeight: 400, color: C.white }}
                >
                  Finalizar Pedido
                </div>
                <button
                  className="btn btn-ghost"
                  style={{
                    width: 28,
                    height: 28,
                    padding: 0,
                    borderRadius: '50%',
                  }}
                  onClick={() => setShowPay(false)}
                >
                  <I n="x" s={13} />
                </button>
              </div>
              <div style={{ fontSize: 11, color: C.smoke, marginTop: 2 }}>
                {selItems.length} arquivo{selItems.length > 1 ? 's' : ''}
              </div>
            </div>
            <div
              style={{
                padding: '18px 24px',
                maxHeight: '55vh',
                overflowY: 'auto',
              }}
            >
              {/* Items */}
              <div style={{ marginBottom: 15 }}>
                {selItems.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '6px 0',
                      borderBottom: `1px solid ${C.steel}18`,
                    }}
                  >
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 7 }}
                    >
                      <I
                        n={item.type === 'video' ? 'vid' : 'img'}
                        s={12}
                        c={C.mist}
                      />
                      <span style={{ fontSize: 11, color: C.smoke }}>
                        {item.name}
                      </span>
                    </div>
                    <span style={{ fontSize: 12, color: C.white }}>
                      R$ {item.price.toFixed(2)}
                    </span>
                  </div>
                ))}
                {selItems.length > 5 && (
                  <div
                    style={{ fontSize: 10, color: C.mist, padding: '5px 0' }}
                  >
                    + {selItems.length - 5} mais
                  </div>
                )}
              </div>
              {/* Coupon */}
              <div style={{ marginBottom: 15 }}>
                <div style={{ display: 'flex', gap: 7 }}>
                  <input
                    className="inp"
                    style={{ flex: 1 }}
                    placeholder="Código do cupom"
                    value={couponInput}
                    onChange={(e) =>
                      setCouponInput(e.target.value.toUpperCase())
                    }
                  />
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      couponInput === 'STUDIO10'
                        ? setCouponOk(true)
                        : setCouponInput('')
                    }
                  >
                    Aplicar
                  </button>
                </div>
                {couponOk && (
                  <div
                    style={{
                      fontSize: 11,
                      color: C.ok,
                      marginTop: 5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <I n="chk" s={10} c={C.ok} /> Cupom STUDIO10 — 10% de
                    desconto!
                  </div>
                )}
              </div>
              {/* Totals */}
              <div
                style={{
                  background: C.graph,
                  borderRadius: 3,
                  padding: '12px 15px',
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    color: C.smoke,
                    marginBottom: 5,
                  }}
                >
                  <span>Subtotal</span>
                  <span>R$ {sub.toFixed(2)}</span>
                </div>
                {couponOk && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12,
                      color: C.ok,
                      marginBottom: 5,
                    }}
                  >
                    <span>Desconto (10%)</span>
                    <span>-R$ {disc.toFixed(2)}</span>
                  </div>
                )}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: 8,
                    borderTop: `1px solid ${C.steel}33`,
                    marginTop: 4,
                  }}
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 700, color: C.white }}
                  >
                    Total
                  </span>
                  <span className="d" style={{ fontSize: 20, color: C.gold }}>
                    R$ {total.toFixed(2)}
                  </span>
                </div>
              </div>
              {/* Methods */}
              <div style={{ marginBottom: 14 }}>
                <div
                  style={{
                    fontSize: 10,
                    color: C.smoke,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 9,
                  }}
                >
                  Forma de pagamento
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gap: 7,
                  }}
                >
                  {[
                    { id: 'pix', l: 'PIX', icon: 'pix', sub: 'Imediato' },
                    { id: 'credito', l: 'Cartão', icon: 'zap', sub: 'Até 12×' },
                    {
                      id: 'mp',
                      l: 'Mercado Pago',
                      icon: 'bag',
                      sub: 'Saldo MP',
                    },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMethod(m.id)}
                      style={{
                        padding: '11px 7px',
                        border: `1px solid ${
                          method === m.id ? C.gold : `${C.steel}44`
                        }`,
                        background:
                          method === m.id ? `${C.gold}0D` : 'transparent',
                        color: method === m.id ? C.gold : C.smoke,
                        borderRadius: 3,
                        cursor: 'pointer',
                        fontSize: 10,
                        fontFamily: 'inherit',
                        textAlign: 'center',
                        transition: 'all 0.2s',
                      }}
                    >
                      <I
                        n={m.icon}
                        s={15}
                        c={method === m.id ? C.gold : C.mist}
                      />
                      <div style={{ fontWeight: 600, marginTop: 4 }}>{m.l}</div>
                      <div style={{ fontSize: 9, opacity: 0.7, marginTop: 1 }}>
                        {m.sub}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              {method === 'pix' && (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '13px 0',
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: 130,
                      height: 130,
                      background: C.white,
                      borderRadius: 3,
                      margin: '0 auto 10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ textAlign: 'center', padding: 8 }}>
                      <I n="pix" s={32} c={C.obs} />
                      <div
                        style={{
                          fontSize: 9,
                          color: C.obs,
                          marginTop: 4,
                          fontWeight: 700,
                        }}
                      >
                        R$ {total.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ fontSize: 11, color: C.smoke, marginBottom: 8 }}
                  >
                    Válido por 30 minutos
                  </div>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ width: '100%' }}
                  >
                    <I n="copy" s={11} /> Copiar código PIX
                  </button>
                </div>
              )}
              {method === 'credito' && (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 9,
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <label className="lbl">Número do cartão</label>
                    <input className="inp" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 9,
                    }}
                  >
                    <div>
                      <label className="lbl">Validade</label>
                      <input className="inp" placeholder="MM/AA" />
                    </div>
                    <div>
                      <label className="lbl">CVV</label>
                      <input className="inp" placeholder="000" />
                    </div>
                  </div>
                  <div>
                    <label className="lbl">Nome no cartão</label>
                    <input className="inp" placeholder="ANA CAROLINA SILVA" />
                  </div>
                  <div>
                    <label className="lbl">Parcelas</label>
                    <select className="inp">
                      <option>1× de R$ {total.toFixed(2)} sem juros</option>
                      <option>
                        2× de R$ {(total / 2).toFixed(2)} sem juros
                      </option>
                      <option>
                        3× de R$ {(total / 3).toFixed(2)} sem juros
                      </option>
                    </select>
                  </div>
                </div>
              )}
            </div>
            <div
              style={{
                padding: '14px 24px 20px',
                borderTop: `1px solid ${C.steel}22`,
                display: 'flex',
                gap: 9,
              }}
            >
              <button
                className="btn btn-ghost"
                style={{ flex: 1 }}
                onClick={() => setShowPay(false)}
              >
                Voltar
              </button>
              <button
                className="btn btn-gold"
                style={{ flex: 2 }}
                onClick={() => {
                  setShowPay(false);
                  setPaid(true);
                }}
              >
                {method === 'pix' ? (
                  <>
                    <I n="chk" s={12} c={C.obs} /> Já paguei
                  </>
                ) : (
                  <>
                    <I n="lock" s={12} c={C.obs} /> Pagar R$ {total.toFixed(2)}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Landing = ({ onEnter }) => (
  <div
    style={{
      minHeight: '100vh',
      background: C.obs,
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '56px 24px',
        textAlign: 'center',
        background: `radial-gradient(ellipse at 50% -10%,${C.gold}09,transparent 68%)`,
      }}
    >
      <div style={{ marginBottom: 26, animation: 'fadeUp 0.5s ease both' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
            padding: '6px 16px',
            background: `${C.gold}10`,
            border: `1px solid ${C.gold}25`,
            borderRadius: 2,
          }}
        >
          <I n="cam" s={13} c={C.gold} />
          <span
            style={{
              fontSize: 11,
              color: C.gold,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            Studio M
          </span>
        </div>
      </div>
      <h1
        className="d"
        style={{
          fontSize: 'clamp(36px,6.5vw,76px)',
          fontWeight: 300,
          lineHeight: 1.08,
          color: C.white,
          marginBottom: 18,
          animation: 'fadeUp 0.6s ease both',
          letterSpacing: '-0.02em',
        }}
      >
        Venda suas fotos
        <br />
        <em style={{ color: C.gold, fontStyle: 'italic' }}>com elegância</em>
      </h1>
      <p
        style={{
          fontSize: 14,
          color: C.smoke,
          maxWidth: 480,
          lineHeight: 1.78,
          marginBottom: 40,
          fontWeight: 300,
          animation: 'fadeUp 0.7s ease both',
        }}
      >
        Galerias privadas e protegidas. Seleção, pagamento automático e entrega
        instantânea de fotos e vídeos em alta resolução.
      </p>
      <div
        style={{
          display: 'flex',
          gap: 13,
          flexWrap: 'wrap',
          justifyContent: 'center',
          animation: 'fadeUp 0.8s ease both',
        }}
      >
        <button
          className="btn btn-gold"
          style={{ fontSize: 13, padding: '13px 34px' }}
          onClick={() => onEnter('dashboard')}
        >
          <I n="home" s={14} c={C.obs} /> Acessar Dashboard
        </button>
        <button
          className="btn btn-outline"
          style={{ fontSize: 13, padding: '13px 34px' }}
          onClick={() => onEnter('client')}
        >
          <I n="eye" s={14} c={C.gold} /> Galeria do Cliente
        </button>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 48,
          marginTop: 64,
          flexWrap: 'wrap',
          justifyContent: 'center',
          animation: 'fadeUp 0.9s ease both',
        }}
      >
        {[
          ['4.200+', 'fotos entregues'],
          ['R$ 89k', 'faturado este mês'],
          ['98%', 'clientes satisfeitos'],
        ].map(([n, l]) => (
          <div key={l} style={{ textAlign: 'center' }}>
            <div
              className="d"
              style={{ fontSize: 32, fontWeight: 300, color: C.gold }}
            >
              {n}
            </div>
            <div
              style={{
                fontSize: 10,
                color: C.mist,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginTop: 3,
              }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ display: 'flex', gap: 3, height: 180, overflow: 'hidden' }}>
      {PHOTOS.slice(0, 9).map((p, i) => (
        <div
          key={p.id}
          style={{ flex: [0, 3, 6].includes(i) ? 2 : 1, overflow: 'hidden' }}
        >
          <img
            src={p.thumb}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.52) saturate(0.7)',
            }}
          />
        </div>
      ))}
    </div>
    <div
      style={{
        borderTop: `1px solid ${C.steel}22`,
        padding: '16px 22px',
        display: 'flex',
        justifyContent: 'center',
        gap: 32,
        flexWrap: 'wrap',
        background: C.carbon,
      }}
    >
      {[
        { href: 'tel:15998076359', icon: 'phone', label: '(15) 9 9807-6359' },
        {
          href: 'mailto:m.studio.fotos@gmail.com',
          icon: 'mail',
          label: 'm.studio.fotos@gmail.com',
        },
        { href: 'https://wa.me/5515998076359', icon: 'wa', label: 'WhatsApp' },
      ].map((f) => (
        <a
          key={f.label}
          href={f.href}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            color: C.smoke,
            fontSize: 12,
            textDecoration: 'none',
          }}
        >
          <I n={f.icon} s={13} c={C.gold} />
          {f.label}
        </a>
      ))}
    </div>
  </div>
);

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState('landing');
  const [page, setPage] = useState('dash');
  const [galDet, setGalDet] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notif, showNotif] = useNotif();

  const handleNav = (id) => {
    setPage(id);
    setGalDet(null);
    setMenuOpen(false);
  };

  const renderPage = () => {
    if (galDet)
      return (
        <GalleryDetail
          gallery={galDet}
          onBack={() => setGalDet(null)}
          showNotif={showNotif}
        />
      );
    switch (page) {
      case 'dash':
        return <Dashboard onNav={handleNav} showNotif={showNotif} />;
      case 'galleries':
        return <GalleriesView onOpen={setGalDet} showNotif={showNotif} />;
      case 'clients':
        return <ClientsView showNotif={showNotif} />;
      case 'orders':
        return <OrdersView />;
      case 'packages':
        return <PackagesView showNotif={showNotif} />;
      case 'products':
        return <ProductsView />;
      case 'marketing':
        return <MarketingView showNotif={showNotif} />;
      case 'reports':
        return <ReportsView />;
      case 'ai':
        return <AIView />;
      case 'saas':
        return <SaasView />;
      case 'settings':
        return <SettingsView showNotif={showNotif} />;
      default:
        return <Dashboard onNav={handleNav} showNotif={showNotif} />;
    }
  };

  if (view === 'landing')
    return (
      <>
        <GS />
        <Landing
          C={C}
          I={I}
          PHOTOS={PHOTOS}
          onEnter={(v) => setView(v === 'client' ? 'client' : 'dashboard')}
        />
      </>
    );
  if (view === 'client')
    return (
      <>
        <GS />
        <ClientGallery
          C={C}
          I={I}
          PHOTOS={PHOTOS}
          VIDEOS={VIDEOS}
          onBack={() => setView('landing')}
        />
      </>
    );

  return (
    <>
      <GS />
      <div style={{ display: 'flex', minHeight: '100vh', background: C.obs }}>
        <Sidebar
          active={page}
          onNav={handleNav}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />

        <div style={{ flex: 1, minWidth: 0, overflow: 'auto' }}>
          {/* Topbar */}
          <div
            style={{
              padding: '11px 22px',
              borderBottom: `1px solid ${C.steel}22`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'sticky',
              top: 0,
              background: `${C.obs}EE`,
              backdropFilter: 'blur(12px)',
              zIndex: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <button
                className="btn btn-ghost"
                style={{ padding: '7px 10px' }}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <I n="menu" s={15} />
              </button>
              <div
                style={{
                  fontSize: 11,
                  color: C.smoke,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {galDet
                  ? galDet.name
                  : page.charAt(0).toUpperCase() + page.slice(1)}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setView('client')}
              >
                <I n="eye" s={12} /> Prévia
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => showNotif('Nenhuma notificação nova.')}
              >
                <I n="bell" s={14} />
              </button>
              <button
                onClick={() => setView('landing')}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${C.gold}, ${C.goldL})`,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  className="d"
                  style={{ fontSize: 13, color: C.obs, fontWeight: 500 }}
                >
                  M
                </span>
              </button>
            </div>
          </div>

          <div style={{ minHeight: 'calc(100vh - 51px)' }}>{renderPage()}</div>
        </div>
      </div>

      {notif && (
        <div className="notif">
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              background: `${C.ok}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <I n="chk" s={13} c={C.ok} />
          </div>
          <span style={{ fontSize: 13, color: C.white }}>{notif}</span>
        </div>
      )}
    </>
  );
}
