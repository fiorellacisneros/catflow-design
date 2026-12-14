/* Uso de marca y licencia: el mismo texto en forHuman y en Summer Camp. */
const BLOCKS = [
  {
    title: "De quién es",
    items: ["Catflow Design, las marcas forHuman y Summer Camp, sus logos, ilustraciones propias y plantillas son de forHuman."],
  },
  {
    title: "Puedes",
    items: ["Usar colores, componentes y plantillas en proyectos de forHuman.", "Usar la marca Summer Camp en las charlas y el material del evento."],
  },
  {
    title: "Necesitas permiso para",
    items: ["Usar los logos o las marcas fuera de forHuman.", "Compartir el repositorio o sus archivos.", "Vender o redistribuir las plantillas."],
  },
  {
    title: "De terceros",
    items: ["Las fuentes (Manrope, Work Sans, Inconsolata, Reenie Beanie y Bagel Fat One) y otros recursos externos conservan su propia licencia."],
  },
];

export function License() {
  return (
    <>
      {BLOCKS.map((block) => (
        <div key={block.title} className="ds-license">
          <h3>{block.title}</h3>
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export function LegalFooter() {
  return (
    <footer className="ds-legal">
      <span>© 2026 forHuman. Todos los derechos reservados.</span>
      <a href="#license">Uso de marca y licencia</a>
    </footer>
  );
}
