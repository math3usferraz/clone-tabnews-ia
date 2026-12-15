export const styles = `:root {
  color-scheme: light;
  font-family: Arial, Helvetica, sans-serif;
  color: #182a23;
  background: #f5f8f4;
}

* { box-sizing: border-box; }

body { margin: 0; }

.page {
  min-height: 100svh;
  display: grid;
  place-items: center;
  padding: 64px 24px;
}

.content { width: min(100%, 760px); }

.eyebrow {
  margin: 0 0 24px;
  color: #267857;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.18em;
}

h1 {
  margin: 0;
  font-size: clamp(3.5rem, 10vw, 7rem);
  line-height: 0.98;
  letter-spacing: -0.07em;
}

.period { color: #33a66f; }

.description {
  max-width: 650px;
  margin: 30px 0 0;
  color: #52665c;
  font-size: clamp(1.15rem, 2.5vw, 1.5rem);
  line-height: 1.55;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 48px 0 28px;
  padding: 24px 28px;
  border: 1px solid #dce8de;
  border-radius: 18px;
  background: #fff;
  color: #52665c;
}

.stat-number {
  color: #182a23;
  font-size: clamp(1.7rem, 5vw, 2.7rem);
  letter-spacing: -0.05em;
}

.official-link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  border-radius: 10px;
  background: #196b49;
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}

.official-link:hover { background: #115838; }
.official-link:focus-visible { outline: 3px solid #33a66f; outline-offset: 3px; }

.confetti-layer {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}
`;
