import { useEffect, useRef, useState } from 'react';
import { useTranscribeAudio } from '@/features/chats/api/use-transcribe-audio';

export const useAudioRecording = () => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [duration, setDuration] = useState(0);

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
    try {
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
    } catch (error) {
      console.error('Erro ao acessar microfone:', error);
    }
  };

  const stopRecording = async (
    setValue: (field: 'message', value: string) => void,
  ) => {
    if (!mediaRecorderRef.current || !recording) return;

    mediaRecorderRef.current.onstop = async () => {
      setRecording(false);
      setTranscribing(true);

      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const buffer = await blob.arrayBuffer();

      try {
        const response = await mutateAsync(buffer);
        setValue('message', response?.message || '');
      } catch (error) {
        console.error('Erro ao transcrever áudio:', error);
      } finally {
        setTranscribing(false);
      }
    };

    mediaRecorderRef.current.stop();

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const cancelRecording = () => {
    if (!mediaRecorderRef.current || !recording) return;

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

  return {
    recording,
    transcribing,
    duration,
    formatTime,
    startRecording,
    stopRecording,
    cancelRecording,
  };
};
