// Italic emphasis on 1–2 words via *asterisk* markers.
// Voice rule: never italicize the whole headline.
// "The beach towel that *says it for you.*" → renders the asterisked span as <em>.
export function Headline({
  text,
  as = 'h1',
  className = '',
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
}) {
  const Tag = as as 'h1';
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <Tag className={className}>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </Tag>
  );
}
