import Link from "next/link";
import { Nunito, Caveat } from "next/font/google";
import { HandHeart, Heart, Tag, CircleUserRound, MessagesSquare, ArrowRight, ArrowUpRight } from "lucide-react";

const nunito = Nunito({ subsets: ["latin"], weight: ["500", "700", "800"] });
const caveat = Caveat({ subsets: ["latin"], weight: ["700"] });

const posts = [
  { category: "Health", image: "/images/news-1.jpg", comments: "03", href: "/news/health" },
  { category: "Education", image: "/images/news-2.jpg", comments: "08", href: "/news/education", color: true },
  { category: "Food", image: "/images/news-3.jpg", comments: "13", href: "/news/food" },
];

const title = "IT Service Case Studies Accelerate Business Fly Success Tech";

export default function LatestNews() {
  return (
    <section className={`${nunito.className} relative overflow-hidden bg-white px-5 pb-12 pt-20 text-[#122f2a]`}>
      {/* cream background ends partway down the cards */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[570px] bg-[#faf8f2]" />
      <Heart
        aria-hidden="true"
        strokeWidth={1.2}
        className="absolute left-[3%] top-28 hidden h-40 w-40 -rotate-12 text-[#ffd873] xl:block"
      />

      <div className="relative mx-auto max-w-[1140px]">
        <div className="mb-12 text-center">
          <p className={`${caveat.className} flex items-center justify-center gap-3 text-[22px] text-[#00715d]`}>
            <HandHeart size={22} />
            Start Donating Poor People
          </p>
          <h2 className="mt-2 text-[34px] font-extrabold leading-[1.2] md:text-[48px]">
            Our Latest <span className="text-[#ffc107]">News</span> &amp; Articles
            <br />
            You Like
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.category} className="rounded-[20px] bg-white p-[18px] pb-12 shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
              <div className="relative h-[246px] overflow-hidden rounded-[12px]">
                <img
                  src={post.image}
                  alt={`${post.category} story`}
                  className={`h-full w-full object-cover transition duration-500 hover:scale-105 ${post.color ? "" : "grayscale"}`}
                />
                <span className="absolute left-2.5 top-2.5 flex h-9 items-center gap-2 rounded-full bg-[#122f2a] px-5 text-[13px] font-bold text-white">
                  <Tag size={13} fill="currentColor" />
                  {post.category}
                </span>
              </div>

              <div className="px-[10px] pt-8">
                <div className="flex gap-4 text-[13px] font-medium text-[#66736f]">
                  <span className="flex items-center gap-1.5">
                    <CircleUserRound size={14} className="text-[#ffc107]" />
                    Robert Fox
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessagesSquare size={15} className="text-[#ffc107]" />
                    Comments ({post.comments})
                  </span>
                </div>

                <h3 className="mt-3 text-[18px] font-extrabold leading-[27px]">
                  <Link href={post.href} className="hover:text-[#00715d]">{title}</Link>
                </h3>

                <Link href={post.href} className="mt-7 inline-flex items-center gap-2 text-[14px] font-extrabold hover:text-[#00715d]">
                  <span className="underline underline-offset-4">Read More</span>
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#00715d] text-white">
                    <ArrowRight size={12} strokeWidth={3} />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/news" className="inline-flex h-[52px] items-center gap-2 rounded-full bg-[#ffc107] px-11 text-[14px] font-extrabold transition hover:bg-[#e5ac00]">
            View All
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}