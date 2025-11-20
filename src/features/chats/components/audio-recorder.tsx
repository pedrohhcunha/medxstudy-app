import { useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useTranscribeAudio } from '../api/use-transcribe-audio';
import { Button } from '@/components/ui/button';

type AudioRecorderProps = {
  setInput: (value: string) => void;
};

export function AudioRecorder({ setInput }: AudioRecorderProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);

  const { mutateAsync } = useTranscribeAudio();

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;

    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const buffer = await blob.arrayBuffer();
     const response = await mutateAsync(buffer);

     setInput(response?.message || "");
    };

    mediaRecorderRef.current.stop();
    setRecording(false);
  };

  return (
    <div>
      <Button className="rounded-full" onClick={recording ? stopRecording : startRecording}>
        {recording ? <MicOff /> : <Mic /> }
      </Button>
    </div>
  );
}
