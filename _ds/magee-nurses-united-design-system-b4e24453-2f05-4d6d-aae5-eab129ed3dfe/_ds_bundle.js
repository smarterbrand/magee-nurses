/* @ds-bundle: {"format":3,"namespace":"MageeNursesUnitedDesignSystem_b4e244","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Swoosh","sourcePath":"components/brand/Swoosh.jsx"},{"name":"MemberCard","sourcePath":"components/content/MemberCard.jsx"},{"name":"Quote","sourcePath":"components/content/Quote.jsx"},{"name":"Stat","sourcePath":"components/content/Stat.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"f6c003222609","components/brand/Swoosh.jsx":"95fe11dd026d","components/content/MemberCard.jsx":"521d6a8cdd13","components/content/Quote.jsx":"b4ecd336e13c","components/content/Stat.jsx":"a0ec31287cdf","components/core/Button.jsx":"a4379e707782","components/core/Eyebrow.jsx":"ea722f686d1d","components/core/Input.jsx":"a81515541a7e","components/core/Tag.jsx":"bc97e0512141","ui_kits/social/parts.jsx":"b4883352de74","ui_kits/website/parts.jsx":"47e5d9dacc44"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MageeNursesUnitedDesignSystem_b4e244 = window.MageeNursesUnitedDesignSystem_b4e244 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The Magee Nurses & Advanced Practitioners United wordmark logo.
 * Inlined SVG so it recolors to any brand color via `color`. The mark
 * already contains the full identity; the `tagline` variant adds the
 * "Unite. Fight. Win." lockup framed by the signature horizontal rules.
 */
