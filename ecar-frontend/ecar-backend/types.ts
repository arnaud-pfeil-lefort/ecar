export type Brand = {
    id: number;
    name: string | null;
    description: string | null; 
    logo: string | null;
};

export type Engine = {
    id: number;
    capacity: number;
    power: number;
    torque: number;
    energy: string;
};

export type Model = {
    id: number;
    name: string;
    phase: number;
    id_brand: number;
    available_colors: Record<string, string> | null;
    images: string[] | null;
};

export type Article = {
    id: number;
    article_type: string;
    created_at: string;
    updated_at: string;
    stock: number;
    ht_price: number | null;
    ttc_price: number | null;
    tva: number | null;
};

export type Car = {
    id: number;
    creation_year: string | null;
    phase: string | null;
    color: string | null;
    type: string | null;
    gearbox: string | null;
    kilometers: number | null;
    critair: number | null;
    weight: number | null;
    state: string | null;
    doors_amount: number | null;
    places_amount: number | null;
    id_model: number | null;
    id_engine: number | null;
};

export type CarsResponse = {
    data: Car[];
};

export type ArticlesResponse = {
    data: Article[];
};