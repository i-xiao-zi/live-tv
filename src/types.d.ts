
export interface Response<T = any> {
    code: number;
    data: T;
    message: string;
}

export interface Channel {
    id?: number;
    logo?: string;
    name?: string;
    stream?: string;
    time?: string;
    live?: string;
}

export interface Program {
    id: number;
    logo: string;
    name: string;
    stream: string;
    time: string;
    live: string;
}