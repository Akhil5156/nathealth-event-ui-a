import { redirect } from "next/navigation";

// The experts page became /v7/speakers.
export default function Page() {
  redirect("/v7/speakers");
}
