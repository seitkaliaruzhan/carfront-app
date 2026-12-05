export type CarResponse = {
  id: number;
  brand: string;
  model: string;
  color: string;
  registration_number: string;
  year: number;
  price: string | number;
  owner: {
    id: number;
    first_name: string;
    last_name: string;
  } | null;
};

export type Car = {
  brand: string;
  model: string;
  color: string;
  registration_number: string;
  year: number;
  price: number;
};
export type CarEntry = {
  car: Car;
  id: number;
}