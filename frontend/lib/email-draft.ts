export function prepareDraft(email: string, subject: string, body: string) {
  const url =
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body);
  const manual = url.length > 1900;
  if (!manual) window.location.href = url;
  return { manual, text: subject + '\n\n' + body };
}
