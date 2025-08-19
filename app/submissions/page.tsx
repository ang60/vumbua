import { SubmissionsClient } from "@/components/submissions-client"
import { submissionsPageSEO } from "@/components/seo-metadata"

export const metadata = submissionsPageSEO

export default function SubmissionsPage() {
  return <SubmissionsClient />
}
