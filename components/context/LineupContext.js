"use client";
import { createContext, useContext } from "react";

const LineupContext = createContext();

export function LineupProvider({ children, lineup }) {
    return (
        <LineupContext.Provider value={{ lineup }}>
            {children}
        </LineupContext.Provider>
    );
}

export const useLineup = () => useContext(LineupContext);
