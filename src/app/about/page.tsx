import Header from "@/componenets/Header";
import Footer from "@/componenets/Footer";
import Link from "next/link";
import PageTitle from "@/componenets/PageTitle";

const highlights = [
  {
    title: "Freshness First",
    text: "We carefully source vegetables, spices, and pantry staples to bring authentic flavor and quality to every kitchen.",
  },
  {
    title: "Authentic Products",
    text: "From everyday essentials to specialty ingredients, every item is chosen to match the tastes and traditions of Indian cooking.",
  },
  {
    title: "Customer-Centered",
    text: "We believe great service means honest products, friendly support, and a better shopping experience for every family.",
  },
];

export default function AboutPage() {
  return (
    <>
    <PageTitle title="About Us" />
      <main className="bg-[#f8f5f1] text-[#1d2b24]">
        <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#cb5439]">
                About Us
              </p>
              <h1 className="text-4xl font-bold leading-tight text-[#174d3a] md:text-5xl">
                Bringing authentic Indian groceries to your home.
              </h1>
              <p className="mt-6 text-lg leading-8 text-[#4a4d52]">
                Shresta Indian Grocery was created to make Indian cooking easier,
                fresher, and more joyful. We bring together trusted ingredients,
                premium produce, and everyday essentials so families can enjoy the
                true taste of India from home.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/"
                  className="rounded-full bg-[#20533B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#173d2f]"
                >
                  Shop Now
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-[#20533B] px-6 py-3 text-sm font-semibold text-[#20533B] transition hover:bg-[#e9f2ec]"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] bg-gradient-to-br from-[#20533B] via-[#2b6b4f] to-[#9ac7a4] p-8 text-white shadow-xl">
              <div className="rounded-[22px] border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.18em] text-[#dfeee7]">
                  Our Promise
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xl">✔</span>
                    <p>Fresh vegetables and quality ingredients selected with care.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xl">✔</span>
                    <p>Authentic spices and pantry products for real Indian flavors.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xl">✔</span>
                    <p>Honest service, local support, and a warm community feel.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-4 pb-16 md:pb-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#cb5439]">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#174d3a] md:text-4xl">
              Quality you can trust, taste you can feel.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#e9ddd3] bg-white p-7 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#fceae4] text-xl text-[#cb5439]">
                  ✦
                </div>
                <h3 className="mb-3 text-2xl font-bold text-[#174d3a]">{item.title}</h3>
                <p className="text-base leading-7 text-[#4f565d]">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#e9f2ec] px-5 py-16">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#cb5439]">
                Our Story
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#174d3a] md:text-4xl">
                Rooted in tradition, built for everyday life.
              </h2>
            </div>

            <div className="space-y-5 text-lg leading-8 text-[#3d4349]">
              <p>
                We started with a simple idea: families deserve easy access to the
                ingredients that make Indian meals special. Whether it is fresh
                greens, aromatic spices, or pantry essentials, we want every product
                to feel honest, reliable, and full of flavor.
              </p>
              <p>
                Today, Shresta Indian Grocery continues to serve customers who value
                quality, authenticity, and convenience. Our mission is to bring the
                richness of Indian food culture to your table in a way that feels
                welcoming and dependable.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-16 text-center">
          <h2 className="text-3xl font-bold text-[#174d3a] md:text-4xl">
            Explore our collection and bring home your favorites.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#4c535c]">
            From everyday staples to rich culinary essentials, we help you create
            meals that are fresh, flavorful, and full of tradition.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full bg-[#cb5439] px-7 py-3 text-base font-semibold text-white transition hover:bg-[#b74a33]"
          >
            Browse Products
          </Link>
        </section>
      </main>
    </>
  );
}