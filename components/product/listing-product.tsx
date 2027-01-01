import { dataProduct } from "@/config/db";
import Card from "../card";

export default function ListingProduct() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-5">
      {dataProduct.map(({ id, ...product }) => (
        <Card key={id} {...product} />
      ))}
    </div>
  );
}
