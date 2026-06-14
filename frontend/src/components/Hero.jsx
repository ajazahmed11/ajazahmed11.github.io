import { hero, siteMeta } from "../data/portfolio";
import { heroSection, kicker, heroTitle, heroAccent, heroLede } from "../utils/classes";
import Container from "./Container";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <header className={heroSection}>
      <Container>
        <Reveal delay={0.05}>
          <div className={kicker}>{hero.kicker}</div>
        </Reveal>
        <Reveal delay={0.15}>
          <h1 className={heroTitle}>
            {siteMeta.name}
            <span className={heroAccent}>.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p className={heroLede}>{hero.lede}</p>
        </Reveal>
      </Container>
    </header>
  );
}