const LOGO_VIEWBOX = '0 0 317.26 98.19';
const LOGO_RATIO = 317.26 / 98.19;
const LOGO_INNER = `<g><g><path d="M14.35.49l3.26,13.76h1.12L21.93.49h13.28v32.58h-8.75V11.43h-1.17l-3.31,14.15h-9.09l-3.36-14.15h-1.12v21.64H.15V.49h14.2Z"/><path d="M59.01.49l7.1,32.58h-8.56l-1.22-5.59h-8.85l-1.22,5.59h-7.98L45.39.49h13.62ZM49.14,19.94h5.54l-2.19-10.07h-1.17l-2.19,10.07Z"/><path d="M80.37,0c8.17,0,11.77,4.77,11.77,12.01v2.09h-9v-2.09c0-2.72-.78-3.99-2.87-3.99h-.49c-1.95,0-2.92,1.26-2.92,3.99v9.19c0,3.11,1.02,4.33,2.97,4.33h.49c2.09,0,2.97-1.22,2.97-4.33v-2.97h9v14.83h-6.91v-2.43h-1.12c-1.41,1.95-3.45,2.92-6.32,2.92h-.49c-6.42,0-9.58-4.28-9.58-12.35v-9.19c0-7.25,3.94-12.01,12.01-12.01h.49Z"/><path d="M116.98.49v7.54h-11.38v4.77h9.53v7.25h-9.53v5.5h11.62v7.54h-20.62V.49h20.38Z"/><path d="M141.45.49v7.54h-11.38v4.77h9.53v7.25h-9.53v5.5h11.62v7.54h-20.62V.49h20.38Z"/><path d="M164.55.49l7.78,18.82h.97V.49h7.78v32.58h-10.94l-7.78-18.82h-.97v18.82h-7.78V.49h10.94Z"/><path d="M194.38.49v20.86c0,2.53.73,4.08,3.06,4.08h.49c2.33,0,3.06-1.56,3.06-4.08V.49h9v20.86c0,7.83-4.38,12.21-12.06,12.21h-.49c-7.68,0-12.06-4.38-12.06-12.21V.49h9Z"/><path d="M226.9.49c6.95,0,11.04,3.26,11.04,9.73v1.95c0,3.65-1.31,6.32-3.65,7.97l4.91,12.94h-9.29l-4.18-10.94h-2.48v10.94h-9V.49h12.64ZM223.26,14.83h2.82c1.7,0,3.11-.97,3.11-3.16v-.97c0-2.04-1.41-2.97-3.11-2.97h-2.82v7.1Z"/><path d="M253.45,0c6.76,0,11.57,3.45,11.57,9.53v1.51h-9v-1.51c0-1.22-.58-2.63-2.67-2.63h-.29c-1.95,0-2.67,1.17-2.67,2.14v.58c0,1.46.92,2.33,5.64,4.04,6.32,2.29,9.34,5.01,9.34,10.16v.49c0,5.01-3.55,9.24-12.01,9.24h-.49c-8.07,0-12.11-4.38-12.11-10.46v-1.31h9v1.36c0,2.33,1.26,3.45,3.26,3.45h.29c1.99,0,3.06-.97,3.06-2.24v-.29c0-1.31-1.17-2.53-6.81-4.38-5.69-1.85-8.17-4.72-8.17-9.48v-1.02c0-5.88,4.28-9.19,11.57-9.19h.49Z"/><path d="M289.22.49v7.54h-11.38v4.77h9.53v7.25h-9.53v5.5h11.62v7.54h-20.62V.49h20.38Z"/><path d="M305.25,0c6.76,0,11.57,3.45,11.57,9.53v1.51h-9v-1.51c0-1.22-.58-2.63-2.67-2.63h-.29c-1.95,0-2.67,1.17-2.67,2.14v.58c0,1.46.92,2.33,5.64,4.04,6.32,2.29,9.34,5.01,9.34,10.16v.49c0,5.01-3.55,9.24-12.01,9.24h-.49c-8.07,0-12.11-4.38-12.11-10.46v-1.31h9v1.36c0,2.33,1.26,3.45,3.26,3.45h.29c1.99,0,3.06-.97,3.06-2.24v-.29c0-1.31-1.17-2.53-6.81-4.38-5.69-1.85-8.17-4.72-8.17-9.48v-1.02c0-5.88,4.28-9.19,11.57-9.19h.49Z"/></g><g><path d="M6.52,40.51c3.66,0,5.83,1.59,5.83,4.83v.3h-4.57v-.3c0-.7-.47-1.22-1.26-1.22h-.25c-.79,0-1.26.52-1.26,1.22v.27c0,1.05.44,1.52,1.56,1.52h7.16v3.41h-.89v6.9h-4.57v-1.25h-.52c-.81,1.02-2.03,1.5-3.46,1.5h-.25c-2.74,0-4.05-1.62-4.05-3.69v-1.5c0-1.57.59-2.59,1.95-3.39v-.55c-1.06-.8-1.51-1.77-1.51-2.96v-.7c0-2.82,2.2-4.41,5.83-4.41h.25ZM4.57,52.22v.27c0,1.2.79,1.57,1.73,1.57h.25c.94,0,1.73-.32,1.73-1.32v-2.19h-1.95c-.96,0-1.75.35-1.75,1.67Z"/><path d="M28.96,40.76l3.61,16.7h-4.35l-.62-2.87h-4.5l-.62,2.87h-4.05l3.61-16.7h6.92ZM23.94,50.72h2.82l-1.11-5.16h-.59l-1.11,5.16Z"/><path d="M39.98,40.76c4.27,0,6.72,1.62,6.72,6.6v3.61c0,4.73-2.45,6.48-6.72,6.48h-5.81v-16.7h5.81ZM38.67,53.59h1.31c1.63,0,2.15-.65,2.15-2.62v-3.61c0-2.07-.52-2.74-2.15-2.74h-1.31v8.97Z"/><path d="M52.16,40.76l2.25,11.56h.62l2.25-11.56h4.05l-3.24,16.7h-7.16l-3.24-16.7h4.47Z"/><path d="M71.97,40.76l3.61,16.7h-4.35l-.62-2.87h-4.5l-.62,2.87h-4.05l3.61-16.7h6.92ZM66.96,50.72h2.82l-1.11-5.16h-.59l-1.11,5.16Z"/><path d="M82.74,40.76l3.95,9.64h.49v-9.64h3.95v16.7h-5.56l-3.95-9.64h-.49v9.64h-3.95v-16.7h5.56Z"/><path d="M99.84,40.51c4.15,0,5.98,2.42,5.98,6.08v1.15h-4.57v-1.15c0-1.35-.4-1.97-1.46-1.97h-.25c-.99,0-1.48.62-1.48,1.97v4.91c0,1.49.52,2.09,1.51,2.09h.25c1.06,0,1.51-.6,1.51-2.09v-.75h4.57v.75c0,4.06-1.85,6.2-6.05,6.2h-.25c-4.1,0-6.1-2.14-6.1-6.2v-4.91c0-3.66,2-6.08,6.1-6.08h.25Z"/><path d="M118.59,40.76v3.86h-5.78v2.44h4.84v3.71h-4.84v2.82h5.9v3.86h-10.47v-16.7h10.35Z"/><path d="M126.87,40.76c4.27,0,6.72,1.62,6.72,6.6v3.61c0,4.73-2.45,6.48-6.72,6.48h-5.81v-16.7h5.81ZM125.56,53.59h1.31c1.63,0,2.15-.65,2.15-2.62v-3.61c0-2.07-.52-2.74-2.15-2.74h-1.31v8.97Z"/><path d="M145.65,40.76c4.59,0,6.1,1.87,6.1,5.16v1.25c0,3.36-1.53,5.18-6.1,5.18h-1.43v5.11h-4.57v-16.7h6ZM144.21,48.48h1.19c1.26,0,1.78-.32,1.78-1.5v-.87c0-1.17-.52-1.5-1.78-1.5h-1.19v3.86Z"/><path d="M160.52,40.76c3.53,0,5.61,1.67,5.61,4.98v1c0,1.87-.67,3.24-1.85,4.09l2.5,6.63h-4.72l-2.12-5.61h-1.26v5.61h-4.57v-16.7h6.42ZM158.67,48.11h1.43c.86,0,1.58-.5,1.58-1.62v-.5c0-1.05-.72-1.52-1.58-1.52h-1.43v3.64Z"/><path d="M177.89,40.76l3.61,16.7h-4.35l-.62-2.87h-4.5l-.62,2.87h-4.05l3.61-16.7h6.92ZM172.87,50.72h2.82l-1.11-5.16h-.59l-1.11,5.16Z"/><path d="M188.83,40.51c4.15,0,5.98,2.42,5.98,6.08v1.15h-4.57v-1.15c0-1.35-.39-1.97-1.46-1.97h-.25c-.99,0-1.48.62-1.48,1.97v4.91c0,1.49.52,2.09,1.51,2.09h.25c1.06,0,1.51-.6,1.51-2.09v-.75h4.57v.75c0,4.06-1.85,6.2-6.05,6.2h-.25c-4.1,0-6.1-2.14-6.1-6.2v-4.91c0-3.66,2-6.08,6.1-6.08h.25Z"/><path d="M208.3,40.76v3.86h-3.93v12.83h-4.57v-12.83h-3.93v-3.86h12.43Z"/><path d="M219.6,40.76v3.86h-2.74v8.97h2.74v3.86h-10.05v-3.86h2.74v-8.97h-2.74v-3.86h10.05Z"/><path d="M233.26,40.76v3.86h-3.93v12.83h-4.57v-12.83h-3.93v-3.86h12.43Z"/><path d="M244.55,40.76v3.86h-2.74v8.97h2.74v3.86h-10.05v-3.86h2.74v-8.97h-2.74v-3.86h10.05Z"/><path d="M252.9,40.51c3.75,0,6.25,2.02,6.25,5.83v5.68c0,3.76-2.5,5.68-6.25,5.68h-.25c-3.75,0-6.25-1.92-6.25-5.68v-5.68c0-3.81,2.5-5.83,6.25-5.83h.25ZM250.97,46.64v4.91c0,1.29.4,2.04,1.68,2.04h.25c1.21,0,1.68-.75,1.68-2.04v-4.91c0-1.25-.47-2.02-1.68-2.02h-.25c-1.28,0-1.68.77-1.68,2.02Z"/><path d="M267.06,40.76l3.95,9.64h.49v-9.64h3.95v16.7h-5.56l-3.95-9.64h-.49v9.64h-3.95v-16.7h5.56Z"/><path d="M288.53,40.76v3.86h-5.78v2.44h4.84v3.71h-4.84v2.82h5.9v3.86h-10.47v-16.7h10.35Z"/><path d="M297.42,40.76c3.53,0,5.61,1.67,5.61,4.98v1c0,1.87-.67,3.24-1.85,4.09l2.5,6.63h-4.72l-2.12-5.61h-1.26v5.61h-4.57v-16.7h6.42ZM295.57,48.11h1.43c.87,0,1.58-.5,1.58-1.62v-.5c0-1.05-.72-1.52-1.58-1.52h-1.43v3.64Z"/><path d="M311.21,40.51c3.43,0,5.88,1.77,5.88,4.88v.77h-4.57v-.77c0-.62-.3-1.35-1.36-1.35h-.15c-.99,0-1.36.6-1.36,1.1v.3c0,.75.47,1.2,2.87,2.07,3.21,1.17,4.74,2.57,4.74,5.21v.25c0,2.57-1.8,4.73-6.1,4.73h-.25c-4.1,0-6.15-2.24-6.15-5.36v-.67h4.57v.7c0,1.2.64,1.77,1.66,1.77h.15c1.01,0,1.56-.5,1.56-1.15v-.15c0-.67-.59-1.29-3.46-2.24-2.89-.95-4.15-2.42-4.15-4.86v-.52c0-3.02,2.17-4.71,5.88-4.71h.25Z"/></g><g><g><path d="M9.22,65.11v20.87c0,2.53.73,4.09,3.06,4.09h.49c2.33,0,3.06-1.56,3.06-4.09v-20.87h9v20.87c0,7.83-4.38,12.21-12.06,12.21h-.49c-7.69,0-12.06-4.38-12.06-12.21v-20.87h9Z"/><path d="M40.04,65.11l7.78,18.83h.97v-18.83h7.78v32.59h-10.95l-7.78-18.83h-.97v18.83h-7.78v-32.59h10.95Z"/><path d="M80.18,65.11v7.54h-5.4v17.51h5.4v7.54h-19.8v-7.54h5.4v-17.51h-5.4v-7.54h19.8Z"/><path d="M107.33,65.11v7.54h-7.73v25.05h-9v-25.05h-7.73v-7.54h24.47Z"/><path d="M130.74,65.11v7.54h-11.38v4.77h9.53v7.25h-9.53v5.5h11.63v7.54h-20.63v-32.59h20.38Z"/><path d="M146.26,65.11c8.42,0,13.23,3.16,13.23,12.89v7.05c0,9.24-4.82,12.65-13.23,12.65h-11.43v-32.59h11.43ZM143.68,90.17h2.58c3.21,0,4.23-1.26,4.23-5.11v-7.05c0-4.04-1.02-5.35-4.23-5.35h-2.58v17.51Z"/></g><rect x="162.48" y="65.11" width="154.78" height="2.5"/></g></g>`;
function Logo({
  variant = 'logo',
  tagline = 'Unite. Fight. Win.',
  size = 'md',
  color = 'currentColor',
  accent,
  style,
  ...rest
}) {
  const widths = {
    sm: 104,
    md: 156,
    lg: 248,
    xl: 372
  };
  const w = widths[size] || widths.md;
  const h = Math.round(w / LOGO_RATIO * 100) / 100;
  const mark = /*#__PURE__*/React.createElement("svg", {
    viewBox: LOGO_VIEWBOX,
    width: w,
    height: h,
    fill: color,
    role: "img",
    "aria-label": "Magee Nurses & Advanced Practitioners United",
    style: {
      display: 'block'
    },
    dangerouslySetInnerHTML: {
      __html: LOGO_INNER
    }
  });
  if (variant !== 'tagline') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-block',
        ...style
      }
    }, rest), mark);
  }
  const rule = /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: 3,
      background: color,
      width: '100%'
    }
  });
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      gap: '0.55em',
      width: w,
      ...style
    }
  }, rest), mark, rule, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: Math.max(10, Math.round(w * 0.072)),
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      textAlign: 'justify',
      color: accent || color
    }
  }, tagline), rule);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/Swoosh.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The SEIU swoosh — a legacy graphic element reinvigorated for 2025+.
 * Fluid, adaptable, always moving upward and forward. Used as a backdrop
 * accent behind subjects/headlines, never dominant, always full-bleed to
 * suggest expansion beyond the canvas. Solid fill sits behind the subject;
 * outline can sit on top of subject/headline (below detail text).
 *
 * NOTE: reconstructed path pending the official brand vector.
 */
