/** Filtro SVG para la clase `.shs-duotone` (fotos en azul con grano). Ponlo una vez dentro de <body>. */
export function DuotoneFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter id="shs-duotone" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="linear" slope="1.35" intercept="-0.12" />
          <feFuncG type="linear" slope="1.35" intercept="-0.12" />
          <feFuncB type="linear" slope="1.35" intercept="-0.12" />
        </feComponentTransfer>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="noise" />
        <feComposite in="SourceGraphic" in2="noise" operator="arithmetic" k1="0" k2="1" k3="0.55" k4="-0.275" result="noisy" />
        <feComponentTransfer in="noisy">
          <feFuncR type="linear" slope="2.6" intercept="-0.75" />
          <feFuncG type="linear" slope="2.6" intercept="-0.75" />
          <feFuncB type="linear" slope="2.6" intercept="-0.75" />
        </feComponentTransfer>
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.004 0.87" />
          <feFuncG type="table" tableValues="0.18 0.89" />
          <feFuncB type="table" tableValues="0.86 0.98" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}
