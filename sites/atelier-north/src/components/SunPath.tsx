// Sun-path diagram, computed at build time (no client JS): altitude against azimuth for the equinox and the
// June solstice at the given latitude. Concept B's "exact" layer, adopted in ART_DIRECTION.md.
import { noonAltitude, SOLSTICE_DECLINATION, sunPath } from '@/lib/sun';

const W = 640, H = 300, L = 44, R = 16, T = 18, B = 40;
const X = (az: number) => L + ((az - 30) / 300) * (W - L - R);
const Y = (alt: number) => H - B - (alt / 65) * (H - T - B);

export function SunPath({ latitude, place }: { latitude: number; place: string }) {
  const days = [
    { decl: 0, label: '21 March' },
    { decl: SOLSTICE_DECLINATION, label: '21 June' },
  ];
  const summary = days.map((d) => `${d.label}: noon ${noonAltitude(latitude, d.decl).toFixed(1)}°`).join('; ');
  return (
    <svg className="sunpath" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Sun path at ${place}, ${latitude}° north. ${summary}.`}>
      {[0, 15, 30, 45, 60].map((a) => (
        <g key={a}>
          <line className="sunpath__grid" x1={L} x2={W - R} y1={Y(a)} y2={Y(a)} />
          <text className="sunpath__axis" x={L - 8} y={Y(a) + 4} textAnchor="end">{a}°</text>
        </g>
      ))}
      {[
        [90, 'E'],
        [180, 'S'],
        [270, 'W'],
      ].map(([az, label]) => (
        <text key={label} className="sunpath__axis" x={X(az as number)} y={H - 14} textAnchor="middle">{label}</text>
      ))}
      {days.map((d) => {
        const pts = sunPath(latitude, d.decl).map((p) => `${X(p.azimuth).toFixed(1)},${Y(p.altitude).toFixed(1)}`).join(' ');
        const noon = noonAltitude(latitude, d.decl);
        return (
          <g key={d.label}>
            <polyline className="sunpath__arc" points={pts} />
            <circle className="sunpath__sun" cx={X(180)} cy={Y(noon)} r={4} />
            {/* the equinox label sits left of its apex, the solstice label right: on narrow screens the June arc runs
                through anything placed right of the March apex */}
            <text className="sunpath__label" x={d.decl === 0 ? X(180) - 10 : X(180) + 10} y={Y(noon) - 8} textAnchor={d.decl === 0 ? 'end' : 'start'}>{`${d.label} · ${noon.toFixed(1)}°`}</text>
          </g>
        );
      })}
    </svg>
  );
}
