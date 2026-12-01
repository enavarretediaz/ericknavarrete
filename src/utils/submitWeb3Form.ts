const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const DEFAULT_WEB3FORMS_KEY = '1ff86258-757e-4b59-9ebc-87c402828faa';

export interface Web3FormPayload {
  subject: string;
  name: string;
  email: string;
  message: string;
  phone?: string;
  projectType?: string;
  preferredChannel?: string;
  sourcePage: string;
  botcheck?: string;
}

export async function submitWeb3Form(payload: Web3FormPayload): Promise<void> {
  const accessKey =
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    DEFAULT_WEB3FORMS_KEY;

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: payload.subject,
      from_name: payload.name,
      name: payload.name,
      email: payload.email,
      replyto: payload.email,
      phone: payload.phone || '-',
      project_type: payload.projectType || '-',
      preferred_channel: payload.preferredChannel || 'Email',
      source_page: payload.sourcePage,
      message: payload.message,
      botcheck: payload.botcheck ?? '',
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Error sending form via Web3Forms.');
  }
}
