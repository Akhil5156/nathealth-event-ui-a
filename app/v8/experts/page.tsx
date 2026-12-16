import { redirect } from "next/navigation";

// The experts page became /v8/speakers.
export default function Page() {
  redirect("/v8/speakers");
}
