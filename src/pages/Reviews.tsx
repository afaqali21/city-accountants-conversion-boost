import { Star } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { ContactQuickBlock } from "@/components/ContactQuickBlock";
import { reviews } from "@/lib/content";
import reviewsImg from "@/assets/reviews-meeting.jpg";

const Reviews = () => {
  return (
    <>
      <PageMeta
        title="Reviews | City Accountants — Birmingham"
        description="Read genuine client reviews of City Accountants — prompt communication, HMRC support, payroll help and friendly professional service."
      />

      <section className="bg-gradient-hero text-primary-foreground py-16 sm:py-20">
        <div className="container">
          <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">Reviews</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-balance max-w-3xl">
            What our clients say about us
          </h1>
          <p className="mt-5 text-primary-foreground/80 text-lg max-w-2xl">
            Client feedback highlights prompt communication, HMRC support, payroll help, and friendly professional service.
          </p>
        </div>
      </section>

      <section className="container py-16">
        <img
          src={reviewsImg}
          alt="Accountant meeting with a satisfied client to review accounts."
          width={1280}
          height={896}
          loading="lazy"
          className="w-full h-auto max-h-[420px] object-cover rounded-2xl shadow-elevated mb-12"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <article key={r.name} className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-card flex flex-col">
              <div className="flex items-center gap-1 mb-3">
                {[0,1,2,3,4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed whitespace-pre-line flex-1">{r.text}</p>
              <div className="mt-5 flex items-center gap-3 pt-5 border-t border-border">
                <img
                  src={r.photo}
                  alt={`${r.name} profile`}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="font-semibold text-primary">{r.name}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactQuickBlock />
    </>
  );
};

export default Reviews;
