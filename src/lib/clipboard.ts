/**
 * Copy text to the clipboard. Tries the Clipboard API, then a hidden-textarea + execCommand fallback.
 * Never throws: resolves 'copied' or 'failed' so the UI can offer a manual fallback.
 */
export async function copyText(
  text: string,
  nav: Navigator = navigator,
  doc: Document = document,
): Promise<'copied' | 'failed'> {
  try {
    if (nav.clipboard?.writeText) {
      await nav.clipboard.writeText(text);
      return 'copied';
    }
  } catch {
    // Permission denied or insecure context: fall through to the legacy path.
  }
  let area: HTMLTextAreaElement | null = null;
  try {
    area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    Object.assign(area.style, { position: 'fixed', top: '-1000px', opacity: '0' });
    doc.body.appendChild(area);
    area.select();
    return doc.execCommand('copy') ? 'copied' : 'failed';
  } catch {
    return 'failed';
  } finally {
    area?.remove();
  }
}
