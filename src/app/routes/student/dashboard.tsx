import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ContentLayout } from '@/components/layouts';
import {
  BookOpen,
  Brain,
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Award,
  Target,
  Activity,
  AlertTriangle,
} from 'lucide-react';

export default function DashboardRoute() {
  const stats = [
    {
      title: 'Horas de Estudo',
      value: '127h',
      change: '+12%',
      icon: Clock,
      color: 'text-blue-600',
    },
    {
      title: 'Módulos Completos',
      value: '8/12',
      change: '+2 esta semana',
      icon: BookOpen,
      color: 'text-green-600',
    },
    {
      title: 'Pontuação Média',
      value: '87%',
      change: '+5%',
      icon: TrendingUp,
      color: 'text-purple-600',
    },
    {
      title: 'Ranking',
      value: '#23',
      change: '↑ 3 posições',
      icon: Award,
      color: 'text-orange-600',
    },
  ];

  const recentActivities = [
    {
      subject: 'Anatomia',
      topic: 'Sistema Cardiovascular',
      time: '2h atrás',
      score: 92,
    },
    {
      subject: 'Fisiologia',
      topic: 'Função Renal',
      time: '5h atrás',
      score: 85,
    },
    {
      subject: 'Patologia',
      topic: 'Doenças Infecciosas',
      time: '1 dia atrás',
      score: 78,
    },
    {
      subject: 'Farmacologia',
      topic: 'Antibióticos',
      time: '2 dias atrás',
      score: 90,
    },
  ];

  const upcomingExams = [
    { subject: 'Anatomia', date: '15 Jan', time: '14:00', difficulty: 'Médio' },
    {
      subject: 'Fisiologia',
      date: '18 Jan',
      time: '10:00',
      difficulty: 'Alto',
    },
    {
      subject: 'Patologia',
      date: '22 Jan',
      time: '16:00',
      difficulty: 'Médio',
    },
  ];

  const studyStreak = 23;
  const weeklyGoal = 25;
  const currentWeek = 18;

  return (
    <ContentLayout title='Dashboard de Estudante'>
      <div className='space-y-6'>
        <Alert className='border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950'>
          <AlertTriangle className='h-4 w-4 text-amber-600 dark:text-amber-400' />
          <AlertDescription className='text-amber-800 dark:text-amber-200'>
            <strong>Atenção:</strong> Este dashboard contém dados fictícios e
            será atualizado em breve para refletir o propósito real do sistema.
          </AlertDescription>
        </Alert>

        {/* Stats Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className='p-6'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm font-medium text-muted-foreground'>
                      {stat.title}
                    </p>
                    <p className='text-2xl font-bold text-foreground'>
                      {stat.value}
                    </p>
                    <p className='text-sm text-green-600 dark:text-green-400'>
                      {stat.change}
                    </p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Target className='h-5 w-5' />
                Progresso Semanal
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div>
                <div className='flex justify-between text-sm mb-2'>
                  <span>Meta Semanal</span>
                  <span>
                    {currentWeek}/{weeklyGoal}h
                  </span>
                </div>
                <Progress
                  value={(currentWeek / weeklyGoal) * 100}
                  className='h-2'
                />
              </div>
              <div>
                <div className='flex justify-between text-sm mb-2'>
                  <span>Sequência de Estudos</span>
                  <span>{studyStreak} dias</span>
                </div>
                <Progress value={(studyStreak / 30) * 100} className='h-2' />
              </div>
              <div className='flex items-center gap-4 pt-4'>
                <div className='flex items-center gap-2'>
                  <div className='w-3 h-3 bg-blue-500 rounded-full'></div>
                  <span className='text-sm'>Anatomia</span>
                </div>
                <div className='flex items-center gap-2'>
                  <div className='w-3 h-3 bg-green-500 rounded-full'></div>
                  <span className='text-sm'>Fisiologia</span>
                </div>
                <div className='flex items-center gap-2'>
                  <div className='w-3 h-3 bg-purple-500 rounded-full'></div>
                  <span className='text-sm'>Patologia</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Activity className='h-5 w-5' />
                Atividades Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className='flex items-center justify-between p-3 bg-muted rounded-lg'
                  >
                    <div>
                      <p className='font-medium text-sm text-foreground'>
                        {activity.subject}
                      </p>
                      <p className='text-xs text-muted-foreground'>
                        {activity.topic}
                      </p>
                      <p className='text-xs text-muted-foreground'>
                        {activity.time}
                      </p>
                    </div>
                    <div className='text-right'>
                      <Badge
                        variant={activity.score >= 85 ? 'default' : 'secondary'}
                      >
                        {activity.score}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Upcoming Exams */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Calendar className='h-5 w-5' />
                Próximas Provas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='space-y-3'>
                {upcomingExams.map((exam, index) => (
                  <div
                    key={index}
                    className='flex items-center justify-between p-3 border rounded-lg'
                  >
                    <div>
                      <p className='font-medium text-sm text-foreground'>
                        {exam.subject}
                      </p>
                      <p className='text-xs text-muted-foreground'>
                        {exam.date} às {exam.time}
                      </p>
                    </div>
                    <Badge
                      variant={
                        exam.difficulty === 'Alto' ? 'destructive' : 'secondary'
                      }
                    >
                      {exam.difficulty}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Study Tips */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Brain className='h-5 w-5' />
                Dicas de Estudo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='space-y-3'>
                <div className='p-3 bg-blue-50 dark:bg-blue-950 rounded-lg'>
                  <p className='text-sm font-medium text-blue-900 dark:text-blue-100'>
                    Técnica Pomodoro
                  </p>
                  <p className='text-xs text-blue-700 dark:text-blue-300'>
                    25min estudo + 5min pausa
                  </p>
                </div>
                <div className='p-3 bg-green-50 dark:bg-green-950 rounded-lg'>
                  <p className='text-sm font-medium text-green-900 dark:text-green-100'>
                    Revisão Ativa
                  </p>
                  <p className='text-xs text-green-700 dark:text-green-300'>
                    Teste seus conhecimentos
                  </p>
                </div>
                <div className='p-3 bg-purple-50 dark:bg-purple-950 rounded-lg'>
                  <p className='text-sm font-medium text-purple-900 dark:text-purple-100'>
                    Mapas Mentais
                  </p>
                  <p className='text-xs text-purple-700 dark:text-purple-300'>
                    Visualize conexões
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Class Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Users className='h-5 w-5' />
                Estatísticas da Turma
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                <div className='flex justify-between items-center'>
                  <span className='text-sm text-muted-foreground'>
                    Sua posição
                  </span>
                  <span className='font-bold text-lg text-foreground'>#23</span>
                </div>
                <div className='flex justify-between items-center'>
                  <span className='text-sm text-muted-foreground'>
                    Total de alunos
                  </span>
                  <span className='font-bold text-foreground'>156</span>
                </div>
                <div className='flex justify-between items-center'>
                  <span className='text-sm text-muted-foreground'>
                    Média da turma
                  </span>
                  <span className='font-bold text-foreground'>82%</span>
                </div>
                <div className='pt-2'>
                  <div className='flex justify-between text-xs mb-1'>
                    <span className='text-muted-foreground'>Progresso</span>
                    <span className='text-foreground'>87%</span>
                  </div>
                  <Progress value={87} className='h-2' />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ContentLayout>
  );
}
