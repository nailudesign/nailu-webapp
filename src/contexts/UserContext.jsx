import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    // Mock user state
    const [userType, setUserType] = useState('free'); // 'free' or 'premium'
    const [generationsUsed, setGenerationsUsed] = useState(0);
    const [points, setPoints] = useState(0);
    const [myGallery, setMyGallery] = useState([]);
    
    // Limits
    const MAX_FREE_GENERATIONS = 5;

    // Load from local storage (optional, but good for persistence across reloads in mock)
    useEffect(() => {
        const storedContext = localStorage.getItem('nailu_user_context');
        if (storedContext) {
            const data = JSON.parse(storedContext);
            setUserType(data.userType || 'free');
            setGenerationsUsed(data.generationsUsed || 0);
            setPoints(data.points || 0);
            setMyGallery(data.myGallery || []);
        }
    }, []);

    // Save to local storage whenever state changes
    useEffect(() => {
        const data = { userType, generationsUsed, points, myGallery };
        localStorage.setItem('nailu_user_context', JSON.stringify(data));
    }, [userType, generationsUsed, points, myGallery]);

    const upgradeToPremium = () => {
        setUserType('premium');
    };

    const useGeneration = () => {
        if (userType === 'free' && generationsUsed >= MAX_FREE_GENERATIONS) {
            return false;
        }
        setGenerationsUsed(prev => prev + 1);
        return true;
    };

    const addPoints = (amount) => {
        setPoints(prev => prev + amount);
    };
    
    const spendPoints = (amount) => {
        if (points >= amount) {
            setPoints(prev => prev - amount);
            return true;
        }
        return false;
    };

    const saveToGallery = (imageObj) => {
         // imageObj can have { id, imageBase64, recipe, prompt, timestamp, tags }
         setMyGallery(prev => [imageObj, ...prev]);
    };

    const removeFromGallery = (id) => {
        setMyGallery(prev => prev.filter(item => item.id !== id));
    };

    return (
        <UserContext.Provider value={{
            userType,
            generationsUsed,
            points,
            myGallery,
            MAX_FREE_GENERATIONS,
            upgradeToPremium,
            useGeneration,
            addPoints,
            spendPoints,
            saveToGallery,
            removeFromGallery
        }}>
            {children}
        </UserContext.Provider>
    );
};
