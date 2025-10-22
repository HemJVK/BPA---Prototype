import type { EmailDraft } from '../types';

const markdownToHtml = (text: string): string => {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') // bold
    .replace(/\*(.*?)\*/g, '<i>$1</i>')     // italic
    .replace(/`([^`]+)`/g, '<code>$1</code>') // inline code
    .replace(/\n/g, '<br>'); // newlines
};

// Function to create a MIME message for Gmail API
const createMimeMessage = (draft: EmailDraft): string => {
  const to = `To: ${draft.to}`;
  const subject = `Subject: ${draft.subject}`;
  const htmlBody = markdownToHtml(draft.body);
  const message = [
    'Content-Type: text/html; charset="UTF-8"',
    'MIME-Version: 1.0',
    'Content-Transfer-Encoding: 7bit',
    to,
    subject,
    '',
    htmlBody,
  ].join('\n');
  
  // Base64-encode the message for the Gmail API, making it URL-safe.
  return btoa(unescape(encodeURIComponent(message))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export const sendEmail = async (draft: EmailDraft, accessToken: string): Promise<void> => {
  const rawMessage = createMimeMessage(draft);
  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      raw: rawMessage,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Gmail API error:', errorData);
    throw new Error(`Failed to send email: ${errorData.error.message || 'Check browser console for details.'}`);
  }
};
