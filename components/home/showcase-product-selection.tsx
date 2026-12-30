import { dataProduct } from "@/config/db";
import Card from "../card";
import Container from "../layout/container";
import { Button } from "../ui/button";

export default function ShowcaseProductSelection() {
  return (
    <Container className="flex-col gap-8 bg-blue-50">
      <div className="flex items-end justify-between">
        <h2 className="text-3xl font-semibold leading-9 text-slate-900">
          Instrumen Analitikal Berpresisi <br />
          Tinggi untuk{" "}
          <span className="bg-linear-to-r from-blue-400 to-slate-900 bg-clip-text text-transparent">
            Laboratorium Anda
          </span>
        </h2>
        <Button className="h-12 rounded bg-red-600 text-white hover:bg-red-700">
          Jelajahi Seluruh Produk
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {dataProduct.map(({ id, ...product }) => (
          <Card key={id} {...product} />
        ))}
      </div>
    </Container>
  );
}
