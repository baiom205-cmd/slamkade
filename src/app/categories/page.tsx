import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/categories";

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <div className="neon-panel mb-8 rounded-2xl p-6 sm:p-8">
        <p className="text-[10px] font-black uppercase tracking-[.25em] text-pink-200">Trova la tua partita</p>
        <h1 className="neon-title mt-2 text-3xl font-black uppercase sm:text-4xl">Categorie arcade</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">Dai classici arcade alle esperienze più fuori dagli schemi. Scegli una categoria e scopri cosa giocare.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {categories.map((cat) => <CategoryCard key={cat.slug} category={cat} />)}
      </div>
    </main>
  );
}
