// A polite live region for the match's moments (UI-07). It speaks only when
// match-announcements.ts says something happened, a few times per match at most.
import { useEffect, useRef, useState } from 'react';

import type { MatchStatus } from '../../../../application/match/match-status';
import { announcementFor } from './match-announcements';

export function MatchAnnouncer({ status }: { readonly status: MatchStatus | undefined }) {
  const previous = useRef<MatchStatus | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!status) return;
    const next = announcementFor(previous.current, status);
    previous.current = status;
    if (next) setMessage(next);
  }, [status]);

  return (
    <p className="visually-hidden" role="status" data-testid="match-announcer">
      {message}
    </p>
  );
}