function Swoosh({
  variant = 'solid',
  color = 'var(--seiu-purple)',
  width = '100%',
  height,
  flip = false,
  strokeWidth = 6,
  style,
  ...rest
}) {
  const path = 'M12 268 C 150 150 360 96 632 70 C 360 150 196 206 96 290 C 70 286 36 280 12 268 Z';
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 640 300",
    width: width,
    height: height,
    preserveAspectRatio: "none",
    "aria-hidden": "true",
    style: {
      display: 'block',
      overflow: 'visible',
      transform: flip ? 'scaleX(-1)' : undefined,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: variant === 'solid' ? color : 'none',
    stroke: variant === 'outline' ? color : 'none',
    strokeWidth: variant === 'outline' ? strokeWidth : 0
  }));
}
Object.assign(__ds_scope, { Swoosh });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Swoosh.jsx", error: String((e && e.message) || e) }); }

// components/content/MemberCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Member spotlight card: a portrait with a solid color caption bar
 * (name + role + optional eyebrow). Squared corners, no soft shadow —
 * the photo and color block do the work. Anchors the movement in real
 * people.
 */
function MemberCard({
  image,
  name,
  role,
  eyebrow,
  tone = 'ink',
  ratio = '3 / 4',
  style,
  ...rest
}) {
  const bar = {
    ink: {
      bg: 'var(--seiu-black)',
      fg: 'var(--seiu-stone)'
    },
    purple: {
      bg: 'var(--seiu-purple)',
      fg: 'var(--seiu-stone)'
    },
    gold: {
      bg: 'var(--seiu-gold)',
      fg: 'var(--seiu-black)'
    }
  }[tone] || {};
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      background: bar.bg,
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      overflow: 'hidden',
      background: 'var(--ink-800)'
    }
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name || '',
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      padding: '1rem 1.1rem 1.15rem',
      color: bar.fg
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 'var(--text-label)',
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      opacity: 0.8,
      marginBottom: '0.4rem'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'var(--text-display-sm)',
      lineHeight: 0.95,
      letterSpacing: 'var(--track-tight)',
      textTransform: 'uppercase'
    }
  }, name), role && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sm)',
      marginTop: '0.35rem',
      opacity: 0.9
    }
  }, role)));
}
Object.assign(__ds_scope, { MemberCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/MemberCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Quote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Member quote / testimonial. The quote is set in the display face
 * (statement voice). Attribution below in mono. Use on stone or dark.
 * Plainspoken, first-person — "something a worker would actually say."
 */
function Quote({
  quote,
  name,
  role,
  size = 'md',
  style,
  ...rest
}) {
  const fs = {
    sm: 'var(--text-display-sm)',
    md: 'var(--text-display-md)',
    lg: 'var(--text-display-lg)'
  }[size];
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: fs,
      lineHeight: 1.0,
      letterSpacing: 'var(--track-display)',
      textTransform: 'uppercase'
    }
  }, "\u201C", quote, "\u201D"), (name || role) && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.6em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '1.6rem',
      height: 3,
      background: 'var(--seiu-gold)',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 'var(--text-label)',
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase'
    }
  }, name, name && role ? ', ' : '', role)));
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Quote.jsx", error: String((e && e.message) || e) }); }

