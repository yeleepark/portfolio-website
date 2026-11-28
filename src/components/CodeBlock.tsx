const line = "block min-h-[1.75em] whitespace-pre-wrap";

/**
 * The hero snippet. It is decoration, not content, so it is exposed to
 * assistive tech as a single labelled image. The blurred word reuses .pain,
 * so it reveals on hover and on keyboard focus like the headline does.
 */
export function CodeBlock({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <span className="mb-2.5 block font-mono text-[11px] text-muted">hero.tsx</span>
      <div
        role="img"
        aria-label='const todo = "이거 왜 아직도 수동이지?"; if (불편함) { build(todo); }'
        className="border-l border-sage pl-5 font-mono text-[clamp(13px,1.35vw,17px)] leading-[1.75] tracking-[-0.02em] [overflow-wrap:anywhere]"
      >
        <span className={line}>
          <span className="text-accent">const</span> todo ={" "}
          <span className="text-terra line-through decoration-1 opacity-50">
            &quot;이거 왜 아직도 수동이지?&quot;
          </span>
          ;
        </span>
        <span className={line} />
        <span className={line}>
          <span className="text-accent">if</span> (
          <span className="pain" tabIndex={0}>
            불편함
          </span>
          ) {"{"}
        </span>
        <span className={`${line} pl-[2ch]`}>build(todo);</span>
        <span className={line}>{"}"}</span>
      </div>
    </div>
  );
}
