import medxIcon from '@/assets/images/medx.png';

export const AppLoading = () => {
  return (
    <div className='fixed inset-0 flex flex-col items-center justify-center bg-background animate-in fade-in duration-300'>
      <div className='flex flex-col items-center gap-6'>
        <img
          src={medxIcon}
          alt='MedXStudy'
          className='h-12 w-auto opacity-90'
          draggable={false}
        />
        <div className='flex items-center gap-1.5'>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className='block h-1.5 w-1.5 rounded-full bg-primary/50 animate-bounce'
              style={{
                animationDelay: `${i * 150}ms`,
                animationDuration: '1s',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
