export function MarketingArea() {
  return (
    <div className='relative hidden lg:block overflow-hidden'>
      <div className='absolute inset-0 bg-gradient-to-br from-primary via-primary/75 to-primary/50 opacity-80' />
      <div className='absolute inset-0 backdrop-blur-3xl' />
      <div className='absolute inset-0 mix-blend-overlay bg-[radial-gradient(circle_at_50%_120%,var(--chart-4),transparent_70%)]' />
    </div>
  );
}
