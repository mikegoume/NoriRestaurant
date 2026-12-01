export default function ImagePlaceholder({ caption, style, src, className }) {
  if (src) {
    return (
      <img
        src={src}
        alt={caption || ''}
        className={className}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          ...style,
        }}
      />
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        textAlign: 'center',
        fontSize: '11px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--text-faint)',
        background: 'var(--media)',
        ...style,
      }}
    >
      {caption}
    </div>
  );
}
