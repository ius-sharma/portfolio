import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getServiceData, serviceData } from "@/lib/content/services";

export function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceData(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceData(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <SiteNav />
      <main className="sub container">
        <header className="sub__head">
          <Link className="back-link" href="/#services">Back to services</Link>
          <p className="sub__meta">AI automation service</p>
          <h1>{service.title}</h1>
          <p className="lead">{service.subtitle}</p>
          <div className="actions">
            <a className="btn" href="/contact?subject=Free%20Demo%20Request">Book a free demo</a>
            <a className="btn btn--line" href="/contact?subject=Service%20Discussion">Discuss this service</a>
          </div>
        </header>

        <div className="rows">
          <section className="row">
            <h2>What it does</h2>
            <div className="row__body"><p>{service.description}</p></div>
          </section>
          <section className="row">
            <h2>What you get out of it</h2>
            <div className="row__body">
              <ul className="bullets">{service.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
          <section className="row">
            <h2>What I can build</h2>
            <div className="row__body">
              <ul className="bullets">{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </section>
          <section className="row">
            <h2>How I work</h2>
            <div className="row__body">
              <ol className="steps">{service.process.map((item) => <li key={item}>{item}</li>)}</ol>
            </div>
          </section>
          <section className="row">
            <h2>Best for</h2>
            <div className="row__body"><p>Small businesses, service providers, coaching institutes, shops, and creators who want to automate recurring customer or content workflows.</p></div>
          </section>
          <section className="row">
            <h2>Want to automate this workflow?</h2>
            <div className="row__body">
              <p>I can create a free mini-demo tailored to your business workflow within 24 hours.</p>
              <div className="actions"><a className="btn" href="/contact?subject=Free%20Demo%20Request">Get a free demo</a></div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
