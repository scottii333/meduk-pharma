// The service list and the contact form share no state, so a window event carries the chosen service.
const SERVICE_ENQUIRY_EVENT = "meduk:service-enquiry";

/** Tells the contact form that the visitor wants to ask about `service`. */
export function requestServiceEnquiry(service: string): void {
  window.dispatchEvent(new CustomEvent(SERVICE_ENQUIRY_EVENT, { detail: service }));
}

/** Calls `handler` with each requested service; returns the function that stops listening. */
export function onServiceEnquiry(handler: (service: string) => void): () => void {
  const listener = (event: Event) => {
    if (event instanceof CustomEvent && typeof event.detail === "string") handler(event.detail);
  };
  window.addEventListener(SERVICE_ENQUIRY_EVENT, listener);
  return () => window.removeEventListener(SERVICE_ENQUIRY_EVENT, listener);
}

/** The opening line of a request about `service`, from a template holding `{service}`. */
export function enquiryMessage(template: string, service: string): string {
  return template.replace("{service}", service);
}
