"use client";
import { createContext, useContext } from "react";

const SetupContext = createContext();

export function SetupProvider({ children, setup }) {
    return (
        <SetupContext.Provider value={{ setup }}>
            {children}
        </SetupContext.Provider>
    );
}

export const useSetup = () => useContext(SetupContext);
