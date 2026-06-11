interface Props {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: Props) {
  return (
    <div style={{ marginBottom: 56 }}>
      <h2
        className="font-extrabold section-underline"
        style={{
          fontSize: 46,
          fontWeight: 700,
          color: '#e2e8f0',
          lineHeight: 1.15,
          letterSpacing: '-0.025em',
        }}
      >
        {title}
        <span style={{ color: '#00f5ff' }}>.</span>
      </h2>
      {subtitle && (
        <p
          className="mt-5"
          style={{
            fontSize: 16,
            lineHeight: 1.75,
            color: 'rgba(226,232,240,0.5)',
            maxWidth: 520,
            fontWeight: 400,
            letterSpacing: '0.01em',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
