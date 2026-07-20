'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';

const leaders = [
  {
    name: 'Djibril TOBE',
    role: 'Managing Director',
    image: '/assets/images/leaders/Djibril Tobe.png',
    experience:
      'Djibril joined Airtel Congo B in May 2023 and brings more than 26 years of pan-African executive experience in finance, FMCG and telecoms.',
  },
  {
    name: 'Destin NGOULOU',
    role: 'Deputy General Manager - Mobile Commerce Congo',
    image: '/assets/images/leaders/Destin NGOULOU.png',
    experience:
      'Destin brings over 16 years of experience in banking, microfinance, customer operations, sales and commercial growth across Congo.',
  },
  {
    name: 'Julien Yao Yao',
    role: 'Chief Financial Officer',
    image: '/assets/images/leaders/Julien Yao Yao.png',
    experience:
      'Julien is a seasoned CFO with 19+ years of experience in finance leadership across multinational companies and audit firms in Africa.',
  },
  {
    name: 'Abdelkader A. BABAKODO',
    role: 'Chief Commercial Officer',
    image: '/assets/images/leaders/Abdelkader A. BABAKODO.png',
    experience:
      'Abdelkader has 16+ years of experience in telecom marketing, distribution, product development and customer lifecycle management.',
  },
  {
    name: 'MAX BOUHOYI',
    role: 'Legal and Regulatory Director',
    image: '/assets/images/leaders/MAX BOUHOYI.png',
    experience:
      'Max brings more than 17 years of legal, regulatory and tax expertise, including major telecom and regulatory projects in Congo.',
  },
  {
    name: 'Claver GAYO MANAMOU',
    role: 'Network Director',
    image: '/assets/images/leaders/Claver GAYO MANAMOU.png',
    experience:
      'Claver has over 24 years of network management experience and has led several major telecom infrastructure projects in Congo.',
  },
  {
    name: 'Didier OVU',
    role: 'Customer Experience Director',
    image: '/assets/images/leaders/Didier OVU.png',
    experience:
      'Didier brings 20+ years of experience in telecommunications, customer experience, sales and operational governance.',
  },
  {
    name: 'Francis OKOUELE',
    role: 'Airtel Business Director',
    image: '/assets/images/leaders/Francis OKOUELE.png',
    experience:
      'Francis has 16+ years of experience in telecom operations, projects, data and enterprise business leadership.',
  },
  {
    name: 'Sandrine MOULEKA KALALA',
    role: 'Sales & Distribution Director',
    image: '/assets/images/leaders/Sandrine MOULEKA KALALA.png',
    experience:
      'Sandrine brings 16+ years of commercial experience and has played a key role in expanding distribution and customer acquisition.',
  },
  {
    name: 'Karine EDZOUNTSA',
    role: 'Supply Chain Management Director',
    image: '/assets/images/leaders/Karine EDZOUNTSA.png',
    experience:
      'Karine has more than 24 years of experience in telecoms, finance, HR and supply chain management.',
  },
  {
    name: 'Yannick BAMOUANGA',
    role: 'Human Resources Director',
    image: '/assets/images/leaders/Yannick BAMOUANGA.png',
    experience:
      'Yannick has 14+ years of experience in HR, compensation, performance and telecom operations.',
  },
  {
    name: 'Alphile Cleves BABOKA NGOYI',
    role: 'IT Director',
    image: '/assets/images/leaders/Alphile Cleves BABOKA NGOYI.png',
    experience:
      'Alphile has 15+ years of experience in TELCO, big data, IT operations and complex project delivery across Africa.',
  },
];

export default function AboutContent() {
  return (
    <>
      <Header />
      <main className="bg-white text-foreground">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#ED1C24]">
                À propos
              </p>
              <h1 className="text-4xl font-bold leading-tight text-[#ED1C24] sm:text-5xl">
                Nous connaître
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Airtel Congo vous accompagne au quotidien avec une expérience connectée simple,
                accessible et fiable.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-[2rem] border border-[#f2d0d2] bg-[#fff7f7] p-8 shadow-sm">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ED1C24] text-white">
                    <Icon name="UsersIcon" size={30} />
                  </div>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ED1C24]/90 text-white">
                    <Icon name="UserGroupIcon" size={30} />
                  </div>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ED1C24]/80 text-white">
                    <Icon name="UserCircleIcon" size={30} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="rounded-[2rem] border border-border bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] lg:p-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#ED1C24]">Nous connaître</h2>
              <div className="mt-3 h-px w-full bg-[#f0dcdc]" />
            </div>

            <div className="space-y-8 text-base leading-8 text-muted-foreground">
              <div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  À propos des services Airtel au Congo-B
                </h3>
                <p>
                  Le réseau Airtel, lancé le 15 décembre 1999 à Brazzaville, n’a cessé de
                  s’accroître pour vous offrir des services de qualités comparables aux normes
                  internationales et proposer des tarifs de communications compétitifs et
                  accessibles à tous.
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  Couverture réseau et innovation
                </h3>
                <p>
                  Airtel offre également la plus grande couverture nationale 4G, ce qui permet à
                  près de 83 % de la population congolaise de bénéficier de la technologie 4G et
                  de nombreux services que nous avons été les premiers à mettre sur le marché :
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>Web2Sms</li>
                  <li>Internet mobile</li>
                  <li>La recharge électronique : SAP SAP</li>
                  <li>Roaming international</li>
                  <li>Messages texte national et international</li>
                  <li>Service clientèle</li>
                  <li>Messagerie vocale</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  Implication sociale et emploi
                </h3>
                <p>
                  Nous nous impliquons également dans la vie sociale des congolais. Ainsi, plus
                  de 400 emplois directs et près de 5000 emplois indirects ont été créés à travers
                  différents chantiers et surtout, grâce à un vaste réseau de distribution unique au
                  Congo.
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  Engagement envers la satisfaction client
                </h3>
                <p>
                  Nous ne ménageons aucun effort dans la mise en place de nouveaux services pour
                  votre satisfaction permanente.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="rounded-[2rem] border border-border bg-[#fafafa] p-8 lg:p-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#ED1C24]">Leadership</h2>
              <div className="mt-3 h-px w-full bg-[#f0dcdc]" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {leaders.map((leader) => (
                <div key={leader.name} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
                  <div className="mb-4 overflow-hidden rounded-2xl bg-[#fff5f5]">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="h-56 w-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{leader.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#ED1C24]">{leader.role}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{leader.experience}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
