export type Brand = {
    id: number;
    name: string | null;
    decription: string | null; 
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
};

export type Article = {
    id: number;
    article_type: string;
    created_at: string;
    updated_at: string;
    stock: number;
    price: number | null;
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
    state: string | null;
    doors_amount: number | null;
    places_amount: number | null;
    id_model: number | null;
    engine: number | null;
};

export type CarsResponse = {
    data: Car[];
};

export type ArticlesResponse = {
    data: Article[];
};