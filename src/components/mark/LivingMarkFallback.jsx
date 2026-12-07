import markUrl from '../../assets/devintco-mark.svg'

// Static fallback: the exact SVG silhouette used as a mask over a silver/cyan/violet gradient.
export default function LivingMarkFallback() {
  const mask = `url("${markUrl}")`
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 'min(26vw, 360px)',
      }}
    >
      <div
        style={{
          height: 'min(80vh, 90vw)',
          aspectRatio: '252 / 230',
          background:
            'linear-gradient(135deg, #f4f7fb 0%, #9fb2c8 30%, #38d6ff 52%, #7c5cff 74%, #dfe6f2 100%)',
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
    </div>
  )
}
