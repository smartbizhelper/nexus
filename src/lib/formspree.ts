/**
 * Formspree integration utilities.
 * Uses env vars so form IDs stay out of source code.
 * Falls back to '#' if env vars are not configured.
 */

export const FORMSPREE_IDS = {
  contact: process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID || '',
  career: process.env.NEXT_PUBLIC_FORMSPREE_CAREER_ID || '',
  newsletter: process.env.NEXT_PUBLIC_FORMSPREE_NEWSLETTER_ID || '',
} as const;

/** Build the Formspree endpoint URL for a given form type */
export function getFormspreeEndpoint(formType: keyof typeof FORMSPREE_IDS): string {
  const id = FORMSPREE_IDS[formType];
  if (!id) {
    console.warn(`[Formspree] ID for "${formType}" is not configured — set NEXT_PUBLIC_FORMSPREE_${formType.toUpperCase()}_ID`);
    return '#';
  }
  return `https://formspree.io/f/${id}`;
}

/** Submit form data to Formspree with proper error handling */
export async function submitToFormspree(
  formType: keyof typeof FORMSPREE_IDS,
  data: FormData
): Promise<{ success: boolean; error?: string }> {
  const endpoint = getFormspreeEndpoint(formType);

  if (endpoint === '#') {
    return { success: false, error: 'Form is not configured. Please contact us directly.' };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: (errorData as Record<string, string>).error || 'Failed to submit form',
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error — please try again',
    };
  }
}
