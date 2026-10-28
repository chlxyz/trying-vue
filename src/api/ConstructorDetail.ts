import axios from "axios";

export type Constructor = {
    name: string;
    power_unit_supplier: string;
    points: number;
    wins: number;
    world_championships: number;
}

const Constructor = async (constructor_name: string) => {
    try {
        const response = await axios.get("/api/constructor-detail", {
            params: {
                constructor_name: constructor_name
            }
        });

        const data: Constructor[] = response.data;
        return data;
    } catch (error) {
        console.error("Error fetching driver detail:", error);
        throw error;
    }
}

export default Constructor;
