import Contact, { metadata } from "../contact-results/view";

export { metadata };
// Use the same refresh window as the published product options.
// Requests with a selected product still use the live form.
export const revalidate = 300;

export default function BlankForm() {
  return Contact({ searchParams: Promise.resolve({}) });
}
