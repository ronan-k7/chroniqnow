import RetiredAuthorPage, { retiredAuthorMetadata } from "@/components/RetiredAuthorPage";

export const dynamic = "force-static";
export const metadata = retiredAuthorMetadata;

export default function AuthorPage() {
  return <RetiredAuthorPage />;
}
