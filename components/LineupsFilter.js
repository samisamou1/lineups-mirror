import React from 'react';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import Button from "@/components/ui/Button";

const LineupsFilter = ({ sides, selectedSide, onSideChange,
                           abilities, selectedAbility, onAbilityChange,
                           sites, selectedSite, onSiteChange,
                           onReset,
                           ALL,  }) => {
    return (
        <div className="flex flex-wrap justify-center gap-6">
            {/* Filtre Côté */}
            <div className="flex flex-col">
                <label htmlFor="filter-side" className="text-sm font-medium mb-1">Côté</label>
                <Select
                    id="filter-side"
                    value={selectedSide}
                    onValueChange={onSideChange}
                >
                    <SelectTrigger className="w-32">
                        <SelectValue placeholder="Tout" />
                    </SelectTrigger>
                    <SelectContent>
                        {sides.map((side) => (
                            <SelectItem key={side} value={side}>
                                {side === ALL
                                    ? ALL
                                    : side.charAt(0).toUpperCase() + side.slice(1)}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Filtre Ability */}
            <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Abilité</label>
                <Select
                    value={selectedAbility}
                    onValueChange={onAbilityChange}
                >
                    <SelectTrigger className="w-32">
                        <SelectValue placeholder="Tout" />
                    </SelectTrigger>
                    <SelectContent>
                        {abilities.map((ab) => (
                            <SelectItem key={ab} value={ab}>
                                {ab === ALL ? ALL : ab}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Filtre Side */}
            <div className="flex flex-col">
                <label className="text-sm font-medium mb-1">Site</label>
                <Select
                    value={selectedSite}
                    onValueChange={onSiteChange}
                >
                    <SelectTrigger className="w-32">
                        <SelectValue placeholder="Tout" />
                    </SelectTrigger>
                    <SelectContent>
                        {sites.map((ab) => (
                            <SelectItem key={ab} value={ab}>
                                {ab === ALL ? ALL : ab}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Bouton Réinitialiser */}
            <div className="flex flex-col justify-end">
                <Button onClick={onReset} className="ml-auto">
                    Réinitialiser
                </Button>
            </div>
        </div>
    );
};

export default LineupsFilter;