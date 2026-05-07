import { Product } from "./product";

export interface ConfigType {
  baseURL: string;
  home: string;
  currency: string;
  timeoutMs: number;
  products: Product[];
}