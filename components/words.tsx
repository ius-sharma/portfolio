import { Fragment } from "react";

const at = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Text whose words fade in one after another once its data-r block is seen. */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>{i > 0 && " "}<span className="w" style={at(from + i)}>{word}</span></Fragment>
  ));
}

/** Letters that start as outlines and fill in one after another. */
export function Fill({ text, from = 0 }: { text: string; from?: number }) {
  return [...text].map((letter, i) => <s key={i} style={at(from + i)}>{letter}</s>);
}

export function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="facts" data-r="">
      {items.map((item, i) => (
        <div key={item.label} className="l" style={at(i)}><dt>{item.label}</dt><dd>{item.value}</dd></div>
      ))}
    </dl>
  );
}
