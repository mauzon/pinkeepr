/**
 * Open an https URL in a new tab when the browser allows it.
 * iOS often blocks window.open from a <select> onChange; assign same-tab as fallback.
 */
export function openExternalUrl(url: string): void {
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (opened === null) {
    window.location.assign(url);
  }
}