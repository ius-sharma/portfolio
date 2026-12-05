import type { Metadata } from "next";
import HomeContactForm from "@/components/home-contact-form";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Ayush Sharma about your shop or business: websites, AI chatbots and automation, built start to finish.",
  alternates: {
    canonical: "/contact",
  },
};

type ContactPageProps = {
  searchParams: Promise<{ subject?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialSubject = params.subject || "Website project";

  return (
    <>
      <SiteNav />
      <main className="contact contact--page container">
        <div className="contact__info">
          <h1>Tell me about your shop</h1>
          <p className="lead">Send a few lines. I reply within a day or two with a plan and a price.</p>
          <ul className="reach">
            <li><span>Email</span><a className="text-link" href={`mailto:${profile.email}?subject=Website%20project`}>{profile.email}</a></li>
            <li><span>WhatsApp</span><a className="text-link" href="https://wa.me/916205882057" target="_blank" rel="noreferrer">{profile.phone}</a></li>
            <li><span>Call</span><a className="text-link" href={profile.phoneHref}>{profile.phone}</a></li>
            <li><span>LinkedIn</span><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Ayush Sharma</a></li>
            <li><span>Based in</span><span className="reach__v">{profile.location}</span></li>
          </ul>
        </div>
        <div className="contact__form ticks">
          <HomeContactForm initialSubject={initialSubject} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
