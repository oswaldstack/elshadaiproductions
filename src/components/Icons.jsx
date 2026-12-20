export function Brand({ href = '#home' }) {
  return (
    <a href={href} className="brand" aria-label="Elshadai Productions home">
      <img src="/favicon.svg" alt="" width="44" height="44" />
      <span>Elshadai<small>Productions</small></span>
    </a>
  );
}

export function Arrow({ direction = 'right' }) {
  return <svg aria-hidden="true" className={'arrow arrow-' + direction} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M3 12h17m-8-8 8 8-8 8" />
  </svg>;
}

export function Play() {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.5 4.3a1.5 1.5 0 0 1 2.3-1.26l12.2 7.7a1.5 1.5 0 0 1 0 2.52l-12.2 7.7A1.5 1.5 0 0 1 5.5 19.7Z"/>
  </svg>;
}

export function Close() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
    <path d="m5 5 14 14M5 19 19 5"/>
  </svg>;
}
