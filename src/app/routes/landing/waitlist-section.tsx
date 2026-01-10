import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/form/checkbox';
import { Input } from '@/components/ui/form/input';
import { MaskedInput } from '@/components/ui/form/masked-input';
import { Select } from '@/components/ui/form/select';
import { Textarea } from '@/components/ui/form/textarea';
import { toast } from '@/components/ui/sonner';
import {
  createWaitlistInputSchema,
  useCreateWaitlist,
} from '@/features/waitlist/api/create-waitlist';
import { phoneMask } from '@/lib/masks';
import {
  ArrowRight01Icon as ArrowRight,
  LockPasswordIcon as Lock,
  Mail01Icon as Mail,
  SecurityCheckIcon as Shield,
} from 'hugeicons-react';
import { useRef } from 'react';

const PERIOD_OPTIONS = [
  { label: '1º Semestre', value: '1º Semestre' },
  { label: '2º Semestre', value: '2º Semestre' },
  { label: '3º Semestre', value: '3º Semestre' },
  { label: '4º Semestre', value: '4º Semestre' },
  { label: '5º Semestre', value: '5º Semestre' },
  { label: '6º Semestre', value: '6º Semestre' },
  { label: '7º Semestre', value: '7º Semestre' },
  { label: '8º Semestre', value: '8º Semestre' },
  { label: '9º Semestre', value: '9º Semestre' },
  { label: '10º Semestre', value: '10º Semestre' },
  { label: '11º Semestre', value: '11º Semestre' },
  { label: '12º Semestre', value: '12º Semestre' },
  { label: 'Médico(a) Formado(a)', value: 'Médico(a) Formado(a)' },
  { label: 'Residente', value: 'Residente' },
];

