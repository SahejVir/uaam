import { getApiDocs } from "@/lib/swagger";
import ReactSwagger from "@/components/swagger";

export default async function ApiDocsPage() {
  const spec = getApiDocs();

  return (
    <section className="container mx-auto px-4 py-6">
      <ReactSwagger spec={spec} />
    </section>
  );
}