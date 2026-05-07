import { Address } from "./address";
import { ShippingMethod } from "./shippingMethods";

export interface TestData {
  labels: Record<string, string>;
  categories: Record<string, string>;
  shipping: {
    default: string;
    methods: ShippingMethod[];
    address: Address;
  };
}