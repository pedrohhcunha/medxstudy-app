import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Mic, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranscribeAudio } from '../api/use-transcribe-audio';

type AudioRecorderProps = {
  setInput: (value: string) => void;
};

export function AudioRecorder({ setInput }: AudioRecorderProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [duration, setDuration] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const { mutateAsync } = useTranscribeAudio();

  useEffect(() => {
    if (recording) {
      intervalRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setDuration(0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [recording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    streamRef.current = stream;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
    setTranscribing(false);
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current || !recording) return;

    mediaRecorderRef.current.onstop = async () => {
      setTranscribing(true);
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const buffer = await blob.arrayBuffer();

      try {
        const response = await mutateAsync(buffer);
        setInput(response?.message || '');
      } catch (error) {
        console.error('Erro ao transcrever áudio:', error);
      } finally {
        setTranscribing(false);
        setRecording(false);
      }
    };

    mediaRecorderRef.current.stop();
    setRecording(false);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const cancelRecording = () => {
    if (!mediaRecorderRef.current || !recording) return;

    // Limpar o handler para evitar processamento do áudio cancelado
    mediaRecorderRef.current.onstop = null;
    mediaRecorderRef.current.stop();

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    chunksRef.current = [];
    setRecording(false);
    setTranscribing(false);
    setDuration(0);
  };

  if (transcribing) {
    return (
      <div className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm animate-pulse'>
        <div className='relative flex items-center justify-center'>
          <div className='absolute inset-0 rounded-full bg-primary/20 animate-ping' />
          <Mic className='h-4 w-4 relative z-10' />
        </div>
        <span className='text-xs font-medium'>Transcrevendo...</span>
      </div>
    );
  }

  if (recording) {
    return (
      <div className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/10 border border-destructive/20 shadow-sm'>
        <div className='relative flex items-center justify-center w-6 h-6 animate-pulse'>
          <div className='absolute inset-0 rounded-full border-2 border-destructive/50' />
          <Button
            size='smallIcon'
            variant='ghost'
            className={cn(
              'rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 relative z-10',
              'transition-all duration-300 ease-in-out shadow-sm'
            )}
            onClick={stopRecording}
            aria-label='Parar gravação'
          >
            <Mic className='h-4 w-4' />
          </Button>
        </div>
        <span className='text-xs font-medium text-destructive min-w-[2.5rem] tabular-nums'>
          {formatTime(duration)}
        </span>
        <Button
          size='smallIcon'
          variant='ghost'
          className='h-6 w-6 rounded-full hover:bg-destructive/20 text-destructive transition-colors'
          onClick={cancelRecording}
          aria-label='Cancelar gravação'
        >
          <X className='h-3 w-3' />
        </Button>
      </div>
    );
  }

  return (
    <Button
      size='smallIcon'
      variant='ghost'
      className={cn(
        'rounded-full transition-all duration-300 ease-in-out',
        'hover:bg-primary/10 hover:text-primary',
        'focus-visible:ring-2 focus-visible:ring-primary/20'
      )}
      onClick={startRecording}
      aria-label='Iniciar gravação de áudio'
    >
      <Mic className='h-4 w-4' />
    </Button>
  );
}
