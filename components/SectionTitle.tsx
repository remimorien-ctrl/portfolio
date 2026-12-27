// Titre de section façon CV : « Moi. » avec le point en Braise et un filet dessous.
// `as="h1"` pour le premier titre d'une page (même apparence qu'un titre de section).
export function SectionTitle({
  children,
  aside,
  as: Tag = "h2",
}: {
  children: string;
  aside?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="section-title">
      <Tag>
        {children}
        <span className="dot">.</span>
      </Tag>
      {aside && <span className="mono muted">{aside}</span>}
    </div>
  );
}
