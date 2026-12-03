"use client";

import { useState } from "react";
import {
  ApplyForm, CardPricing, DataStat, EmailCopy, Faq, GlitchImage, Header, IconCard, Input, LearningCard, Loader, Modal,
  PrincipalButton, PromoCard, Select, SiteFooter, Skeleton, StrikeLink, SubscribeInput, Tag, TextButton,
} from "@/components/design-system";
import { Playground, type Story, type Values } from "./Playground";

/* Cada componente con sus propiedades. Si cambias un componente, actualiza aquí sus controles. */
const s = (v: Values, k: string) => String(v[k]);
const STATES = ["default", "hover", "active", "focus"];
const THANKS = "Recibimos tu postulación. La leemos con calma y te escribimos al correo que dejaste.";
const APPLY = "Si quieres ser speaker o tienes una propuesta para el próximo Human Sessions, cuéntanosla. La leemos con calma y te escribimos.";

function SelectDemo({ v }: { v: Values }) {
  const options = ["Presentación", "Web", "Otra cosa"];
  const [value, setValue] = useState(options[0]);
  return (
    <div style={{ width: "min(280px, 100%)", minHeight: 220 }}>
      <Select label={String(v.label) || undefined} ariaLabel="Opciones" options={options} value={value} onChange={setValue} disabled={Boolean(v.disabled)} />
    </div>
  );
}

function ModalDemo({ v }: { v: Values }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const content = s(v, "content");
  const props = {
    variant: s(v, "variant") as "light" | "dark" | "success",
    kicker: s(v, "kicker"),
    title: s(v, "title"),
    subtitle: s(v, "subtitle"),
  };
  const body = () =>
    content === "form" ? (
      <ApplyForm onSubmit={() => {}} />
    ) : content === "button" ? (
      <PrincipalButton variant="dark" onClick={close} style={{ alignSelf: "flex-start" }}>Volver al sitio</PrincipalButton>
    ) : content === "list" ? (
      <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {["Nombre Apellido · Speaker", "Nombre Apellido · Panel"].map((p) => (
          <li key={p} style={{ padding: "14px 0", borderBottom: "1px solid var(--border-subtle)" }}>{p}</li>
        ))}
      </ul>
    ) : null;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%" }}>
      <PrincipalButton variant="primary" onClick={() => setOpen(true)}>Abrir en grande</PrincipalButton>
      <Modal inline open onClose={() => {}} {...props}>{body()}</Modal>
      <Modal open={open} onClose={close} {...props}>{body()}</Modal>
    </div>
  );
}

