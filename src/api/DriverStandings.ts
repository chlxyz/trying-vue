import axios from "axios";

export type Driver = {
    full_name: string;
    driver_number: number;
    position: number;
    points: number;
    wins: number;
    driver_code: string;
    team_name: string;
}

const DriverStandings = async (search: string) => {
    try {
        const response = await axios.get("/api/drivers", {
            params: {
                search: search
            }
        });

        const data: Driver[] = response.data;
        return data;
    } catch (error) {
        console.error("Error fetching constructor standings:", error);
        throw error;
    }
}

export default DriverStandings;
