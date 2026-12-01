export const demoEmail = "demo@demo.com";
export const demoPassword = "password@123";
const sessionKey = "nova-studio-demo-session";
const sessionEvent = "nova-studio-demo-session-changed";

export function matchesDemoAccount(email: string, password: string) {
  return email.trim().toLowerCase() === demoEmail && password === demoPassword;
}

export function readDemoSession() {
  try {
    return window.sessionStorage.getItem(sessionKey) === "active";
  } catch {
    return false;
  }
}

export function setDemoSession(active: boolean) {
  try {
    if (active) window.sessionStorage.setItem(sessionKey, "active");
    else window.sessionStorage.removeItem(sessionKey);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(sessionEvent));
  return true;
}

export function subscribeToDemoSession(update: () => void) {
  window.addEventListener(sessionEvent, update);
  return () => window.removeEventListener(sessionEvent, update);
}