const STORIES: Record<string, Story[]> = {
  buttons: [{
    name: "PrincipalButton",
    controls: [
      { name: "children", help: "Texto del botón", value: "Quiero inscribirme" },
      { name: "variant", help: "Estilo", value: "primary", options: ["primary", "dark", "light", "outline"] },
      { name: "withArrow", help: "Flecha y punto", value: true },
      { name: "disabled", help: "Desactivado", value: false },
      { name: "data-state", help: "Forzar un estado", value: "default", options: STATES, demo: true },
      { name: "loopAnimation", help: "Brillo que gira solo", value: "off", options: ["off", "mobile", "tablet", "desktop"] },
    ],
    dark: (v) => v.variant === "outline",
    render: (v) => (
      <PrincipalButton key={s(v, "loopAnimation") + s(v, "variant")} variant={s(v, "variant") as "primary"} withArrow={Boolean(v.withArrow)} disabled={Boolean(v.disabled)} data-state={s(v, "data-state")} loopAnimation={s(v, "loopAnimation") as "off"} style={v.variant === "outline" ? { color: "var(--white)" } : undefined}>
        {s(v, "children")}
      </PrincipalButton>
    ),
    code: (v) => `<PrincipalButton variant="${v.variant}"${v.withArrow ? "" : " withArrow={false}"}${v.disabled ? " disabled" : ""}${v.loopAnimation !== "off" ? ` loopAnimation="${v.loopAnimation}"` : ""}>\n  ${v.children}\n</PrincipalButton>`,
  }],
  links: [
    {
      name: "TextButton",
      controls: [
        { name: "children", help: "Texto", value: "Ver más" },
        { name: "href", help: "A dónde lleva", value: "#links" },
        { name: "data-state", help: "Forzar un estado", value: "default", options: STATES, demo: true },
      ],
      render: (v) => <TextButton href={s(v, "href")} data-state={s(v, "data-state")}>{s(v, "children")}</TextButton>,
    },
    {
      name: "StrikeLink",
      controls: [
        { name: "children", help: "Texto", value: "Instagram" },
        { name: "href", help: "A dónde lleva", value: "#links" },
        { name: "data-state", help: "Ver tachado", value: "default", options: ["default", "hover"], demo: true },
      ],
      dark: () => true,
      render: (v) => <StrikeLink href={s(v, "href")} data-state={s(v, "data-state")}>{s(v, "children")}</StrikeLink>,
    },
    {
      name: "EmailCopy",
      controls: [
        { name: "email", help: "Correo que se copia", value: "hola@forhuman.studio" },
        { name: "compact", help: "Tamaño pequeño", value: false },
      ],
      dark: () => true,
      render: (v) => <EmailCopy email={s(v, "email")} compact={Boolean(v.compact)} />,
    },
  ],
  inputs: [{
    name: "Input",
    controls: [
      { name: "label", help: "Etiqueta de arriba", value: "Nombre", optional: true },
      { name: "placeholder", help: "Ejemplo dentro del campo", value: "Peter Parker", optional: true },
      { name: "disabled", help: "Desactivado", value: false },
    ],
    render: (v) => (
      <div style={{ width: "min(280px, 100%)" }}>
        <Input label={s(v, "label") || undefined} aria-label="Ejemplo" placeholder={s(v, "placeholder")} disabled={Boolean(v.disabled)} />
      </div>
    ),
  }, {
    name: "Select",
    controls: [
      { name: "label", help: "Etiqueta de arriba", value: "¿Qué quieres crear?", optional: true },
      { name: "disabled", help: "Desactivado", value: false },
    ],
    render: (v) => <SelectDemo v={v} />,
    code: (v) => `<Select${v.label ? `\n  label="${v.label}"` : ""}\n  options={["Presentación", "Web", "Otra cosa"]}\n  value={valor}\n  onChange={setValor}${v.disabled ? "\n  disabled" : ""}\n/>`,
  }, {
    name: "SubscribeInput",
    controls: [
      { name: "label", help: "Texto de arriba", value: "Recibe novedades de nuestros próximos cursos, eventos, etc.", optional: true },
      { name: "placeholder", help: "Ejemplo dentro del campo", value: "peter@parker.com", optional: true },
      { name: "buttonLabel", help: "Texto del botón", value: "Enviar" },
      { name: "successText", help: "Mensaje al enviar", value: "Demo: no se envió nada." },
      { name: "fails", help: "Simular un error al enviar", value: false, demo: true },
    ],
    dark: () => true,
    render: (v) => (
      <SubscribeInput
        key={String(v.fails)}
        label={s(v, "label")}
        placeholder={s(v, "placeholder")}
        buttonLabel={s(v, "buttonLabel")}
        successText={s(v, "successText")}
        onSubscribe={() => { if (v.fails) throw new Error("No se pudo enviar (demo)"); }}
      />
    ),
  }],
  tags: [{
    name: "Tag",
    controls: [
      { name: "children", help: "Texto", value: "Disponible" },
      { name: "variant", help: "Estilo (inverse va en fondo oscuro)", value: "primary", options: ["primary", "inverse"] },
    ],
    dark: (v) => v.variant === "inverse",
    render: (v) => <Tag variant={s(v, "variant") as "primary"}>{s(v, "children")}</Tag>,
  }],
  highlights: [{
    name: "Highlight",
    controls: [
      { name: "children", help: "Texto resaltado", value: "only HUMAN" },
      { name: "className", help: "Estilo", value: "shs-ios-select-lime", options: ["shs-ios-select-lime", "shs-ios-select"] },
    ],
    dark: () => true,
    render: (v) => <span className={s(v, "className")} style={{ font: "400 32px/1.2 var(--font-display)" }}>{s(v, "children")}</span>,
    code: (v) => `<span className="${v.className}">\n  ${v.children}\n</span>`,
  }],
  images: [{
    name: "GlitchImage",
    controls: [
      { name: "src", help: "Foto", value: "/sample/fio-sessions.jpg" },
      { name: "alt", help: "Descripción para lectores de pantalla", value: "Foto de muestra" },
      { name: "radius", help: "Esquinas (px)", value: 16, min: 0, max: 80, demo: true },
      { name: "square", help: "Recorte cuadrado", value: false, demo: true },
    ],
    render: (v) => (
      <div style={{ width: "min(280px, 100%)" }}>
        <GlitchImage src={s(v, "src")} alt={s(v, "alt")} style={{ aspectRatio: v.square ? "1" : "4 / 5", objectFit: "cover", borderRadius: Number(v.radius) }} />
      </div>
    ),
    code: (v) => `<GlitchImage\n  src="${v.src}"\n  alt="${v.alt}"\n  style={{ aspectRatio: "${v.square ? "1" : "4 / 5"}", objectFit: "cover", borderRadius: ${v.radius} }}\n/>`,
  }],
  loaders: [
    {
      name: "Loader",
      controls: [{ name: "size", help: "Tamaño (px)", value: 40, min: 16, max: 120 }],
      dark: () => true,
      render: (v) => <Loader size={Number(v.size)} />,
    },
    {
      name: "Skeleton",
      controls: [{ name: "height", help: "Alto (px)", value: 56, min: 12, max: 200 }],
      dark: () => true,
      render: (v) => <div style={{ width: "min(280px, 100%)" }}><Skeleton height={Number(v.height)} /></div>,
    },
  ],
  headers: [
    {
      name: "Header",
      controls: [
        { name: "kicker", help: "Etiqueta de arriba", value: "Kicker", optional: true },
        { name: "title", help: "Título", value: "Título de sección" },
        { name: "subtitle", help: "Explicación", value: "Subtítulo que lo explica.", optional: true },
        { name: "align", help: "Alineación", value: "left", options: ["left", "center"] },
      ],
      render: (v) => <Header kicker={s(v, "kicker")} title={s(v, "title")} subtitle={s(v, "subtitle")} align={s(v, "align") as "left"} style={{ width: "100%" }} />,
    },
    {
      name: "DataStat",
      controls: [
        { name: "value", help: "Cifra", value: "+200" },
        { name: "label", help: "Qué mide", value: "Builders graduados" },
      ],
      render: (v) => <DataStat value={s(v, "value")} label={s(v, "label")} />,
    },
  ],
  cards: [
    {
      name: "LearningCard",
      controls: [
        { name: "number", help: "Número grande", value: "01" },
        { name: "label", help: "Etiqueta", value: "Módulo", optional: true },
        { name: "title", help: "Título", value: "Comprender el valor de Webflow" },
        { name: "body", help: "Texto", value: "Qué es Webflow y cómo utilizarlo para crear sitios web sin código.", optional: true },
      ],
      render: (v) => <LearningCard number={s(v, "number")} label={s(v, "label")} title={s(v, "title")} body={s(v, "body")} style={{ maxWidth: "100%" }} />,
    },
    {
      name: "PromoCard",
      controls: [
        { name: "variant", help: "Color", value: "yellow", options: ["yellow", "dark", "blue", "light", "outline"] },
        { name: "heading", help: "Título", value: "by HUMAN only HUMAN." },
        { name: "note", help: "Nota a mano", value: "(SPOILER ALERT: Habrá bocaditos!)", optional: true },
        { name: "body", help: "Texto", value: "Ellos confiaron en nosotros y se quedaron.", optional: true },
        { name: "linkText", help: "Frase final", value: "Otra frasesita por aquí", optional: true },
      ],
      render: (v) => <PromoCard variant={s(v, "variant") as "yellow"} heading={s(v, "heading")} note={s(v, "note")} body={s(v, "body")} linkText={s(v, "linkText")} style={{ maxWidth: "100%" }} />,
    },
    {
      name: "IconCard",
      controls: [
        { name: "icon", help: "Icono", value: "zap", options: ["zap", "layers", "shield", "link", "globe"] },
        { name: "kicker", help: "Etiqueta", value: "Qué vivimos", optional: true },
        { name: "title", help: "Título", value: "Herramientas para el día a día" },
        { name: "text", help: "Texto", value: "Charlas y dinámicas conversadas.", optional: true },
        { name: "linkLabel", help: "Texto del enlace", value: "Ver Sessions", optional: true },
        { name: "href", help: "A dónde lleva", value: "https://www.forhuman.studio/" },
      ],
      render: (v) => (
        <div style={{ width: "min(320px, 100%)" }}>
          <IconCard icon={s(v, "icon") as "zap"} kicker={s(v, "kicker")} title={s(v, "title")} text={s(v, "text")} linkLabel={s(v, "linkLabel")} href={s(v, "href")} />
        </div>
      ),
    },
    {
      name: "CardPricing",
      controls: [
        { name: "variant", help: "Color", value: "blue", options: ["blue", "dark"] },
        { name: "title", help: "Título", value: "En vivo" },
        { name: "subtitle", help: "Bajo el título", value: "Conecta y aprende", optional: true },
        { name: "eyebrow", help: "Sobre el precio", value: "Precio Early Bird", optional: true },
        { name: "price", help: "Precio", value: "$180" },
        { name: "oldPrice", help: "Precio tachado", value: "$250", optional: true },
        { name: "ctaLabel", help: "Texto del botón", value: "Quiero inscribirme" },
        { name: "footnote", help: "Letra pequeña", value: "*Pago completo o en 2 partes", optional: true },
      ],
      render: (v) => (
        <div style={{ width: "min(460px, 100%)" }}>
          <CardPricing variant={s(v, "variant") as "blue"} title={s(v, "title")} subtitle={s(v, "subtitle")} eyebrow={s(v, "eyebrow")} price={s(v, "price")} oldPrice={s(v, "oldPrice")} ctaLabel={s(v, "ctaLabel")} footnote={s(v, "footnote")} />
        </div>
      ),
    },
  ],
  faq: [{
    name: "Faq",
    controls: [
      { name: "count", help: "Cuántas preguntas", value: 3, min: 1, max: 4, demo: true },
      { name: "question", help: "Primera pregunta", value: "¿Qué es Human Sessions?", demo: true },
      { name: "answer", help: "Primera respuesta", value: "Un espacio de charlas y conversación sobre salud mental en tiempos de IA y tecnología.", demo: true },
    ],
    render: (v) => (
      <div style={{ width: "100%" }}>
        <Faq
          items={[
            { q: s(v, "question"), a: s(v, "answer") },
            { q: "¿Para quién es?", a: "Para quienes trabajan en tecnología, diseño y productos digitales." },
            { q: "¿Puedo ser speaker?", a: "Sí, postula desde el sitio y te escribimos." },
            { q: "¿Dónde es?", a: "En Lima, Perú." },
          ].slice(0, Number(v.count))}
        />
      </div>
    ),
    code: (v) => `<Faq\n  items={[\n    { q: "${v.question}", a: "…" },\n  ]}\n/>`,
  }],
  modals: [{
    name: "Modal",
    presets: [
      { label: "Postulación", values: {} },
      { label: "Gracias", values: { variant: "success", kicker: "", title: "Gracias totales", subtitle: THANKS, content: "button" } },
      { label: "Lista", values: { variant: "light", kicker: "Redes", title: "Quienes nos acompañan", subtitle: "Síguelos y escríbeles.", content: "list" } },
    ],
    controls: [
      { name: "variant", help: "Estilo", value: "dark", options: ["dark", "light", "success"] },
      { name: "kicker", help: "Etiqueta de arriba", value: "[Postula]", optional: true },
      { name: "title", help: "Título", value: "¿Tienes algo que contar?" },
      { name: "subtitle", help: "Qué pasa después", value: APPLY, optional: true },
      { name: "content", help: "Qué va dentro", value: "form", options: ["form", "button", "list", "none"], demo: true },
    ],
    render: (v) => <ModalDemo v={v} />,
    code: (v) => {
      const body = { form: "\n  <ApplyForm onSubmit={enviar} />", button: "\n  <PrincipalButton>Volver al sitio</PrincipalButton>", list: "\n  {lista}", none: "" }[s(v, "content") as "form"];
      return `<Modal\n  open={open}\n  onClose={cerrar}\n  variant="${v.variant}"${v.kicker ? `\n  kicker="${v.kicker}"` : ""}\n  title="${v.title}"${v.subtitle ? `\n  subtitle="${v.subtitle}"` : ""}\n>${body}\n</Modal>`;
    },
  }],
  footer: [{
    name: "SiteFooter",
    controls: [
      { name: "email", help: "Correo de contacto", value: "hola@forhuman.studio" },
      { name: "projects", help: "Columna Proyectos", value: true, demo: true },
      { name: "social", help: "Columna Social", value: true, demo: true },
      { name: "subscribe", help: "Campo de suscripción", value: true, demo: true },
    ],
    render: (v) => (
      <div style={{ width: "100%" }}>
        <SiteFooter
          email={s(v, "email")}
          columns={[
            ...(v.projects ? [{ title: "Proyectos", links: [{ label: "forHuman", href: "https://www.forhuman.studio/" }, { label: "superHuman School", href: "https://superhuman-school.webflow.io" }] }] : []),
            ...(v.social ? [{ title: "Social", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/forhuman-studio/" }, { label: "Instagram", href: "https://www.instagram.com/forhuman.studio/" }] }] : []),
          ]}
        >
          {v.subscribe && (
            <div style={{ padding: "40px clamp(20px, 5vw, 64px) 0" }}>
              <SubscribeInput onSubscribe={() => {}} successText="Demo: no se envió nada." />
            </div>
          )}
        </SiteFooter>
      </div>
    ),
    code: (v) => `<SiteFooter email="${v.email}"${v.projects && v.social ? "" : " columns={columnas}"}${v.subscribe ? ">\n  <SubscribeInput onSubscribe={enviar} />\n</SiteFooter>" : " />"}`,
  }],
};

export function Stories({ id }: { id: string }) {
  return STORIES[id].map((story) => <Playground key={story.name} story={story} />);
}
