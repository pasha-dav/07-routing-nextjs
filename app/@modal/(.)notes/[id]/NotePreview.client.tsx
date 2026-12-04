'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';
import { fetchNoteById } from '@/lib/api';
import css from './NotePreview.module.css';

export default function NotePreviewClient() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  const close = () => router.back();

  return (
    <Modal onClose={close}>
      <div className={css.container}>
        <div className={css.item}>
          <button type="button" className={css.backBtn} onClick={close}>
            Back
          </button>
          {isLoading && <p>Loading, please wait...</p>}
          {(isError || (!isLoading && !note)) && <p>Something went wrong.</p>}
          {note && (
            <>
              <div className={css.header}>
                <h2>{note.title}</h2>
              </div>
              <p className={css.tag}>{note.tag}</p>
              <p className={css.content}>{note.content}</p>
              <p className={css.date}>
                {new Date(note.createdAt).toLocaleDateString('en-GB', {
                  timeZone: 'Europe/Kyiv',
                })}
              </p>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
