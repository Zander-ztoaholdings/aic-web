/**
 * The AIC logo in white, for black surfaces. Drawn here rather than loaded as an
 * image, so it gets the page's Space Grotesk. Never redraw or simplify it.
 */
export default function AicMark() {
  return (
    <svg viewBox="0 0 110 180" role="img" aria-label="AIC: methodology assessed, aiccertified.cloud">
      <path d="M36,1 L1,1 L1,179 L36,179 M74,1 L109,1 L109,179 L74,179" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="square" />
      <g fill="#fff" textAnchor="middle" fontFamily="'Space Grotesk','Helvetica Neue',Arial,sans-serif">
        <text x="55" y="21" fontSize="7.5" letterSpacing="2.5">METHODOLOGY</text>
        <text x="55" y="33" fontSize="7.5" letterSpacing="2.5">ASSESSED</text>
        <text x="55" y="100" fontSize="42" fontWeight="700" letterSpacing="6">AIC</text>
        <text x="55" y="153" fontSize="5.5" letterSpacing="1.5" opacity="0.6">AICCERTIFIED.CLOUD</text>
      </g>
      <path d="M8,43 H102 M8,126 H102" stroke="#fff" opacity="0.4" />
    </svg>
  );
}
