import type { Metadata } from "next";
import { SeoLandingView } from "@/components/seo-landing-view";
import { openGraph } from "@/lib/open-graph";

const crmTitle = "CRM sur mesure pour une PME au Maroc · Byte Force";
const crmDescription =
  "CRM sur mesure au Maroc pour une PME : étapes, devis et relances. Écrit depuis Casablanca. Pas de prix public. Réponse sous un jour ouvré.";
const crmCanonical = "/developpement-logiciel-sur-mesure-maroc/crm";

export const metadata: Metadata = {
  title: { absolute: crmTitle },
  description: crmDescription,
  alternates: { canonical: crmCanonical },
  openGraph: openGraph(crmCanonical, crmTitle, crmDescription),
};

export default function CrmSurMesureMarocPage() {
  return (
    <main data-landing className="w-full">
      <SeoLandingView
        path="/developpement-logiciel-sur-mesure-maroc/crm"
        badge="CRM & Gestion Commerciale"
        h1="CRM sur mesure au Maroc pour une PME"
        directAnswerSnippet="Un CRM sur mesure reprend les étapes commerciales, les devis et les relances de l'entreprise, sans ajouter une licence par personne. Byte Force l'écrit depuis le Technopark à Casablanca. Aucun prix n'est affiché : le montant suit les rôles, les pièces jointes et les outils déjà branchés. Le premier échange dure trente minutes. La réponse part sous un jour ouvré."
        metaDescription="CRM sur mesure au Maroc pour une PME : étapes, devis et relances. Écrit depuis Casablanca. Pas de prix public. Réponse sous un jour ouvré."
        sections={[
          {
            h2: "Ce que le CRM tient, et ce qu'il ne tient pas",
            p: [
              "Le CRM sur mesure est le suivi commercial de cette entreprise : les étapes que l'équipe nomme déjà, les devis, les relances, les droits. Ce n'est pas le nom d'un abonnement. Il se justifie quand le pipeline tient dans la tête d'une personne, ou dans un fichier que deux commerciaux ne peuvent pas ouvrir ensemble.",
              "Byte Force écrit les étapes utilisées, pas celles d'un modèle téléchargé. Un écran où tout le monde voit tout se décide. L'historique des relances reste dans l'outil, pas dans une boîte mail personnelle.",
            ],
            bullets: [
              "Les étapes du suivi, nommées comme l'équipe les nomme.",
              "Qui voit les montants, qui exporte, qui efface.",
              "Les relances et les devis dans le même dossier.",
              "L'import du fichier actuel, avec les colonnes gardées et celles jetées.",
            ],
          },
          {
            h2: "La seule fiche CRM publiée",
            p: [
              "Le catalogue public montre le CRM Cocoinbox, en ligne depuis Montréal en 2026. La page décrit la boîte, les fiches, et les colonnes Nouveau, Qualifié, Devis et Gagné. Les montants dessinés sur cette capture ne sont pas un chiffre du studio.",
              "Il n'y a pas, dans le catalogue, un second CRM présenté comme celui d'une entreprise casablancaise. On ne comble pas ce manque avec un autre projet.",
            ],
          },
          {
            h2: "Excel, le standard, et le premier échange",
            p: [
              "Le passage depuis un tableur se regarde à part, quand le fichier fait office de tout le suivi. Le premier échange se fait souvent avec ce fichier ouvert : colonnes mortes, colonnes qui servent de commentaire, colonne qui est le seul historique client.",
              "À Casablanca, la rencontre peut se faire au Technopark, boulevard Dammam, Aïn Chock, en semaine de 9 h à 19 h. Ailleurs, on demande le fichier avant le rendez-vous. Trente minutes suffisent souvent. Le périmètre écrit vient avant le code et avant le montant.",
            ],
          },
        ]}
        faqs={[
          {
            q: "Quel est le prix d'un CRM sur mesure au Maroc ?",
            a: "Aucun prix de CRM n'est publié. Le montant suit le nombre de rôles, les pièces jointes, les relances et les outils déjà branchés. Le devis se discute après le périmètre, en dirhams pour une société au Maroc.",
          },
          {
            q: "Quel délai est publié ?",
            a: "Aucun délai de livraison n'est affiché. Le premier échange dure trente minutes. La réponse part sous un jour ouvré. Le calendrier s'écrit avec le périmètre.",
          },
          {
            q: "Où sont les données, et à qui est le code ?",
            a: "À la remise, le client possède le code, le dépôt et les comptes d'hébergement livrés. Le bureau de Byte Force est à Casablanca. Le lieu d'hébergement se choisit dans le périmètre, il n'est pas annoncé ici comme un datacenter nommé.",
          },
          {
            q: "Peut-on brancher la facturation ou un autre outil ?",
            a: "Un branchement se décide s'il est dans le périmètre. Il n'est pas inclus par défaut, et aucun connecteur n'est présenté comme déjà livré pour un logiciel de facturation précis.",
          },
        ]}
        relatedLinks={[
          { href: "/realisations/crm-cocoinbox", label: "CRM Cocoinbox, la fiche publiée" },
          { href: "/developpement-logiciel-sur-mesure-maroc/crm/remplacer-excel", label: "Remplacer Excel par un CRM" },
          { href: "/crm/logiciel-crm-personnalise", label: "Quand le cycle ne rentre pas dans un CRM standard" },
          { href: "/insights/crm-ou-excel", label: "CRM ou Excel" },
          { href: "/developpement-logiciel-sur-mesure-maroc", label: "Développement logiciel sur mesure au Maroc" },
        ]}
        cityLinks={[
          { href: "/geo-location/crm/ma/casablanca", label: "CRM à Casablanca" },
          { href: "/geo-location/crm/ma/rabat", label: "CRM à Rabat" },
          { href: "/geo-location/crm/ma/marrakech", label: "CRM à Marrakech" },
          { href: "/geo-location/crm/ma/tanger", label: "CRM à Tanger" },
          { href: "/geo-location/crm/ma/agadir", label: "CRM à Agadir" },
        ]}
        responseLabel="Réponse sous un jour ouvré"
        formTitle="Décrire le périmètre"
        formIntro="Le premier échange dure trente minutes. La réponse part sous un jour ouvré. Aucun prix n'est publié avant le périmètre."
      />
    </main>
  );
}
