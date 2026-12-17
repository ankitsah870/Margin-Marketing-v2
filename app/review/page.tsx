import { permanentRedirect } from "next/navigation";

export default function ReviewRedirectPage() {
  permanentRedirect("/pricing");
}
