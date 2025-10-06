import { useState, useEffect, useRef } from "react";

export const useSolarSystem =(planet)=>{
    const [isPlaying, setIsPlaying]=useState(true);
    const [speed, setSpeed]=useState(1);
    const [selecteedPlanet ,setSelectedPlanet]=useState(null);
    const [rotation, setRotation]=useState(0);
    const animationRef=useRef(null);
    const togglePlay =()=> setIsPlaying(!isPlaying);

    const reset =()=> setRotation(0);
    const changeSpeed =(newSpeed)=> setSpeed(parseFloat(newSpeed));
    

    return{
        isPlaying,
        speed,
        selecteedPlanet,
        rotation,
        animationRef,
        setRotation,
        setSelectedPlanet,
        togglePlay,
        reset,
        changeSpeed

    };
};