// components/content/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Big-number statistic block. Display-face figure with a mono label.
 * Grounded in material outcomes (the brand's "real dollars, real gains"
 * voice). Optional gold accent on the number.
 */
function Stat({
  value,
  label,
  accent = false,
  align = 'left',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'var(--text-display-lg)',
      lineHeight: 0.9,
      letterSpacing: 'var(--track-display)',
      textTransform: 'uppercase',
      color: accent ? 'var(--seiu-gold)' : 'inherit'
    }
  }, value), label && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '0.6rem',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 'var(--text-label)',
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      opacity: 0.85
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Primary action element. Defiant, high-contrast, slightly squared.
 * Press shrinks; hover darkens. Optional trailing arrow reinforces
 * forward motion. Variants map to the brand's high-contrast pairings.
 */
function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  full = false,
  children,
  style,
  disabled,
  ...rest
}) {
  const palette = {
    primary: {
      bg: 'var(--seiu-purple)',
      fg: 'var(--seiu-stone)',
      bd: 'var(--seiu-purple)',
      hover: 'var(--purple-700)'
    },
    gold: {
      bg: 'var(--seiu-gold)',
      fg: 'var(--seiu-black)',
      bd: 'var(--seiu-gold)',
      hover: 'var(--gold-600)'
    },
    ink: {
      bg: 'var(--seiu-black)',
      fg: 'var(--seiu-stone)',
      bd: 'var(--seiu-black)',
      hover: 'var(--ink-700)'
    },
    outline: {
      bg: 'transparent',
      fg: 'var(--seiu-black)',
      bd: 'var(--seiu-black)',
      hover: 'rgba(1,2,3,0.06)'
    },
    'outline-light': {
      bg: 'transparent',
      fg: 'var(--seiu-stone)',
      bd: 'var(--seiu-stone)',
      hover: 'rgba(242,238,233,0.12)'
    }
  }[variant] || {};
  const sizes = {
    sm: {
      pad: '0.5rem 0.9rem',
      fs: '0.75rem'
    },
    md: {
      pad: '0.85rem 1.4rem',
      fs: '0.8125rem'
    },
    lg: {
      pad: '1.05rem 1.9rem',
      fs: '0.9375rem'
    }
  }[size] || {};
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.6em',
      width: full ? '100%' : undefined,
      padding: sizes.pad,
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: sizes.fs,
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      color: palette.fg,
      background: hover && !disabled ? palette.hover : palette.bg,
      border: `2px solid ${palette.bd}`,
      borderRadius: 'var(--radius-pill)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transform: press && !disabled ? 'scale(var(--press-scale))' : 'scale(1)',
      transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
      ...style
    }
  }, rest), children, arrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700
    }
  }, "\u2192"));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow / kicker label. Mono, uppercase, wide tracking so it can
 * breathe. Optional leading rule or square marker. Used above headlines
 * and on detail text.
 */
