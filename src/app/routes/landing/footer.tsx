import {
  Mail01Icon as Mail,
  CallIcon as Phone,
  Location01Icon as MapPin,
  InstagramIcon,
  Linkedin01Icon,
} from 'hugeicons-react';
import { Link, useNavigate, useLocation } from 'react-router';
import medxLogo from '@/assets/images/medx-vertical-branca.png';

interface FooterProps {
  handleScroll?: (id: string) => void;
}

export const Footer = ({ handleScroll }: FooterProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  const handleNavigation = (sectionId: string) => {
    if (isLandingPage && handleScroll) {
      handleScroll(sectionId);
    } else {
      navigate(`/#${sectionId}`);
    }
  };
  return (
    <footer className='bg-card border-t border-secondary/30 pt-20 pb-8 px-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16'>
          <div className='space-y-4'>
            <div
              className='flex items-center cursor-pointer'
              onClick={() => window.scrollTo(0, 0)}
            >
              <img
                src={medxLogo}
                alt='MedX Study Logo'
                className='h-6 w-auto'
              />
            </div>
            <p className='text-sm text-muted-foreground leading-relaxed'>
              O primeiro Ecossistema Cognitivo para estudantes de medicina.
              Study Different. Think Smart. Care Better.
            </p>
            <div className='flex gap-3 pt-2'>
              <a
                href='https://www.instagram.com/medx.study'
                target='_blank'
                rel='noopener noreferrer'
                className='w-10 h-10 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group'
              >
                <InstagramIcon className='w-5 h-5 text-muted-foreground group-hover:text-white transition-colors' />
              </a>
              <a
                href='https://linkedin.com/company/medxstudy'
                target='_blank'
                rel='noopener noreferrer'
                className='w-10 h-10 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group'
              >
                <Linkedin01Icon className='w-5 h-5 text-muted-foreground group-hover:text-white transition-colors' />
              </a>
            </div>
          </div>

          <div>
            <h4 className='font-bold text-white mb-4'>Navegação</h4>
            <ul className='space-y-3'>
              <li>
                <button
                  onClick={() => handleNavigation('problems')}
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  O Problema
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('ecosystem')}
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  O Ecossistema
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('genome')}
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Genome AI
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='font-bold text-white mb-4'>Plataforma</h4>
            <ul className='space-y-3'>
              <li>
                <Link
                  to='/auth/register'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Criar conta
                </Link>
              </li>
              <li>
                <Link
                  to='/auth/login'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Entrar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='font-bold text-white mb-4'>Legal</h4>
            <ul className='space-y-3'>
              <li>
                <Link
                  to='/about'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  to='/manifesto'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Manifesto
                </Link>
              </li>
              <li>
                <Link
                  to='/terms'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link
                  to='/privacy'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className='font-bold text-white mb-4'>Contato</h4>
            <ul className='space-y-3'>
              <li className='flex items-start gap-2'>
                <MapPin className='w-4 h-4 text-primary mt-0.5 shrink-0' />
                <span className='text-sm text-muted-foreground leading-relaxed'>
                  Florianópolis - SC
                  <br />
                  CEP: 88000-000
                </span>
              </li>
              <li className='flex items-center gap-2'>
                <Mail className='w-4 h-4 text-primary shrink-0' />
                <a
                  href='mailto:contato@medxstudy.com.br'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  contato@medxstudy.com.br
                </a>
              </li>
              <li className='flex items-center gap-2'>
                <Phone className='w-4 h-4 text-primary shrink-0' />
                <a
                  href='tel:+554991645134'
                  className='text-sm text-muted-foreground hover:text-primary transition'
                >
                  +55 (49) 99164-5134
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className='pt-8 border-t border-secondary/30'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground'>
            <div>© 2026 MedXStudy. Todos os direitos reservados.</div>
            <div className='flex items-center gap-2'>
              Desenvolvido por{' '}
              <a
                href='https://epicora.com.br'
                target='_blank'
                rel='noopener noreferrer'
                className='font-semibold text-primary hover:text-primary/80 transition'
              >
                Epicora
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
