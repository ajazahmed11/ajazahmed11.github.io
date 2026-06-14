import { siteMeta } from "../data/portfolio";
import { footer } from "./classes";
import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={footer}>
      <Container>
        built &amp; maintained by {siteMeta.name} · {year}
      </Container>
    </footer>
  );
}
