export interface CustomerData {
    id: number,
    name: string;
    email: string;
    address: {
        city: string;
        state: string;
        pincode: string;
    }
    status: string;
}

export interface formInputFields {
    name: string,
    email: string,
    status: string
}

export interface addressInputFields {
    city: string,
    state: string,
    pincode: string
}