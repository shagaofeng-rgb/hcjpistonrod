import News, { generateMetadata as newsMetadata } from "../news-results/view";

export const revalidate = 3600;
export function generateMetadata() {
  return newsMetadata({ searchParams: Promise.resolve({}) });
}

export default function Index() {
  return News({ searchParams: Promise.resolve({}) });
}
