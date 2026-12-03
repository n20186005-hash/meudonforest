import { nearbyPlaceName } from '@/data/nearby/place-names';
import { regionalVisit } from '@/data/nearby/regional-visits';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { nearbyHref, nearbyPlaces, nearbyLabels, categories, mapQuery } from '@/data/nearby';
import { forestFaq, guideLabels, hangarVisit, localSchedules, localStay, localVisits } from '@/data/nearby/visit-guide';
import { absoluteUrl, buildAlternates } from '@/lib/seo';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/site';
import { NearbyCards } from '@/components/NearbyPlaces';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';
import LanguageToggle from '@/components/LanguageToggle';

type Props = { params: Promise<{ locale: string; place: string }> };

function getPlace(locale: string, slug: string) {
  if (!hasLocale(routing.locales, locale)) notFound();
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return { place, locale: locale as Locale };
}

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ place: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, place: slug } = await params;
  const { place, locale: lang } = getPlace(locale, slug);
  const labels = nearbyLabels[lang];
  const name = nearbyPlaceName(place, lang);
  const title = `${name} | ${labels.home}`;
  const description = place.text[lang][1];
  const alternates = buildAlternates(nearbyHref(place), lang);
  return {
    title,
    description,
    alternates,
    openGraph: {
      title, description, url: alternates.canonical, type: 'article',
      images: place.image ? [{ url: place.image.url, alt: name }] : [],
    },
    twitter: { card: place.image ? 'summary_large_image' : 'summary', title, description, images: place.image ? [place.image.url] : [] },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, place: slug } = await params;
  const { place, locale: lang } = getPlace(locale, slug);
  setRequestLocale(lang);
  const labels = nearbyLabels[lang];
  const name = nearbyPlaceName(place, lang);
  const [history, landscape, access, visit, photo, question, answer] = place.text[lang];
  const visitor = place.visitor?.[lang];
  const guide = guideLabels[lang];
  const local = localVisits[slug];
  const hangar = ['hangar-y', 'bassin-de-chalais'].includes(slug) ? hangarVisit[lang] : undefined;
  const publicForest = Boolean(local && !hangar);
  const schedule = localSchedules[slug];
  const regional = regionalVisit(slug);
  const regionalText = regional?.text[lang];
  const itinerary = regionalText?.route ?? local?.route[lang];
  const route = itinerary ?? [visit, access, landscape, photo];
  const stay = regionalText?.stay ?? (local ? localStay[lang] : undefined);
  const practical = regionalText?.practical ?? hangar?.facilities ?? visitor?.practical;
  const address = regional?.address ?? local?.address ?? schedule?.address ?? place.visitor?.address;
  const visitorSource = regional?.source ?? schedule?.source ?? place.more ?? place.source;
  const hours = regionalText?.hours ?? hangar?.hours ?? schedule?.hours[lang] ?? (publicForest ? guide.day : undefined);
  const tickets = regionalText?.tickets ?? hangar?.tickets ?? schedule?.tickets?.[lang] ?? (publicForest ? guide.free : undefined);
  const supplementalAnswers = [access, hangar?.facilities ?? visitor?.practical ?? visit, landscape, photo, null];
  const questions = [
    [question, answer],
    ...(visitor?.faq ?? []),
    ...(regionalText?.faq ?? []),
    ...(hangar?.faq ?? []),
    ...(publicForest ? forestFaq[lang] : []),
    ...guide.faq.map((prompt, index) => [prompt, supplementalAnswers[index]]),
  ];
  const related = nearbyPlaces.filter((candidate) => candidate.slug !== slug);
  const suggestions = [
    ...related.filter((entry) => entry.town === place.town),
    ...related.filter((entry) => entry.town !== place.town && entry.category === place.category),
  ].slice(0, 3);
  const url = absoluteUrl(nearbyHref(place), lang);
  const query = mapQuery(place);
  const maps = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const facts = [[guide.type, categories[place.category][lang]], [guide.locality, place.town]];
  if (address) facts.push([guide.address, address]);
  if (place.manager) facts.push([labels.manager, place.manager]);
  const sections = [
    [guide.explore, visitor?.intro ?? landscape],
    [guide.tips, visit],
    ...(visitor ? [[labels.landscape, landscape]] : []),
    [guide.about, history],
  ];

  return (
    <>
      <StructuredData data={[
        buildWebPageSchema({ url, name, locale: lang }),
        buildBreadcrumbSchema([
          { name: labels.home, url: absoluteUrl('/', lang) },
          { name: labels.name, url: absoluteUrl('/a-proximite', lang) },
          { name, url },
        ]),
      ]} />
      <main className="max-w-5xl mx-auto px-5 py-6 sm:py-10">
        <nav aria-label={labels.name} className="mb-8 flex gap-3 flex-wrap items-center">
          <Link href="/" className="underline">{labels.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href="/a-proximite" className="underline">{labels.name}</Link>
          <div className="ml-auto"><LanguageToggle /></div>
        </nav>
        <header className="mb-8 rounded-2xl overflow-hidden border" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
          {place.image && (
            <figure>
              <img src={place.image.url} alt={name} className="w-full max-h-96 object-contain" style={{ background: 'var(--bg-tertiary)' }} />
              <figcaption className="px-5 pt-2 text-sm"><a className="underline" href={place.image.page}>{place.image.credit}</a></figcaption>
            </figure>
          )}
          <div className="p-5 sm:p-8">
            <p className="mb-2" style={{ color: 'var(--text-muted)' }}>{place.town} · {categories[place.category][lang]}</p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold">{name}</h1>
            {regionalText && <p className="mt-3 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>{regionalText.hours}</p>}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a className="font-semibold underline" href="#opening-hours">{guide.hours}</a>
              <a className="font-semibold underline" href={maps}>{guide.openMap}</a>
            </div>
          </div>
        </header>
        {place.manager && (
          <section className="rounded-xl border px-5 py-4 mb-8" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            <h2 className="font-semibold">{labels.manager}</h2>
            <a className="underline" href={place.source}>{place.manager}</a>
          </section>
        )}
        {sections.map(([heading, content]) => (
          <section key={heading} className="my-8 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold mb-2">{heading}</h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{content}</p>
          </section>
        ))}
        <section className="my-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{guide.basics}</h2>
          <dl className="grid sm:grid-cols-2 gap-3 rounded-xl border p-5" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd style={{ color: 'var(--text-secondary)' }}>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="my-8 grid sm:grid-cols-2 gap-5">
          <section id="opening-hours">
            <h2 className="font-display text-2xl font-semibold mb-2">{guide.hours}</h2>
            {hours && <p className="mb-2">{hours}</p>}
            <a href={visitorSource} className="underline">{guide.schedule}</a>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-2">{guide.tickets}</h2>
            {tickets && <p className="mb-2">{tickets}</p>}
            {!publicForest && (!schedule?.tickets || regional?.booking) && <a href={regional?.booking ?? visitorSource} className="underline">{guide.booking}</a>}
          </section>
        </div>
        <section className="my-8 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold mb-2">{labels.access}</h2>
          <p>{access}</p>
        </section>
        <section className="my-8 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold mb-2">{itinerary ? guide.route : guide.visitPlan}</h2>
          <ol className="list-decimal space-y-3 pl-6">
            {route.map((step, index) => (
              <li key={step}>
                {!itinerary && <strong className="block">{guide.visitSteps[index]}</strong>}
                {step}
              </li>
            ))}
          </ol>
        </section>
        {practical && (
          <section className="my-8 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold mb-2">{labels.visit}</h2>
            <p>{practical}</p>
          </section>
        )}
        <section className="my-8 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold mb-2">{labels.photo}</h2>
          <p>{photo}</p>
        </section>
        {stay && (
          <section className="my-8 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold mb-2">{guide.lodging}</h2>
            <p>{stay}</p>
          </section>
        )}
        <section className="my-8">
          <h2 className="font-display text-2xl font-semibold mb-2">{guide.reviews}</h2>
          <a className="underline" href={maps}>{guide.reviewLink}</a>
        </section>
        <section className="my-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{labels.faq}</h2>
          {questions.map(([prompt, response]) => (
            <details key={prompt} className="mb-2 rounded-xl border p-4" style={{ borderColor: 'var(--border-color)' }}>
              <summary className="cursor-pointer font-semibold">{prompt}</summary>
              {response
                ? <p className="mt-2 leading-relaxed">{response}</p>
                : <a className="mt-2 inline-block underline" href={visitorSource}>{guide.source}</a>}
            </details>
          ))}
        </section>
        <section className="my-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{labels.maps}</h2>
          <p className="mb-3">{address ?? place.town}</p>
          <iframe className="rounded-xl w-full h-72 border-0" loading="lazy" title={`${labels.maps} — ${name}`} src={`https://maps.google.com/maps?q=${query}&output=embed`} referrerPolicy="no-referrer-when-downgrade" />
          <a className="mt-3 inline-block underline" href={maps}>{guide.openMap}</a>
          <Link href="/carte-foret-meudon" className="block mt-2 underline">{labels.forestMap}</Link>
        </section>
        <section className="my-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{labels.sources}</h2>
          <ul className="list-disc ml-5 break-words">
            {[place.source, place.more].filter((source): source is string => Boolean(source)).map((source) => (
              <li key={source}><a href={source} className="underline">{new URL(source).hostname.replace(/^www\./, '')}</a></li>
            ))}
          </ul>
        </section>
        <section className="my-8">
          <h2 className="font-display text-2xl font-semibold mb-3">{labels.related}</h2>
          <NearbyCards places={suggestions} locale={lang} />
        </section>
      </main>
      <Footer />
    </>
  );
}
