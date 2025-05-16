import React from 'react';
import Link from "next/link";
import Icon from './Icon';

const Tile = ({ name, description, icon, bgColor, action }) => {
    return (
        <Link
            href={`/${action}`}
            className={`block p-6 rounded-2xl shadow-md transition-transform transform hover:scale-105`}
            style={{ backgroundColor: bgColor }}
        >
            <div className="flex flex-col items-center justify-center gap-4">
                <div className="text-white">
                    <Icon type={icon} size="7rem" />
                </div>
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-white">{name}</h2>
                    <p className="text-sm text-white/80 mt-1">{description}</p>
                </div>
            </div>
        </Link>
    );
}

export default Tile;
