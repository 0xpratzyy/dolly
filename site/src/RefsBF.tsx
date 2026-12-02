import {track} from './analytics';

/** Refs' offer, a bar above the header: REFS50, 50% off the first year of Refs Pro yearly (the same offer as
 *  refs.video's own bar). It replaced the Black Friday bar (owner, 2026-12-02); take it out of App.tsx to remove it.
 *  Links to Refs' pricing page, tagged so the visit is counted as Dolly's. */
const URL = 'https://refs.video/pricing?from=dolly-refs50&utm_source=dolly';

export function RefsBF() {
  return (
    <div className="rbf">
      <a href={URL} target="_blank" rel="noopener" onClick={() => track('dolly_refs_offer', {code: 'REFS50'})}>
        <span className="rbf-tag">Refs Pro</span>
        <span className="rbf-deal"><b>50%</b> off<span className="rbf-long"> your first year</span></span>
        <span className="rbf-time">code <b>REFS50</b></span>
        <span className="rbf-go">Claim now</span>
      </a>
    </div>
  );
}
