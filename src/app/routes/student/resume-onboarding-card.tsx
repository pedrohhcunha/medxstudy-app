import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';
import type { User } from '@/types/api';
import { useNavigate } from 'react-router';

export const ResumeOnboardingCard = ({ user }: { user: User }) => {
  const navigate = useNavigate();

  return (
    <div className='p-4 bg-muted/50 border rounded-md flex items-center justify-between'>
      <div>
        <p className='font-semibold'>Complete seu onboarding</p>
        <p className='text-sm text-muted-foreground'>
          Seu perfil está incompleto. Conclua o onboarding para ter acesso a
          todos os recursos.
        </p>
      </div>
      <div>
        <Button
          onClick={() =>
            navigate(
              paths.student.onboarding.getHref(
                String(user?.studentId?._id ?? ''),
              ),
            )
          }
        >
          Ir para Onboarding
        </Button>
      </div>
    </div>
  );
};
