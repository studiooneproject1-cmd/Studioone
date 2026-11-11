import React from "react";
import CreateNewClient from "@/components/clients/createNewClient";
import { addClient } from "@/app/models/db/lib/actions/clients";

export default function Page() {
  return <CreateNewClient action={addClient} />;
}
