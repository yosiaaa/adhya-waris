import { dataOptimized } from "@/config/db";
import Container from "../layout/container";
import CardArticleNews from "../card-article-news";
import ButtonCTA from "../button-cta";

export default function ArticleNews() {
  return (
    <Container className="flex-col gap-8 bg-blue-50">
      <div className="flex items-end justify-between">
        <h2 className="text-3xl font-semibold leading-9 text-slate-900">
          Wawasan Terkini Seputar <br />
          <span className="bg-linear-to-r from-blue-400 to-slate-900 bg-clip-text text-transparent">
            Industri & Laboratorium
          </span>
        </h2>
        <ButtonCTA title="Jelajahi Seluruh Produk" />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {dataOptimized.map(({ id, ...product }) => (
          <CardArticleNews key={id} {...product} />
        ))}
      </div>
    </Container>
  );
}
