"use client";

import React, { Fragment, useMemo, useState, useEffect } from "react";
import AgentFilter from "./AgentFilter";
import { useMap } from "@/components/context/MapContext";
import AgentList from "@/components/list/AgentList";
import slugify from "slugify";
import Button from "@/components/ui/Button";

export default function AgentPicker({ type }) {
  const { map, agents, selectedAgent, setSelectedAgent, mapLineups } = useMap();

  const [selectedRole, setSelectedRole] = useState("All");
  const [showAvailableAgents, setShowAvailableAgents] = useState(false);

  // À chaque changement d’agent sélectionné, on recache la liste (optionnel, mais pratique)
  useEffect(() => {
    setShowAvailableAgents(false);
  }, [selectedAgent?.uuid]);

  const filtered = useMemo(() => {
    const subset =
      selectedRole === "All" ? [...agents] : agents.filter((a) => a.role?.displayName === selectedRole);

    const sorted = subset.sort((a, b) =>
      a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
    );

    if (type === "lineups") {
      return sorted.filter((agent) => {
        const key = slugify(agent.displayName, { lower: true, strict: true });
        const list = mapLineups?.[key];
        return Array.isArray(list) && list.length > 0;
      });
    }

  

    return sorted;
  }, [agents, mapLineups, selectedRole, type]);

  const availableAgents = useMemo(() => {
    const subset =
      selectedRole === "All" ? [...agents] : agents.filter((a) => a.role?.displayName === selectedRole);

    const sorted = subset.sort((a, b) =>
      a.displayName.localeCompare(b.displayName, "en", { sensitivity: "base" })
    );

    const selectedUuid = selectedAgent?.uuid;

    const hasContent = (agent) => {
      const key = slugify(agent.displayName, { lower: true, strict: true });

      if (type === "lineups") {
        const list = mapLineups?.[key];
        return Array.isArray(list) && list.length > 0;
      }
    
      return true;
    };

    return sorted
      .filter((a) => a.uuid !== selectedUuid) // exclut l’agent courant
      .filter(hasContent); // seulement ceux dispo pour cette map + type
  }, [agents, mapLineups, selectedRole, type, selectedAgent]);

  return (
    <Fragment>
      {selectedAgent ? (
        <div>
          <div className="flex items-center justify-center gap-3 mb-6">
            <Button
              onClick={() => setShowAvailableAgents((v) => !v)}
              className="inline-flex"
            >
              {showAvailableAgents ? "Masquer les agents" : "Afficher les agents disponibles"}
            </Button>

            {/* Optionnel : garder un reset complet si tu veux */}
            <Button
              onClick={() => setSelectedAgent(null)}
              className="inline-flex"
            >
              Retour liste complète
            </Button>
          </div>

          {showAvailableAgents && (
            <div>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-600">
                  Tous les agents disponibles pour cette map
                </p>
              </div>

              <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-4">
                {availableAgents.length === 0 ? (
                  <div className="col-span-full text-center">
                    <p className="text-sm text-gray-600">
                      Aucun autre agent avec des lineups
                    </p>
                  </div>
                ) : (
                  availableAgents.map((agent) => (
                    <AgentList key={agent.uuid} agent={agent} onSelect={setSelectedAgent} />
                  ))
                )}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div>
          <AgentFilter
            key={map.displayName}
            selectedRole={selectedRole}
            onSelectedRole={setSelectedRole}
          />

          <ul className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-4">
            {filtered && filtered.length === 0 && (
              <div className="col-span-full text-center">
                <p className="text-lg font-semibold text-gray-700">
                  Aucun lineup trouvé
                </p>
              </div>
            )}

            {filtered && filtered.length !== 0 && filtered.map((agent) => (
              <AgentList key={agent.uuid} agent={agent} onSelect={setSelectedAgent} />
            ))}
          </ul>
        </div>
      )}
    </Fragment>
  );
}
