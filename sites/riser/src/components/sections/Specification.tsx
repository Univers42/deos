// 05 Specification (contracts/home.md § 05): split asymmetric, a real table, values in mono with their unit.
import { SPEC } from '@/content/copy';
import { Measured } from '../ui/Measured';

export function Specification() {
  return (
    <section id="specification" className="spec grid" aria-labelledby="spec-title">
      <div className="spec__head">
        <h2 id="spec-title" className="h2">{SPEC.title}</h2>
        <p>{SPEC.lead}</p>
      </div>
      <table className="spec__table">
        <caption className="visually-hidden">{SPEC.title}</caption>
        <tbody>
          {SPEC.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td className={r.value.startsWith('[PLACEHOLDER') ? undefined : 'value'}>
                <Measured text={r.value} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
