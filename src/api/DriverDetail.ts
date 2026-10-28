import axios from "axios";

export type DriverDetail = {
    name: string;
    nationality: string;
    team_name: string;
    points: number;
    wins: number;
    world_championships: number;
}

const DriverDetail = async (driver_name: string) => {
    try {
        const response = await axios.get("/api/driver-detail", {
            params: {
                driver_name: driver_name
            }
        });

        const data: DriverDetail[] = response.data;
        return data;
    } catch (error) {
        console.error("Error fetching driver detail:", error);
        throw error;
    }
}

export default DriverDetail;
