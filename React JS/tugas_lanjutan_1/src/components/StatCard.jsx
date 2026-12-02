/**
 * Komponen kartu statistik reusable untuk Admin Dashboard.
 *
 * @param {Object} props
 * @param {string} props.label - Label metrik
 * @param {string|number} props.value - Nilai utama metrik
 * @param {string} props.subtitle - Keterangan singkat di bawah nilai
 * @param {string} props.icon - Kelas ikon Bootstrap Icons
 * @param {'violet'|'cyan'|'emerald'|'amber'} [props.accent='violet'] - Tema warna aksen
 */
export default function StatCard({
  label,
  value,
  subtitle,
  icon,
  accent = 'violet',
}) {
  const accentStyles = {
    violet: {
      bg: 'rgba(139, 92, 246, 0.16)',
      border: 'rgba(139, 92, 246, 0.3)',
      color: '#c4b5fd',
    },
    cyan: {
      bg: 'rgba(6, 182, 212, 0.16)',
      border: 'rgba(6, 182, 212, 0.3)',
      color: '#38bdf8',
    },
    emerald: {
      bg: 'rgba(16, 185, 129, 0.16)',
      border: 'rgba(16, 185, 129, 0.3)',
      color: '#34d399',
    },
    amber: {
      bg: 'rgba(245, 158, 11, 0.16)',
      border: 'rgba(245, 158, 11, 0.3)',
      color: '#fbbf24',
    },
  };

  const palette = accentStyles[accent] || accentStyles.violet;

  return (
    <div className="glass-card glass-card-interactive p-3 p-md-4 h-100">
      <div className="d-flex justify-content-between align-items-start gap-3">
        <div>
          <span className="text-secondary small fw-medium d-block mb-1">{label}</span>
          <div className="fs-3 fw-extrabold text-white lh-1 mb-2">{value}</div>
          {subtitle && (
            <span className="text-secondary" style={{ fontSize: '0.78rem' }}>
              {subtitle}
            </span>
          )}
        </div>
        <div
          className="stat-icon-box"
          style={{
            background: palette.bg,
            border: `1px solid ${palette.border}`,
            color: palette.color,
          }}
        >
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
    </div>
  );
}
