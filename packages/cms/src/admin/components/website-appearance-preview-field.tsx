import { Banner } from '@payloadcms/ui'

export const WebsiteAppearancePreviewField = () => {
  return (
    <Banner>
      <header>
        <div className="header-inner">
          <div className="brand">
            <div className="brand-dot"></div>
            <span>shadcn/ui Theme & Typeset Preview</span>
          </div>
          <button type="button" className="btn btn-outline">
            Toggle Light / Dark
          </button>
        </div>
      </header>
      <main className="container">
        <section>
          <div className="section-header">
            <h2>Semantic Color Tokens</h2>
            <p>Surface, interactive, and border tokens rendered against the active theme mode.</p>
          </div>

          <div className="swatch-grid">
            <div
              className="swatch"
              style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
              <div className="swatch-title">Background</div>
              <div className="swatch-token">--background</div>
            </div>
          </div>

          <div className="chart-grid">
            <div className="chart-pill" style={{ background: 'var(--chart-1)', color: '#fff' }}>
              --chart-1
            </div>
          </div>
        </section>
      </main>
    </Banner>
  )
}
