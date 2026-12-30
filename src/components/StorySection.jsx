export default function StorySection() {
  return (
    <section id="story" className="story-section">
      <div className="container story-grid">
        <div className="story-card">
          <span className="story-icon" aria-hidden="true">
            🌾
          </span>
          <h3>48-Hour Fermented Dough</h3>
          <p>
            Cold-proofed heirloom flour creates airy, blistered crusts with
            unbeatable crunch and lightness.
          </p>
        </div>

        <div className="story-card">
          <span className="story-icon" aria-hidden="true">
            🥬
          </span>
          <h3>Local Farm Produce</h3>
          <p>
            Seasonal herbs, ripe tomatoes, and crisp greens sourced every
            morning from partner growers.
          </p>
        </div>

        <div className="story-card">
          <span className="story-icon" aria-hidden="true">
            ⚡
          </span>
          <h3>Sealed-Warm Packaging</h3>
          <p>
            Insulated eco-boxes keep smash burgers crisp and ramen broths piping
            hot until your door.
          </p>
        </div>
      </div>
    </section>
  );
}
