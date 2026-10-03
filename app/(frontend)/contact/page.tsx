import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";

export const metadata = { title: "Contact — LoxaMail" };

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[#f7f9fc]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Contact"
              title="Talk to an Expert."
              lead="Tell us what you use today and where you want to go. We'll help you plan the next step."
            />

            <form className="mt-12 max-w-xl space-y-5 rounded-3xl border border-slate-200 bg-white p-8">
              <div>
                <label className="text-sm font-medium text-slate-700">Name</label>
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" type="text" name="name" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Work email</label>
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" type="email" name="email" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Message</label>
                <textarea className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" rows={5} name="message" />
              </div>
              <button type="submit" className="rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white hover:bg-blue-600">
                Send message →
              </button>
              <p className="text-xs text-slate-400">
                Form delivery is not wired yet — email hello@loxamail.com directly.
              </p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
