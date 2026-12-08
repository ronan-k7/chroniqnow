import AuthorProfilePage, { authorProfileMetadata } from "@/components/AuthorProfilePage";

export const dynamic = "force-static";
export const metadata = authorProfileMetadata("chroniq-now-desk");

export default function AuthorPage() {
  return <AuthorProfilePage slug="chroniq-now-desk" />;
}