export const WaitlistSection = () => {
  const resetRef = useRef<(() => void) | null>(null);

  const createWaitlist = useCreateWaitlist({
    mutationConfig: {
      onSuccess: () => {
        toast.success('Inscrição realizada com sucesso!', {
          description: 'Você receberá atualizações em breve.',
        });
        if (resetRef.current) {
          resetRef.current();
        }
      },
      onError: (error: any) => {
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          'Ocorreu um erro ao realizar a inscrição. Tente novamente.';
        toast.error('Erro ao realizar inscrição', {
          description: errorMessage,
        });
      },
    },
  });

  return (
    <section id='waitlist' className='relative py-32 px-6 overflow-hidden'>
      <div className='absolute inset-0 bg-linear-to-b from-background via-primary/10 to-background' />
      <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-250 h-250 bg-primary/20 rounded-full blur-[150px]' />

      <div className='max-w-6xl mx-auto relative z-10'>
        <div className='grid lg:grid-cols-5 gap-8 items-start'>
          <div className='lg:col-span-2 space-y-8'>
            <div>
              <h3 className='text-3xl md:text-4xl font-bold leading-tight mb-6'>
                <span className='text-primary'>Você não falhou.</span>
                <br />O sistema falhou com você.
              </h3>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                Ninguém te ensinou a pensar Medicina.
              </p>
            </div>

            <div>
              <p className='text-lg text-muted-foreground leading-relaxed mb-4'>
                Te deram informação demais e esperaram que você desse um jeito.
              </p>
              <p className='text-lg text-white font-semibold'>
                O MedXStudy nasceu para mudar isso.
              </p>
            </div>

            <div>
              <p className='text-lg text-muted-foreground leading-relaxed'>
                Não para te fazer estudar mais.
              </p>
              <p className='text-lg text-white font-semibold'>
                Mas para te fazer estudar do jeito certo.
              </p>
            </div>
          </div>

          <div className='lg:col-span-3'>
            <div className='bg-card border border-secondary/30 rounded-2xl p-8 md:p-10 shadow-[0_0_50px_rgba(27,100,211,0.3)] relative overflow-hidden'>
              <div className='absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl' />
              <div className='absolute bottom-0 left-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl' />

              <div className='relative z-10'>
                <h3 className='text-2xl md:text-3xl font-bold mb-2'>
                  Cadastre-se agora
                </h3>
                <p className='text-muted-foreground mb-8'>
                  Preencha o formulário e garanta sua vaga de acesso antecipado.
                </p>

                <Form
                  schema={createWaitlistInputSchema}
                  onSubmit={(values) => {
                    createWaitlist.mutate(values);
                  }}
                  options={{
                    mode: 'onSubmit',
                    defaultValues: {
                      fullName: '',
                      email: '',
                      whatsapp: '',
                      university: '',
                      currentPeriod: '',
                      biggestChallenge: '',
                      interestedInBetaTesting: false,
                      acceptTerms: false,
                    },
                  }}
                >
                  {({ register, formState, control, reset }) => {
                    resetRef.current = reset;

                    return (
                      <div className='space-y-5'>
                        <Input
                          label='Nome Completo *'
                          placeholder='Seu Nome'
                          error={formState.errors.fullName}
                          registration={register('fullName')}
                          className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                        />

                        <div className='grid md:grid-cols-2 gap-5'>
                          <Input
                            label='E-mail Institucional *'
                            type='email'
                            placeholder='seuemail@universidade.edu.br'
                            error={formState.errors.email}
                            registration={register('email')}
                            className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                          />

                          <MaskedInput
                            label='WhatsApp (com DDD) *'
                            name='whatsapp'
                            control={control}
                            mask={phoneMask}
                            error={formState.errors.whatsapp}
                            placeholder='(11) 99999-9999'
                            className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                          />
                        </div>

                        <div className='grid md:grid-cols-2 gap-5'>
                          <Input
                            label='Universidade *'
                            placeholder='Ex: USP, UNIFESP...'
                            error={formState.errors.university}
                            registration={register('university')}
                            className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all'
                          />

                          <Select
                            label='Período Atual *'
                            error={formState.errors.currentPeriod}
                            registration={register('currentPeriod')}
                            options={PERIOD_OPTIONS}
                            placeholder='Selecione'
                            className='w-full bg-background border-2 border-secondary rounded-xl text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all [&>button]:px-4 [&>button]:py-3.5'
                          />
                        </div>

                        <Textarea
                          label='Qual seu maior desafio nos estudos?'
                          rows={3}
                          placeholder='Conte-nos brevemente...'
                          error={formState.errors.biggestChallenge}
                          registration={register('biggestChallenge')}
                          className='w-full bg-background border-2 border-secondary rounded-xl px-4 py-3.5 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none'
                        />

                        <div className='flex items-start gap-3'>
                          <Checkbox
                            registration={register('interestedInBetaTesting')}
                            error={formState.errors.interestedInBetaTesting}
                          />
                          <label
                            htmlFor='interestedInBetaTesting'
                            className='text-sm text-muted-foreground leading-relaxed cursor-pointer'
                          >
                            Tenho interesse em participar do período de testes
                            beta da plataforma.
                          </label>
                        </div>

                        <div>
                          <div className='flex items-start gap-3'>
                            <Checkbox
                              registration={register('acceptTerms')}
                              error={formState.errors.acceptTerms}
                            />
                            <label
                              htmlFor='acceptTerms'
                              className='text-sm text-muted-foreground leading-relaxed cursor-pointer'
                            >
                              Eu li e aceito os{' '}
                              <a
                                href='/terms'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='text-primary hover:text-primary/80 underline transition-colors'
                              >
                                Termos de Uso
                              </a>{' '}
                              e a{' '}
                              <a
                                href='/policy'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='text-primary hover:text-primary/80 underline transition-colors'
                              >
                                Política de Privacidade
                              </a>
                              . *
                            </label>
                          </div>
                          {formState.errors.acceptTerms && (
                            <p className='text-destructive text-xs mt-2 ml-8'>
                              {formState.errors.acceptTerms.message}
                            </p>
                          )}
                        </div>

                        <Button
                          type='submit'
                          disabled={
                            createWaitlist.isPending || formState.isSubmitting
                          }
                          isLoading={
                            createWaitlist.isPending || formState.isSubmitting
                          }
                          className='w-full py-4 h-auto bg-linear-to-r from-primary to-primary-lighter hover:from-primary/90 hover:to-primary text-white font-bold rounded-xl transition-all shadow-[0_0_30px_rgba(27,100,211,0.4)] hover:shadow-[0_0_40px_rgba(27,100,211,0.6)] text-lg disabled:opacity-50 disabled:cursor-not-allowed mt-2 [&>span]:flex [&>span]:items-center [&>span]:justify-center [&>span]:gap-2 group'
                        >
                          {createWaitlist.isPending ||
                          formState.isSubmitting ? (
                            'Enviando...'
                          ) : (
                            <>
                              Garantir Minha Vaga
                              <ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
                            </>
                          )}
                        </Button>

                        {/* Security Notice */}
                        <div className='flex items-center justify-center gap-6 pt-4 text-xs text-muted-foreground'>
                          <div className='flex items-center gap-1.5'>
                            <Shield className='w-4 h-4 text-primary' />
                            <span>100% Seguro</span>
                          </div>
                          <div className='flex items-center gap-1.5'>
                            <Lock className='w-4 h-4 text-primary' />
                            <span>Dados Protegidos</span>
                          </div>
                          <div className='flex items-center gap-1.5'>
                            <Mail className='w-4 h-4 text-primary' />
                            <span>Zero Spam</span>
                          </div>
                        </div>

                        {/* Slogan */}
                        <div className='text-center pt-8 border-t border-secondary/30 mt-8'>
                          <p className='text-lg font-bold text-white'>
                            Study Different. Think Smart. Care Better
                          </p>
                        </div>
                      </div>
                    );
                  }}
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
