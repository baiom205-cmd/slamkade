import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-black uppercase tracking-wide text-white md:text-4xl">
          Categorie
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Sei sezioni distinte. Dalla purezza arcade alla totale assenza di morale. Scegli il
          terreno di gioco.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <CategoryCard key={cat.slug} category={cat} />
        ))}
      </div>
    </div>
  );
}
