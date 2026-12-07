import { html } from '../htm.js';

/**
 * Header Component
 * Application title (Kalamkari display style, one italic accent phrase)
 */
export function Header() {
    return html`
        <header>
            <p className="k-eyebrow" style=${{ margin: 0 }}>DMC thread patterns</p>
            <h1>Cross <em>Stitch</em></h1>
            <p className="subtitle">Pattern Generator</p>
        </header>
    `;
}