function Eyebrow({
  marker = false,
  color = 'currentColor',
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.6em',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 'var(--text-eyebrow)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color,
      ...style
    }
  }, rest), marker && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '0.55em',
      height: '0.55em',
      background: 'var(--seiu-gold)',
      flex: 'none'
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Text input with an optional mono label above. Squared field, strong
 * 2px border that goes purple on focus. Pairs with Button for signup /
 * pledge / contact forms. Supports light fields on dark sections.
 */
function Input({
  label,
  type = 'text',
  onDark = false,
  style,
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || (label ? `in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const fg = onDark ? 'var(--seiu-stone)' : 'var(--seiu-black)';
  const border = focus ? 'var(--seiu-purple)' : onDark ? 'var(--border-on-dark)' : 'var(--seiu-black)';
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 'var(--text-label)',
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      color: fg
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-md)',
      color: fg,
      padding: '0.85rem 1rem',
      background: onDark ? 'transparent' : 'var(--white)',
      border: `2px solid ${border}`,
      borderRadius: 'var(--radius-sm)',
      outline: 'none',
      transition: 'border-color var(--dur-fast) var(--ease-out)'
    }
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small status / category tag. Squared, mono, high-contrast fill.
 */
function Tag({
  tone = 'purple',
  children,
  style,
  ...rest
}) {
  const tones = {
    purple: {
      bg: 'var(--seiu-purple)',
      fg: 'var(--seiu-stone)'
    },
    gold: {
      bg: 'var(--seiu-gold)',
      fg: 'var(--seiu-black)'
    },
    ink: {
      bg: 'var(--seiu-black)',
      fg: 'var(--seiu-stone)'
    },
    stone: {
      bg: 'var(--stone-200)',
      fg: 'var(--seiu-black)'
    },
    outline: {
      bg: 'transparent',
      fg: 'var(--seiu-black)',
      bd: 'var(--seiu-black)'
    }
  }[tone] || {};
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-block',
      padding: '0.3em 0.7em',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500,
      fontSize: 'var(--text-label)',
      letterSpacing: 'var(--track-label)',
      textTransform: 'uppercase',
      color: tones.fg,
      background: tones.bg,
      border: tones.bd ? `1.5px solid ${tones.bd}` : 'none',
      borderRadius: 'var(--radius-sm)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/parts.jsx
try { (() => {
/* Magee Nurses United — social / statement graphic templates.
   Each renders on a 1080×1080 canvas; the gallery scales them down.
   Built from design-system primitives. */
const DS = window.MageeNursesUnitedDesignSystem_b4e244;
const {
  Logo,
  Swoosh,
  Eyebrow,
  Quote,
  Stat,
  Tag
} = DS;
const SIZE = 1080;
function Frame({
  bg = 'var(--seiu-black)',
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: SIZE,
      height: SIZE,
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      color: 'var(--seiu-stone)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, children);
}
const pad = 72;
const cornerLogo = (color = 'var(--seiu-stone)') => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    left: pad,
    bottom: pad,
    display: 'flex',
    alignItems: 'center',
    gap: 22,
    zIndex: 5
  }
}, /*#__PURE__*/React.createElement(Logo, {
  variant: "logo",
  size: "lg",
  color: color
}), /*#__PURE__*/React.createElement("span", {
  style: {
    width: 2,
    height: 40,
    background: color,
    opacity: .5
  }
}), /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'var(--font-mono)',
    fontSize: 16,
    letterSpacing: '.12em',
    textTransform: 'uppercase',
    color
  }
}, "Unite. Fight. Win."));

/* 1 — Statement / value graphic */
function StatementGraphic() {
  return /*#__PURE__*/React.createElement(Frame, {
    bg: "var(--seiu-purple)"
  }, /*#__PURE__*/React.createElement(Swoosh, {
    color: "rgba(1,2,3,.18)",
    width: "120%",
    style: {
      position: 'absolute',
      left: '-10%',
      top: '22%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      top: pad,
      right: pad
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--seiu-gold)",
    marker: true
  }, "Winning for working people")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      top: 230,
      right: pad
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 168,
      lineHeight: .86,
      letterSpacing: '-.02em',
      textTransform: 'uppercase',
      margin: 0
    }
  }, "When we ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--seiu-gold)'
    }
  }, "fight"), " we win")), cornerLogo());
}

/* 2 — Victory graphic */
function VictoryGraphic() {
  return /*#__PURE__*/React.createElement(Frame, {
    bg: "var(--seiu-black)"
  }, /*#__PURE__*/React.createElement(Swoosh, {
    variant: "outline",
    color: "rgba(110,61,184,.55)",
    strokeWidth: 5,
    width: "130%",
    style: {
      position: 'absolute',
      left: '-12%',
      bottom: '8%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      top: pad
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "gold"
  }, "Victory")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      top: 220,
      right: pad
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 300,
      lineHeight: .82,
      letterSpacing: '-.02em',
      textTransform: 'uppercase',
      margin: 0,
      color: 'var(--seiu-gold)'
    }
  }, "We", /*#__PURE__*/React.createElement("br", null), "won"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 36,
      lineHeight: 1.3,
      maxWidth: 760,
      marginTop: 28,
      color: 'rgba(242,238,233,.9)'
    }
  }, "Magee nurses ratify a new contract with enforceable safe-staffing ratios.")), cornerLogo());
}

/* 3 — Worker testimonial (duotone portrait) */
function TestimonialGraphic() {
  return /*#__PURE__*/React.createElement(Frame, {
    bg: "var(--seiu-black)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/member-vision.png",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'grayscale(1) contrast(1.05)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--seiu-purple)',
      mixBlendMode: 'multiply',
      opacity: .55
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(1,2,3,.1) 30%, rgba(1,2,3,.85) 100%)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      top: pad
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--seiu-gold)",
    marker: true
  }, "In their words")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      right: pad,
      bottom: 200
    }
  }, /*#__PURE__*/React.createElement(Quote, {
    quote: "We don't beg. We organize.",
    name: "Renee T.",
    role: "RN, Emergency Dept \xB7 11 years",
    size: "lg"
  })), cornerLogo());
}

/* 4 — Event / action announcement */
function EventGraphic() {
  const rows = [['When', 'Thu · April 9 · 4:00 PM'], ['Where', 'Forbes Ave · Magee main entrance'], ['Bring', 'Purple. Signs. Everyone you know.']];
  return /*#__PURE__*/React.createElement(Frame, {
    bg: "var(--seiu-stone)",
    style: {
      color: 'var(--seiu-black)'
    }
  }, /*#__PURE__*/React.createElement(Swoosh, {
    color: "var(--seiu-purple)",
    width: "120%",
    style: {
      position: 'absolute',
      left: '-10%',
      top: '-6%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: pad,
      top: 360,
      right: pad
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    marker: true
  }, "Rally for safe staffing"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 150,
      lineHeight: .84,
      letterSpacing: '-.02em',
      textTransform: 'uppercase',
      margin: '20px 0 40px'
    }
  }, "Show up.", /*#__PURE__*/React.createElement("br", null), "Stand up."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0
    }
  }, rows.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'grid',
      gridTemplateColumns: '160px 1fr',
      gap: 24,
      padding: '18px 0',
      borderTop: '2px solid var(--seiu-black)',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 18,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--seiu-purple)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 30
    }
  }, v))))), cornerLogo('var(--seiu-black)'));
}
window.MNU_SOCIAL = [{
  id: 'statement',
  label: 'Value statement',
  el: StatementGraphic
}, {
  id: 'victory',
  label: 'Victory graphic',
  el: VictoryGraphic
}, {
  id: 'testimonial',
  label: 'Worker testimonial',
  el: TestimonialGraphic
}, {
  id: 'event',
  label: 'Action announcement',
  el: EventGraphic
}];
window.MNU_SIZE = SIZE;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/parts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/parts.jsx
try { (() => {
/* Magee Nurses United — campaign website shared parts.
   Consumes design-system primitives from the compiled bundle. */
const DS = window.MageeNursesUnitedDesignSystem_b4e244;
const {
  Logo,
  Swoosh,
  Button,
  Eyebrow,
  Tag,
  Stat,
  Quote,
  MemberCard,
  Input
} = DS;
const NAV = ['Our Fight', 'Updates', 'About', 'Join'];
function Header({
  route,
  go
}) {
  const [scrolled, setScrolled] = React.useState(false);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'var(--seiu-black)',
      color: 'var(--seiu-stone)',
      borderBottom: '1px solid rgba(242,238,233,.14)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      height: 72,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('home'),
    style: {
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "logo",
    size: "sm",
    color: "var(--seiu-stone)"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28
    }
  }, NAV.slice(0, 3).map(n => /*#__PURE__*/React.createElement("a", {
    key: n,
    onClick: () => go(n === 'Our Fight' ? 'campaign' : 'home'),
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--seiu-stone)',
      cursor: 'pointer',
      opacity: .85
    }
  }, n)), /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "sm",
    onClick: () => go('join')
  }, "Join the union"))));
}
function JoinBand({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      background: 'var(--seiu-purple)',
      color: 'var(--seiu-stone)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Swoosh, {
    color: "rgba(242,238,233,.10)",
    width: "70%",
    style: {
      position: 'absolute',
      right: '-8%',
      bottom: '-20%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 'var(--space-8)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--seiu-gold)",
    marker: true
  }, "Add your name"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'var(--text-display-lg)',
      lineHeight: .92,
      letterSpacing: '-.02em',
      textTransform: 'uppercase',
      margin: '16px 0 0'
    }
  }, "When we fight,", /*#__PURE__*/React.createElement("br", null), "we win.")), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      go('join');
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "you@email.com",
    onDark: true,
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Workplace",
    placeholder: "Unit / floor",
    onDark: true
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true,
    type: "submit",
    full: true
  }, "Count me in"))));
}
function Footer() {
  const cols = [['Our Fight', ['Safe staffing', 'Fair contracts', 'Respect at work', 'Member benefits']], ['Get involved', ['Join the union', 'Upcoming actions', 'Steward network', 'Contact us']], ['About', ['Our local', 'SEIU Healthcare PA', 'Leadership', 'Press']]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--seiu-black)',
      color: 'var(--seiu-stone)',
      padding: 'var(--space-9) 0 var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '1.4fr repeat(3,1fr)',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Logo, {
    variant: "tagline",
    size: "md",
    color: "var(--seiu-stone)",
    accent: "var(--seiu-gold)"
  })), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--seiu-gold)',
      marginBottom: 16
    }
  }, h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      opacity: .82
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 3,
      background: 'var(--seiu-stone)',
      margin: 'var(--space-7) 0 var(--space-4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      opacity: .7
    }
  }, /*#__PURE__*/React.createElement("span", null, "Unite. Fight. Win."), /*#__PURE__*/React.createElement("span", null, "A member of SEIU Healthcare Pennsylvania"))));
}
Object.assign(window, {
  MNU_Header: Header,
  MNU_JoinBand: JoinBand,
  MNU_Footer: Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/parts.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Swoosh = __ds_scope.Swoosh;

__ds_ns.MemberCard = __ds_scope.MemberCard;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Tag = __ds_scope.Tag;

})();
