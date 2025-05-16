"use client";

import {Fragment} from "react";
import AgentList2 from "@/components/list/AgentList2";
import PageHeader from "@/components/common/PageHeader";
import AgentList from "@/components/list/AgentList";


export default function Agents({agents}) {

    return (
        <Fragment>

            <PageHeader title="Choisissez un agent" />

            <main className="px-3 md:px-6 py-6 md:py-8 min-h-[calc(100vh-60px-56px-248px-32px)] sm:min-h-[calc(100vh-60px-144px-52px)] md:min-h-[calc(100vh-60px-248px-52px)]">
                <AgentGrid agents={agents} />
            </main>

        </Fragment>
    );
}

function AgentGrid({ agents }) {
    return (
        <ul className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-6">
            {agents.map((item) => (
                <AgentList agent={item} key={item.uuid}   />
            ))}

        </ul>
    );
}