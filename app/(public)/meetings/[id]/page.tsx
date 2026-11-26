import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import MeetingDetail from '@/components/MeetingDetail';
import PrintButton from '@/components/PrintButton';
import { getCurrentUser } from '@/lib/dal';
import { formatLongDate } from '@/lib/dates';
import { MEETING_TYPE_LABELS, isSacramentMeeting } from '@/lib/meeting-display';
import { fetchMeetingById } from '@/lib/meetings-api';
import { getMeetingById } from '@/lib/meetings-db';
import { openGraphFor } from '@/lib/site-metadata';

interface MeetingPageProps {
  params: Promise<{ id: string }>;
}

// Per-meeting title and description, e.g. "Sacrament meeting, Sunday, November 8, 2026".
export async function generateMetadata({ params }: MeetingPageProps): Promise<Metadata> {
  const { id } = await params;
  const meeting = /^\d+$/.test(id) ? await getMeetingById(Number(id)) : undefined;
  if (!meeting) {
    return { title: 'Meeting not found' };
  }

  const date = formatLongDate(meeting.date);
  const label = MEETING_TYPE_LABELS[meeting.meetingType];
  const title = `${label}, ${date}`;
  const speakers = meeting.speakers
    .filter((item) => item.type === 'speaker')
    .map((item) => item.name);

  let description: string;
  if (!isSacramentMeeting(meeting.meetingType)) {
    description = `${label} on ${date}. There is no ward sacrament meeting this week.`;
  } else if (meeting.meetingType === 'testimony') {
    description = `Testimony meeting program for ${date}, conducted by ${meeting.conducting}.`;
  } else {
    description = `${label} program for ${date}, conducted by ${meeting.conducting}.${
      speakers.length > 0 ? ` Speakers: ${speakers.join(', ')}.` : ''
    }`;
  }

  return { title, description, openGraph: openGraphFor(title, description, 'article') };
}

export default async function MeetingPage({ params }: MeetingPageProps) {
  const { id } = await params;
  const meeting = await fetchMeetingById(id);

  if (!meeting) {
    notFound();
  }

  const canManage = (await getCurrentUser()) !== null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/meetings" className="font-semibold text-primary underline underline-offset-2">
          Back to all meetings
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          {canManage && (
            <Link
              href={`/meetings/${meeting.id}/edit`}
              className="rounded-md border border-primary px-4 py-2 font-semibold text-primary transition-colors hover:bg-primary-soft"
            >
              Edit meeting
            </Link>
          )}
          <PrintButton />
        </div>
      </div>
      <MeetingDetail meeting={meeting} />
    </div>
  );
}
