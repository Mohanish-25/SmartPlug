import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { FIREBASE_DB } from "../../firebaseConfig";

export interface DeviceMetadata {
    appliance?: string;
    deviceName?: string;
    location?: string;
    deviceCode?: string;
    // add any additional static fields here
}

export const useUserData = (userId: string, deviceId: string) => {
    const [metadata, setMetadata] = useState<DeviceMetadata | null>(null);

    useEffect(() => {
        if (!userId || !deviceId) return;

        const deviceDocRef = doc(FIREBASE_DB, "users", userId, "devices", deviceId);
        
        // Use onSnapshot for real-time updates from Firestore
        const unsubscribe = onSnapshot(deviceDocRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.data();
                setMetadata(data.metadata || null);
            } else {
                setMetadata(null);
            }
        }, (error) => {
            console.error("Error listening to device metadata:", error);
        });

        return () => {
            unsubscribe();
        };
    }, [userId, deviceId]);

    return metadata;
};