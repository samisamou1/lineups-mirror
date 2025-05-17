import slugify from "slugify";
import lineups from "@/data/lineups.json";
import setups from "@/data/setups.json";
import {forEach} from "lodash";

export async function getLineups() {
    return lineups;
}

export async function getSetups() {
    return setups;
}

export async function getLineupsByMap(mapName) {
    const slug = slugify(mapName, {lower: true});
    return (lineups[slug] || []);
}

export async function getSetupsByMap(mapName) {
    const slug = slugify(mapName, {lower: true});
    return (setups[slug] || []);
}

export async function getLineupsByAgents(agentName) {
    const slug = slugify(agentName, {lower: true});
    let agentsList = []

    Object.entries(lineups).map(
        ([map, lineupsPerAgent]) => {
            if (lineupsPerAgent) {
                forEach(lineupsPerAgent, function (lineupsList, name) {

                    if (lineupsList.length === 0) {
                        return
                    }

                    if (name !== slug) {
                        return
                    }

                    agentsList.push({
                        map: map,
                        agentName: name,
                        lineups: lineupsList,
                    });
                })
            }
        }
    )

    if (agentsList.length > 0) {
        return agentsList
    }

    return []
}

export async function getSetupsByAgents(agentName) {
    const slug = slugify(agentName, {lower: true});
    let agentsList = []

    Object.entries(setups).map(
        ([map, setupsPerAgent]) => {
            if (setupsPerAgent) {
                forEach(setupsPerAgent, function (setupsList, name) {

                    if (setupsList.length === 0) {
                        return
                    }

                    if (name !== slug) {
                        return
                    }

                    agentsList.push({
                        map: map,
                        agentName: name,
                        setups: setupsList,
                    });
                })
            }
        }
    )

    if (agentsList.length > 0) {
        return agentsList
    }

    return []
}