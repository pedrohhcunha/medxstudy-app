export function DnxIcon({ className }: { className?: string }) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        background: 'currentColor',
        maskImage:
          'url(/medxstudy-dnx-icons/DNX%20ICON_Science%20Blue.svg)',
        maskSize: 'contain',
        maskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskImage:
          'url(/medxstudy-dnx-icons/DNX%20ICON_Science%20Blue.svg)',
        WebkitMaskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}
