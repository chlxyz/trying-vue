import axios from "axios";

export type Constructor = {
    position: number;
    team_name: string;
    points: number;
    wins: number;
    power_unit_supplier: string;
}

const ConstructorStandings = async (search: string) => {
    try {
        const response = await axios.get("/api/constructors", {
            params: {
                search: search
            }
        });

        const data: Constructor[] = response.data;
        return data;
    } catch (error) {
        console.error("Error fetching constructor standings:", error);
        throw error;
    }
}

export default ConstructorStandings;
