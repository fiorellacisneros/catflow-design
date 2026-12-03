"use client";

import { ReactNode, useState } from "react";
import { Input, Select } from "@/components/design-system";

/* Panel tipo Storybook: vista previa, propiedades con controles y el código resultante. */
export type Values = Record<string, string | number | boolean>;

export type Control = {
  name: string;
  help: string;
  /** Valor inicial. */
  value: string | number | boolean;
  /** Lista de opciones (si no hay, el control depende del tipo de value). */
  options?: string[];
  /** Texto o número que se puede apagar con una casilla. */
  optional?: boolean;
  /** Si empieza apagado. */
  off?: boolean;
  /** No aparece en el código: es solo un ajuste de la muestra. */
  demo?: boolean;
  min?: number;
  max?: number;
};

export type Story = {
  name: string;
  controls: Control[];
  presets?: { label: string; values: Values }[];
  /** Fondo de la vista previa. */
  dark?: (v: Values) => boolean;
  /** v trae "" en los textos apagados. */
  render: (v: Values) => ReactNode;
  code?: (v: Values) => string;
};

function defaultCode(story: Story, v: Values) {
  let children = "";
  const props: string[] = [];
  for (const c of story.controls) {
    const value = v[c.name];
    if (c.demo || value === "" || value === false) continue;
    if (c.name === "children") children = String(value);
    else if (value === true) props.push(c.name);
    else if (typeof value === "number") props.push(`${c.name}={${value}}`);
    else props.push(`${c.name}="${value}"`);
  }
  const open = [story.name, ...props].join("\n  ");
  return children ? `<${open}\n>\n  ${children}\n</${story.name}>` : `<${open}\n/>`;
}

export function Playground({ story }: { story: Story }) {
  const initial = Object.fromEntries(story.controls.map((c) => [c.name, c.value])) as Values;
  const initialOff = Object.fromEntries(story.controls.map((c) => [c.name, !!c.off]));
  const [values, setValues] = useState<Values>(initial);
  const [off, setOff] = useState<Record<string, boolean>>(initialOff);
  const [run, setRun] = useState(0); // cambia para volver a montar la pieza y repetir sus animaciones

  const shown: Values = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, off[k] ? "" : val]));
  const set = (name: string, value: string | number | boolean) => setValues((old) => ({ ...old, [name]: value }));
  const reset = () => {
    setValues(initial);
    setOff(initialOff);
    setRun((n) => n + 1);
  };

  return (
    <div className="ds-block">
      <div className="ds-story-head">
        <h3>{story.name}</h3>
        {story.presets?.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="ds-copy"
            onClick={() => {
              setValues({ ...initial, ...preset.values });
              setOff(initialOff);
              setRun((n) => n + 1);
            }}
          >
            {preset.label}
          </button>
        ))}
        <button type="button" className="ds-copy ds-reset" onClick={reset}>
          Reiniciar
        </button>
      </div>
      <div className="ds-story">
        <div className="ds-canvas" data-dark={story.dark?.(values) || undefined}>
          <div key={run} className="ds-canvas-inner">
            {story.render(shown)}
          </div>
        </div>
        <div className="ds-props" role="group" aria-label={`Propiedades de ${story.name}`}>
          {story.controls.map((c) => (
            <div key={c.name} className="ds-prop">
              <div>
                <code>{c.name}</code>
                <span>{c.help}</span>
              </div>
              <div className="ds-control">
                {c.optional && (
                  <input type="checkbox" aria-label={`Mostrar ${c.name}`} checked={!off[c.name]} onChange={(e) => setOff((old) => ({ ...old, [c.name]: !e.target.checked }))} />
                )}
                {c.options ? (
                  <Select ariaLabel={c.name} value={String(values[c.name])} options={c.options} onChange={(value) => set(c.name, value)} />
                ) : typeof c.value === "boolean" ? (
                  <input type="checkbox" role="switch" className="ds-switch" aria-label={c.name} checked={Boolean(values[c.name])} onChange={(e) => set(c.name, e.target.checked)} />
                ) : typeof c.value === "number" ? (
                  <>
                    <input type="range" aria-label={c.name} min={c.min} max={c.max} value={Number(values[c.name])} disabled={off[c.name]} onChange={(e) => set(c.name, Number(e.target.value))} />
                    <span>{values[c.name]}</span>
                  </>
                ) : (
                  <Input aria-label={c.name} value={String(values[c.name])} disabled={off[c.name]} onChange={(e) => set(c.name, e.target.value)} />
                )}
              </div>
            </div>
          ))}
        </div>
        <pre className="ds-code">{story.code ? story.code(shown) : defaultCode(story, shown)}</pre>
      </div>
    </div>
  );
}
