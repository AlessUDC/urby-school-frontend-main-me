import type { AnnouncementAttachment } from '../components/announcements/AnnouncementAttachmentsBar';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  sender: string;
  target: string;
  priority: string;
  attachments?: AnnouncementAttachment[];
}
