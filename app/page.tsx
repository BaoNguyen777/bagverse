import { redirect } from "next/navigation";

// Home = the BAGVERSE collection slider (static page in /public).
export default function Home() {
  redirect("/bagverse.html");
}
