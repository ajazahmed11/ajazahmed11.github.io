import { contactLink, contactLinkLabel } from "../utils/classes";

export default function ContactLinkItem({ label, value, href }) {
  return (
    <a href={href} className={contactLink}>
      <span className={contactLinkLabel}>{label}&nbsp;&nbsp;→</span> {value}
    </a>
  );
}
