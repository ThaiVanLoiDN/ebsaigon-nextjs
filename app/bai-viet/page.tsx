import type { Metadata } from "next";
import { BlogListing, blogMetadata } from "./listing";

export const metadata: Metadata = blogMetadata(1);

export default function BlogPage() {
  return <BlogListing page={1} />;
}
