/* Marca de Catflow: el gatito asomado (public/catflow-asomado.svg, igual a app/icon.svg). Solo uso interno. */
export function Mark({ size = 42 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/catflow-asomado.svg" alt="" width={size} height={size} style={{ flexShrink: 0 }} />;
}
