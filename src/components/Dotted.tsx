/** A heading that ends in the gold nuqta, the pen-cut dot of the logo. The dot never wraps away from the last word. */
export function Dotted({ children }: { children: string }) {
  const lastWord = children.lastIndexOf(' ') + 1;

  return (
    <>
      {children.slice(0, lastWord)}
      <span className="nuqta">{children.slice(lastWord)}</span>
    </>
  );
}
