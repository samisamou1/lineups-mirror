import React from 'react';
import { FaMap, FaWpforms } from "react-icons/fa";
import { FaPerson } from "react-icons/fa6";

const components = {
    FaMap,FaPerson,FaWpforms
};

const Icon = ({ type, size, className, action }) => {
    const SpecificIcon = components[type];
    return <SpecificIcon size={size} className={className} onClick={action} />;
}

export default Icon