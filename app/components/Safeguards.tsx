import Row from "./Row";
import Tag from "./Tag";
import { SAFEGUARDS } from "@/app/data/impartiality";

/** Each safeguard, marked with what it actually is today. */
export default function Safeguards({ level }: { level: 2 | 3 }) {
  return (
    <div className="terms safeguards">
      {SAFEGUARDS.map((s) => (
        <Row
          key={s.title}
          title={s.title}
          level={level}
          aside={<span className={s.state.replaceAll(" ", "-")}><Tag>{s.state}</Tag></span>}
        >
          <p>{s.desc}</p>
        </Row>
      ))}
    </div>
  );
}
