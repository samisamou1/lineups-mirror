"use server";

import {getCompetitiveMaps} from "@/lib/api/valorant";
import Home from "@/components/Home";

export default async function Page() {
    const maps = await getCompetitiveMaps();

    return <Home maps={maps} />;

}
