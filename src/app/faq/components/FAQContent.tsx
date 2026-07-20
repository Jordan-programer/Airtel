'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQTopic {
  id: string;
  label: string;
  icon: string;
  color: string;
  items: FAQItem[];
}

const faqTopics: FAQTopic[] = [
  {
    id: 'recharge',
    label: 'Recharge',
    icon: 'BoltIcon',
    color: 'text-amber-500',
    items: [
      {
        question: 'Comment recharger mon crédit Airtel Congo ?',
        answer:
          "Vous pouvez recharger votre crédit via plusieurs méthodes : en achetant une carte de recharge physique dans nos boutiques ou chez nos revendeurs agréés, via l'application MyAirtel, via Airtel Money en composant *555#, ou en ligne sur notre site web. Le code USSD *555# vous permet également de recharger rapidement depuis votre téléphone.",
      },
      {
        question: 'Quelle est la durée de validité de mon crédit rechargé ?',
        answer:
          "La durée de validité dépend du montant rechargé. En général, les recharges de moins de 500 FCFA sont valides 7 jours, de 500 à 2 000 FCFA sont valides 30 jours, et les recharges supérieures à 2 000 FCFA peuvent avoir une validité allant jusqu'à 90 jours. Consultez nos conditions tarifaires pour les détails complets.",
      },
      {
        question: 'Comment vérifier mon solde de crédit ?',
        answer:
          "Composez *123# depuis votre téléphone Airtel pour consulter votre solde instantanément. Vous pouvez également vérifier votre solde via l'application MyAirtel disponible sur App Store et Google Play.",
      },
      {
        question: "Puis-je recharger le crédit d'un autre numéro Airtel ?",
        answer:
          "Oui, vous pouvez recharger le crédit d'un autre abonné Airtel Congo via le service de transfert de crédit. Composez *131*NUMÉRO*MONTANT# ou utilisez l'application MyAirtel. Des frais de transfert peuvent s'appliquer.",
      },
      {
        question: "Que faire si ma recharge n'a pas été créditée ?",
        answer:
          "Si votre recharge n'apparaît pas dans les 30 minutes, vérifiez d'abord votre connexion réseau. Conservez votre reçu ou le code de la carte de recharge et contactez notre service client au 111 (gratuit depuis un numéro Airtel) ou rendez-vous dans l'une de nos boutiques avec votre justificatif.",
      },
      {
        question: 'Comment activer un forfait prépayé ?',
        answer:
          "Pour activer un forfait prépayé, composez *555# et suivez les instructions du menu, ou utilisez l'application MyAirtel. Vous pouvez choisir parmi nos forfaits journaliers, hebdomadaires ou mensuels selon vos besoins.",
      },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    icon: 'WifiIcon',
    color: 'text-blue-500',
    items: [
      {
        question: 'Quels sont les forfaits internet disponibles ?',
        answer:
          "Airtel Congo propose une large gamme de forfaits internet : forfaits journaliers (à partir de 100 FCFA), forfaits hebdomadaires et forfaits mensuels allant jusqu'à plusieurs gigaoctets. Nos forfaits 4G offrent des vitesses de téléchargement élevées pour le streaming, les réseaux sociaux et le travail en ligne. Consultez notre page Forfaits pour les offres actuelles.",
      },
      {
        question: 'Comment activer un forfait internet ?',
        answer:
          "Activez votre forfait internet en composant *555# depuis votre téléphone, via l'application MyAirtel, ou en envoyant un SMS avec le code du forfait au 555. Vous recevrez une confirmation par SMS dès l'activation.",
      },
      {
        question: 'Comment vérifier ma consommation de données ?',
        answer:
          "Composez *123# pour consulter votre solde data restant. L'application MyAirtel vous offre également un suivi détaillé de votre consommation en temps réel avec des alertes personnalisables.",
      },
      {
        question: "Que se passe-t-il quand j'épuise mon forfait data ?",
        answer:
          'Lorsque votre forfait data est épuisé, votre connexion internet est suspendue ou réduite à une vitesse minimale selon votre abonnement. Vous pouvez recharger un nouveau forfait à tout moment via *555# ou MyAirtel pour retrouver une connexion normale.',
      },
      {
        question: 'Le réseau 4G est-il disponible dans toute la ville ?',
        answer:
          'Notre réseau 4G couvre les principales villes du Congo, notamment Brazzaville et Pointe-Noire, ainsi que de nombreuses zones périurbaines. Consultez notre carte de couverture sur le site ou composez *111# pour vérifier la disponibilité dans votre zone.',
      },
      {
        question: 'Puis-je utiliser mon forfait data en itinérance (roaming) ?',
        answer:
          "Oui, Airtel Congo propose des services de roaming data dans de nombreux pays africains et internationaux. Des tarifs spéciaux s'appliquent à l'étranger. Activez le roaming avant votre départ en composant *555# ou en contactant notre service client au 111.",
      },
      {
        question: "Comment configurer l'APN sur mon téléphone ?",
        answer:
          "Pour configurer l'APN Airtel Congo, allez dans Paramètres > Réseau mobile > APN. Créez un nouveau profil avec : Nom : Airtel Congo, APN : airtelwap, Nom d'utilisateur : airtel, Mot de passe : airtel. Enregistrez et redémarrez votre téléphone. Si vous rencontrez des difficultés, contactez le 111.",
      },
    ],
  },
  {
    id: 'enterprise',
    label: 'Entreprise',
    icon: 'BuildingOfficeIcon',
    color: 'text-violet-500',
    items: [
      {
        question: 'Quelles solutions Airtel Congo propose-t-il aux entreprises ?',
        answer:
          'Airtel Congo offre une gamme complète de solutions B2B : solutions Data (internet mobile prépayé, internet fixe et Wimax, liaisons dédiées, MPLS Data, APN dédié), solutions Voix (Business Contrôle, Business Groupe, Business Plus), et services à valeur ajoutée (Car Tracking, SMS Pro, Bulk SMS, SMS Banking, Avaya Spaces).',
      },
      {
        question: 'Comment ouvrir un compte entreprise Airtel Congo ?',
        answer:
          "Pour ouvrir un compte entreprise, rendez-vous dans l'une de nos agences commerciales B2B avec les documents suivants : registre de commerce, statuts de la société, pièce d'identité du représentant légal, et justificatif de domicile de l'entreprise. Notre équipe commerciale vous accompagnera dans la mise en place de votre solution.",
      },
      {
        question: "Qu'est-ce que le service Business Contrôle ?",
        answer:
          "Business Contrôle est une solution postpayée pour les entreprises qui permet de gérer et contrôler les dépenses téléphoniques de vos collaborateurs. Vous bénéficiez d'une facturation centralisée, de plafonds de consommation personnalisables par utilisateur, et d'un tableau de bord de suivi en temps réel.",
      },
      {
        question: 'Comment fonctionne le service Bulk SMS ?',
        answer:
          "Le service Bulk SMS vous permet d'envoyer des messages en masse à vos clients ou collaborateurs depuis une plateforme web dédiée. Idéal pour les campagnes marketing, les notifications transactionnelles et les alertes. Contactez notre équipe commerciale B2B pour obtenir un accès et les tarifs adaptés à votre volume.",
      },
      {
        question: "Qu'est-ce que le service Car Tracking ?",
        answer:
          "Car Tracking est un service de géolocalisation de flotte véhicules basé sur le réseau Airtel Congo. Il vous permet de suivre en temps réel la position de vos véhicules, d'optimiser vos itinéraires, de contrôler les comportements de conduite et de réduire vos coûts opérationnels.",
      },
      {
        question: 'Comment contacter le service client entreprise ?',
        answer:
          'Notre équipe dédiée aux entreprises est disponible du lundi au vendredi de 8h à 18h. Vous pouvez nous joindre via notre ligne B2B dédiée, par email à enterprise@airtelcongo.com, ou en visitant notre page Contact. Un chargé de compte vous sera attribué pour un suivi personnalisé.',
      },
    ],
  },
  {
    id: 'airtel-money',
    label: 'Airtel Money',
    icon: 'CreditCardIcon',
    color: 'text-green-500',
    items: [
      {
        question: 'Comment ouvrir un compte Airtel Money ?',
        answer:
          "Pour ouvrir un compte Airtel Money, composez *555# depuis votre téléphone Airtel et suivez les instructions d'inscription, ou rendez-vous dans une boutique Airtel avec votre pièce d'identité nationale. L'inscription est gratuite et votre compte est activé immédiatement.",
      },
      {
        question: 'Quels services sont disponibles avec Airtel Money ?',
        answer:
          "Airtel Money vous permet d'envoyer et recevoir de l'argent, de payer vos factures (eau, électricité, internet), de recharger votre crédit téléphonique, d'effectuer des paiements marchands, de retirer et déposer de l'argent chez nos agents, et d'accéder à des services d'épargne.",
      },
      {
        question: 'Quels sont les frais de transaction Airtel Money ?',
        answer:
          'Les frais varient selon le type de transaction et le montant. Les dépôts sont généralement gratuits. Les retraits et transferts sont soumis à un barème tarifaire progressif affiché lors de chaque transaction. Composez *555# et consultez le menu "Tarifs" pour voir les frais applicables.',
      },
      {
        question: "Comment envoyer de l'argent via Airtel Money ?",
        answer:
          'Composez *555#, sélectionnez "Envoyer de l\'argent", entrez le numéro du bénéficiaire (Airtel ou autre réseau), saisissez le montant et confirmez avec votre code PIN. Vous et le bénéficiaire recevrez une confirmation par SMS. Les transferts sont instantanés.',
      },
      {
        question: "Que faire si j'ai oublié mon code PIN Airtel Money ?",
        answer:
          'Si vous avez oublié votre code PIN, composez *555# et sélectionnez "Services" puis "Réinitialiser PIN". Vous devrez répondre à vos questions de sécurité ou vous rendre dans une boutique Airtel avec votre pièce d\'identité pour réinitialiser votre PIN.',
      },
      {
        question: 'Airtel Money est-il sécurisé ?',
        answer:
          'Oui, Airtel Money utilise des protocoles de sécurité avancés pour protéger vos transactions. Chaque opération est sécurisée par votre code PIN personnel à 5 chiffres. Ne communiquez jamais votre PIN à quiconque, même à un agent Airtel. En cas de suspicion de fraude, contactez immédiatement le 111.',
      },
      {
        question: 'Puis-je utiliser Airtel Money pour payer en ligne ?',
        answer:
          'Oui, Airtel Money est accepté sur de nombreuses plateformes e-commerce et de services en ligne au Congo. Lors du paiement, sélectionnez "Airtel Money" comme mode de paiement, entrez votre numéro de téléphone et confirmez la transaction avec votre code PIN.',
      },
    ],
  },
];

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`border border-border rounded-xl overflow-hidden transition-all duration-200 ${isOpen ? 'shadow-md' : 'hover:border-primary/30'}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 p-5 text-left bg-white hover:bg-secondary/40 transition-colors duration-150"
        aria-expanded={isOpen}
      >
        <span
          className={`font-semibold text-sm sm:text-base leading-snug transition-colors duration-150 ${isOpen ? 'text-primary' : 'text-foreground'}`}
        >
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-secondary text-muted-foreground'}`}
        >
          <Icon name="ChevronDownIcon" size={14} />
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-5 pb-5 pt-1 border-t border-border bg-secondary/20">
          <p className="text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQContent() {
  const [activeTopicId, setActiveTopicId] = useState<string>('recharge');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const activeTopic = faqTopics.find((t) => t.id === activeTopicId)!;

  const toggleItem = (question: string) => {
    setOpenItems((prev) => ({ ...prev, [question]: !prev[question] }));
  };

  const handleTopicChange = (id: string) => {
    setActiveTopicId(id);
    setOpenItems({});
  };

  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-18 min-h-screen bg-white">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-foreground via-foreground to-foreground/90 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-5">
                <Icon name="QuestionMarkCircleIcon" size={14} className="text-primary" />
                <span className="text-xs font-medium text-white/80">{"Centre d'aide"}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                Questions fréquentes
              </h1>
              <p className="text-base sm:text-lg text-white/60 leading-relaxed mb-8">
                Trouvez rapidement des réponses à vos questions sur nos services Recharge, Data,
                Entreprise et Airtel Money.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
                  Contacter le support
                </Link>
                <a
                  href="tel:111"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium py-2.5 px-5 rounded-full transition-all duration-200"
                >
                  <Icon name="PhoneIcon" size={15} />
                  Appeler le 111
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Topic tabs + content */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {faqTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleTopicChange(topic.id)}
                className={`flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all duration-200 text-center ${
                  activeTopicId === topic.id
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border bg-white hover:border-primary/40 hover:bg-secondary/50'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${activeTopicId === topic.id ? 'bg-primary/10' : 'bg-secondary'}`}
                >
                  <Icon name={topic.icon as any} size={18} className={topic.color} />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-foreground">
                  {topic.label}
                </span>
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {activeTopic.items.map((item) => (
              <FAQAccordionItem
                key={item.question}
                item={item}
                isOpen={openItems[item.question] || false}
                onToggle={() => toggleItem(item.question)}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
