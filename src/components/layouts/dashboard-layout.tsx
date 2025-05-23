export const DashboardLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className='flex h-screen w-screen flex-col'>
      {/* Top Navigation Bar */}
      <header className='flex h-16 items-center justify-between border-b bg-background px-6'>
        <div className='flex items-center gap-2'>
          <span className='text-xl font-bold'>Logo</span>
        </div>
        <div className='flex items-center gap-4'>
          <div className='h-8 w-8 rounded-full bg-muted'></div>
        </div>
      </header>

      <div className='flex h-[calc(100vh-4rem)]'>
        <aside className='w-64 border-r bg-sidebar p-4'>
          <nav className='flex flex-col gap-2'>
            <a href='#' className='rounded-lg p-2 hover:bg-sidebar-accent'>
              Dashboard
            </a>
            <a href='#' className='rounded-lg p-2 hover:bg-sidebar-accent'>
              Users
            </a>
            <a href='#' className='rounded-lg p-2 hover:bg-sidebar-accent'>
              Settings
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className='flex-1 overflow-auto p-6'>{children}</main>
      </div>
    </div>
  );
};
