import { useState } from 'react';
import { useChatSessions } from '../api/get-chat-sessions';
import { useNavigate } from 'react-router';
import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

export default function ChatSessionsPanel() {
  const { data: user } = useUser();
  const [search, setSearch] = useState('');
  const { data: sessions, isLoading, isError } = useChatSessions({ search });
  const navigate = useNavigate();

  return (
    <div className='flex flex-col h-full border-r p-4 gap-4 w-[1000px]'>
      <h3>Chats</h3>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder='Pesquisar'
        className='border rounded p-2 w-full'
      />

      <div className='flex-1 overflow-y-auto'>
        <hr className='mb-2' />
        {isLoading && <span>Carregando...</span>}
        {isError && <span>Erro ao carregar</span>}
        {!sessions?.data.length && !isLoading && (
          <span>Nenhum registro de chat</span>
        )}

        <ul className='flex flex-col gap-2'>
          {sessions?.data?.map((session) => (
            <li
              key={session._id}
              onClick={() => {
                navigate(
                  paths.student.chatSession.getHref(
                    user!.studentId!._id,
                    session._id,
                  ),
                );
              }}
              className='border rounded p-2 text-sm'
            >
              {session.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
