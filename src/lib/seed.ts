import "server-only";
import crypto from "node:crypto";
import { getDb } from "./db";
import { hashPassword } from "./auth";
import { ACTIVITY_IMAGES_BY_SLUG } from "./activity-images";
import type { SiteSettings } from "@/types";

const globalForSeed = globalThis as unknown as { __jcgSeedDone?: boolean };

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "JIGIYA COULIBALY GROUP",
  sloganFr: "Solutions • Services • Innovation",
  sloganEn: "Solutions • Services • Innovation",
  signatureFr: "Ensemble pour un avenir meilleur.",
  signatureEn: "Together for a better future.",
  heroTitleFr: "Vous avez un besoin ? Nous recherchons les solutions adaptées.",
  heroTitleEn: "Have a need? We find the right solutions.",
  heroSubtitleFr:
    "Groupe entrepreneurial multisectoriel au Mali, nous analysons vos besoins, sélectionnons les meilleurs fournisseurs et coordonnons des solutions fiables pour les particuliers, entreprises, ONG et institutions.",
  heroSubtitleEn:
    "A multisectoral entrepreneurial group in Mali, we analyze your needs, source the right suppliers, and coordinate reliable solutions for individuals, businesses, NGOs, and institutions.",
  aboutIntroFr:
    "JIGIYA COULIBALY GROUP est un groupe entrepreneurial multisectoriel dédié à l'identification des besoins, à la recherche de solutions adaptées et à la coordination de prestations fiables grâce à ses compétences internes et à son réseau de fournisseurs et partenaires.",
  aboutIntroEn:
    "JIGIYA COULIBALY GROUP is a multisectoral entrepreneurial group dedicated to identifying needs, sourcing tailored solutions, and coordinating reliable services through its internal capabilities and network of suppliers and partners.",
  logoUrl: "/logos/official-logo.jpg",
  primaryColor: "#0a1424",
  accentColor: "#d4a242",
  phone: "+223 71 60 66 72",
  whatsapp: "22371606672",
  email: "jigiyacoulibalygroupe@gmail.com",
  addressFr: "Bamako, Mali (12°40'30.8\"N 7°56'36.4\"W)",
  addressEn: "Bamako, Mali (12°40'30.8\"N 7°56'36.4\"W)",
  cityCountry: "Bamako, Mali",
  mapLat: "12.675222",
  mapLng: "-7.943444",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=12.675222,-7.943444",
  hoursFr: "Lundi – Vendredi : 08h00 – 17h30 (Horaires à confirmer)",
  hoursEn: "Monday – Friday: 8:00 AM – 5:30 PM (Hours to be confirmed)",
  facebookUrl: "",
  linkedinUrl: "",
  instagramUrl: "",
  tiktokName: "jigiya coulibaly groupe",
  tiktokUrl: "https://www.tiktok.com/search?q=jigiya%20coulibaly%20groupe",
  footerNoteFr:
    "Fournitures & Commerce • Technologie & Numérique • Logistique & Services • Projets & Solutions",
  footerNoteEn:
    "Supplies & Trade • Technology & Digital • Logistics & Services • Projects & Solutions",
  legalEntityInfoFr:
    "Raison sociale : JIGIYA COULIBALY GROUP — Zone d'activité : Mali. Les numéros d'immatriculation officiels (RCCM, NIF) seront publiés dès leur confirmation administrative.",
  legalEntityInfoEn:
    "Company name: JIGIYA COULIBALY GROUP — Area of operation: Mali. Official registration numbers will be published upon administrative confirmation.",
  legalHostInfoFr:
    "Informations d'hébergement configurables depuis l'espace d'administration.",
  legalHostInfoEn:
    "Hosting details configurable from the administration panel.",
};

export function ensureSeeded(): void {
  if (globalForSeed.__jcgSeedDone) return;
  const db = getDb();
  const now = "2026-01-01T00:00:00.000Z";

  // 1. Seed admins if empty
  const adminCount = db
    .prepare("SELECT COUNT(*) as count FROM admins")
    .get() as { count: number };

  if (adminCount.count === 0) {
    const email = process.env.SEED_ADMIN_EMAIL?.trim();
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password) {
      throw new Error(
        "SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set before creating the initial admin account."
      );
    }

    const allPerms = JSON.stringify([
      "dashboard",
      "activities",
      "services",
      "products",
      "requests",
      "content",
      "admins",
    ]);

    db.prepare(
      `INSERT OR IGNORE INTO admins (id, email, name, password_hash, role, permissions, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)`
    ).run(
      crypto.randomUUID(),
      email.toLowerCase(),
      "Administrateur Principal",
      hashPassword(password),
      "super_admin",
      allPerms,
      now,
      now
    );
  }

  // 2. Seed site_settings if empty
  const settingsRow = db
    .prepare("SELECT value FROM site_settings WHERE key = 'general'")
    .get() as { value: string } | undefined;

  if (!settingsRow) {
    db.prepare(
      "INSERT OR IGNORE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)"
    ).run("general", JSON.stringify(DEFAULT_SITE_SETTINGS), now);
  }

  // 3. Seed 4 core activities if empty
  const actCount = db
    .prepare("SELECT COUNT(*) as count FROM activities")
    .get() as { count: number };

  if (actCount.count === 0) {
    const activities = [
      {
        id: crypto.randomUUID(),
        slug: "fournitures-commerce",
        sortOrder: 1,
        icon: "Package",
        imageUrl: ACTIVITY_IMAGES_BY_SLUG["fournitures-commerce"],
        titleFr: "Fournitures & Commerce",
        titleEn: "Supplies & Trade",
        summaryFr:
          "Approvisionnement complet en fournitures de bureau, matériel informatique, mobilier, équipements et matériels de construction.",
        summaryEn:
          "Complete procurement of office supplies, IT equipment, furniture, and construction equipment and materials.",
        descriptionFr:
          "Nous assurons la fourniture et l'approvisionnement pour les entreprises, ONG, institutions et particuliers. Au-delà des fournitures de bureau et équipements informatiques, JIGIYA COULIBALY GROUP fournit et source des matériels et équipements de construction, ainsi que tout produit spécifique auprès de fournisseurs sélectionnés.",
        descriptionEn:
          "We handle supply and procurement for businesses, NGOs, institutions, and individuals. Beyond office supplies and IT hardware, JIGIYA COULIBALY GROUP supplies and sources construction equipment and materials, as well as specific products from vetted suppliers.",
        productsFr: [
          "Fournitures de bureau, papier et consommables",
          "Matériel informatique, ordinateurs et accessoires",
          "Mobilier de bureau et équipements professionnels",
          "Équipements et matériels de construction (outillage, EPI, matériaux)",
          "Produits divers et spécifiques selon les besoins",
        ],
        productsEn: [
          "Office supplies, paper, and consumables",
          "IT hardware, computers, and peripherals",
          "Office furniture and professional equipment",
          "Construction equipment and materials (tools, PPE, building materials)",
          "Various and specific products on demand",
        ],
        servicesFr: [
          "Approvisionnement des entreprises et institutions",
          "Recherche de produits spécifiques hors catalogue",
          "Recherche, comparaison et sélection de fournisseurs",
          "Distribution et livraison sur site",
        ],
        servicesEn: [
          "Corporate and institutional procurement",
          "Sourcing of specific off-catalog products",
          "Supplier research, comparison, and selection",
          "On-site distribution and delivery",
        ],
        interventionFr:
          "Fourniture directe et recherche sur mesure via notre réseau de fournisseurs partenaires.",
        interventionEn:
          "Direct supply and tailored sourcing through our network of partner suppliers.",
      },
      {
        id: crypto.randomUUID(),
        slug: "technologie-numerique",
        sortOrder: 2,
        icon: "Cpu",
        imageUrl: ACTIVITY_IMAGES_BY_SLUG["technologie-numerique"],
        titleFr: "Technologie & Numérique",
        titleEn: "Technology & Digital",
        summaryFr:
          "Équipements informatiques, réseaux, solutions numériques, installation, maintenance et assistance technique.",
        summaryEn:
          "IT hardware, networking equipment, digital solutions, installation, maintenance, and technical support.",
        descriptionFr:
          "Nous accompagnons votre équipement technologique avec transparence : nous fournissons les ordinateurs, périphériques et matériels réseau adaptés, assurons les installations et maintenances relevant de nos compétences internes, et mobilisons des techniciens ou partenaires spécialisés pour les déploiements avancés.",
        descriptionEn:
          "We support your technology needs with full transparency: we supply suitable computers, peripherals, and network gear, perform installations and maintenance within our internal capabilities, and coordinate specialized technicians or partners for advanced deployments.",
        productsFr: [
          "Ordinateurs portables, postes fixes et périphériques",
          "Équipements informatiques professionnels",
          "Équipements et matériels de réseau",
          "Accessoires et consommables informatiques",
          "Solutions numériques adaptées aux besoins",
        ],
        productsEn: [
          "Laptops, desktops, and peripherals",
          "Professional IT equipment",
          "Networking hardware and equipment",
          "IT accessories and consumables",
          "Tailored digital solutions",
        ],
        servicesFr: [
          "Fourniture et conseil en équipement informatique",
          "Installation d'équipements (interne ou avec partenaires)",
          "Maintenance informatique courante",
          "Assistance technique et orientation vers des spécialistes",
        ],
        servicesEn: [
          "IT equipment supply and advisory",
          "Equipment installation (in-house or with partners)",
          "Routine IT maintenance",
          "Technical support and specialist coordination",
        ],
        interventionFr:
          "Fourniture directe d'équipements, prestations internes disponibles et interventions spécialisées coordonnées avec des partenaires techniques.",
        interventionEn:
          "Direct hardware supply, available in-house services, and specialized interventions coordinated with technical partners.",
      },
      {
        id: crypto.randomUUID(),
        slug: "logistique-services",
        sortOrder: 3,
        icon: "Truck",
        imageUrl: ACTIVITY_IMAGES_BY_SLUG["logistique-services"],
        titleFr: "Logistique & Services",
        titleEn: "Logistics & Services",
        summaryFr:
          "Organisation de livraisons, distribution de produits, coordination logistique, recherche et suivi de prestataires.",
        summaryEn:
          "Delivery organization, product distribution, logistics coordination, provider sourcing, and service supervision.",
        descriptionFr:
          "JIGIYA COULIBALY GROUP organise et coordonne vos opérations d'approvisionnement et de services. Nous sélectionnons des prestataires fiables, organisons la logistique et assurons le suivi rigoureux des prestations confiées à nos partenaires.",
        descriptionEn:
          "JIGIYA COULIBALY GROUP organizes and coordinates your supply and service operations. We select reliable providers, arrange logistics, and ensure rigorous follow-up of services entrusted to our partners.",
        productsFr: [
          "Lots d'approvisionnement multi-fournisseurs",
          "Commandes groupées pour bureaux et chantiers",
          "Équipements et fournitures à distribuer",
        ],
        productsEn: [
          "Multi-supplier procurement batches",
          "Consolidated orders for offices and sites",
          "Equipment and supplies for distribution",
        ],
        servicesFr: [
          "Approvisionnement et consolidation de commandes",
          "Organisation de livraisons et distribution de produits",
          "Coordination logistique de terrain",
          "Recherche de prestataires et coordination de sous-traitance",
          "Suivi des prestations confiées à des partenaires",
        ],
        servicesEn: [
          "Procurement and order consolidation",
          "Delivery organization and product distribution",
          "Field logistics coordination",
          "Provider sourcing and subcontracting coordination",
          "Monitoring of partner-executed services",
        ],
        interventionFr:
          "Coordination directe par nos équipes et exécution opérationnelle avec nos partenaires logistiques et prestataires qualifiés.",
        interventionEn:
          "Direct coordination by our teams and operational execution with qualified logistics and service partners.",
      },
      {
        id: crypto.randomUUID(),
        slug: "projets-solutions",
        sortOrder: 4,
        icon: "Compass",
        imageUrl: ACTIVITY_IMAGES_BY_SLUG["projets-solutions"],
        titleFr: "Projets & Solutions",
        titleEn: "Projects & Solutions",
        summaryFr:
          "Analyse des besoins complexes, recherche de solutions sur mesure, comparaison d'offres et pilotage multi-prestataires.",
        summaryEn:
          "Complex needs analysis, tailored solution sourcing, offer comparison, and multi-provider project coordination.",
        descriptionFr:
          "Lorsque votre besoin dépasse une simple fourniture standard, notre équipe analyse votre projet, identifie les fournisseurs et prestataires spécialisés, compare les offres (prix, qualité, délais) et coordonne la mise en œuvre jusqu'à la livraison finale.",
        descriptionEn:
          "When your needs go beyond standard supplies, our team analyzes your project, identifies specialized suppliers and providers, compares offers (price, quality, lead times), and coordinates execution through final delivery.",
        productsFr: [
          "Solutions intégrées (équipements + services associés)",
          "Fournitures et matériels spécialisés multi-secteurs",
        ],
        productsEn: [
          "Integrated solutions (equipment + associated services)",
          "Specialized multi-sector supplies and hardware",
        ],
        servicesFr: [
          "Analyse approfondie des besoins",
          "Recherche de solutions et fournisseurs spécialisés",
          "Comparaison objective des offres et budgets",
          "Coordination de plusieurs prestataires",
          "Installation et mise en service (selon compétences disponibles ou partenaires)",
          "Suivi de la réalisation des projets",
        ],
        servicesEn: [
          "In-depth needs analysis",
          "Specialized solution and supplier sourcing",
          "Objective offer and budget comparison",
          "Multi-provider coordination",
          "Installation and commissioning (in-house or via partners)",
          "Project implementation follow-up",
        ],
        interventionFr:
          "Pilotage et coordination par JIGIYA COULIBALY GROUP, avec mobilisation de partenaires spécialisés selon la nature du projet.",
        interventionEn:
          "Steering and coordination by JIGIYA COULIBALY GROUP, mobilizing specialized partners according to project scope.",
      },
    ];

    const insertAct = db.prepare(
      `INSERT OR IGNORE INTO activities (
        id, slug, sort_order, is_active, icon, image_url,
        title_fr, title_en, summary_fr, summary_en,
        description_fr, description_en, products_fr, products_en,
        services_fr, services_en, intervention_fr, intervention_en, updated_at
      ) VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    for (const a of activities) {
      insertAct.run(
        a.id,
        a.slug,
        a.sortOrder,
        a.icon,
        a.imageUrl,
        a.titleFr,
        a.titleEn,
        a.summaryFr,
        a.summaryEn,
        a.descriptionFr,
        a.descriptionEn,
        JSON.stringify(a.productsFr),
        JSON.stringify(a.productsEn),
        JSON.stringify(a.servicesFr),
        JSON.stringify(a.servicesEn),
        a.interventionFr,
        a.interventionEn,
        now
      );
    }
  }

  // 4. Seed concrete services across the 8 categories if empty
  const srvCount = db
    .prepare("SELECT COUNT(*) as count FROM services")
    .get() as { count: number };

  if (srvCount.count === 0) {
    const services = [
      {
        slug: "approvisionnement-bureaux-institutions",
        categoryKey: "supply_procurement",
        activitySlug: "fournitures-commerce",
        interventionMode: "direct_supply",
        sortOrder: 1,
        titleFr: "Approvisionnement en fournitures et consommables de bureau",
        titleEn: "Office supplies and consumables procurement",
        descriptionFr:
          "Fourniture régulière ou ponctuelle de papeterie, ramettes de papier, cartouches, classeurs et petits équipements pour le fonctionnement quotidien des bureaux.",
        descriptionEn:
          "Regular or one-off supply of stationery, paper reams, cartridges, binders, and small office equipment for daily operations.",
        needAddressedFr:
          "Éviter les ruptures de stock et centraliser les achats de bureau auprès d'un interlocuteur unique.",
        needAddressedEn:
          "Prevent stockouts and centralize office purchasing with a single reliable point of contact.",
        itemsConcernedFr: [
          "Papier et ramettes",
          "Consommables d'impression",
          "Fournitures administratives",
          "Mobilier de bureau",
        ],
        itemsConcernedEn: [
          "Paper and reams",
          "Printing consumables",
          "Administrative supplies",
          "Office furniture",
        ],
      },
      {
        slug: "recherche-produits-specifiques-sur-demande",
        categoryKey: "specific_sourcing",
        activitySlug: "fournitures-commerce",
        interventionMode: "partner_service",
        sortOrder: 2,
        titleFr: "Recherche et sourcing de produits spécifiques hors catalogue",
        titleEn: "Sourcing of specific off-catalog products",
        descriptionFr:
          "Identification de fournisseurs fiables, comparaison des devis, vérification de la qualité et des délais pour tout produit non disponible immédiatement.",
        descriptionEn:
          "Identification of reliable suppliers, quote comparison, quality and lead-time verification for any product not immediately in stock.",
        needAddressedFr:
          "Trouver des équipements ou articles rares, techniques ou spécifiques sans mobiliser vos équipes internes.",
        needAddressedEn:
          "Find rare, technical, or specific equipment without burdening your internal teams.",
        itemsConcernedFr: [
          "Équipements professionnels spécialisés",
          "Articles sur cahier des charges",
          "Lots multi-références",
        ],
        itemsConcernedEn: [
          "Specialized professional equipment",
          "Specification-based items",
          "Multi-item batches",
        ],
      },
      {
        slug: "fourniture-materiel-informatique-reseau",
        categoryKey: "it_hardware",
        activitySlug: "technologie-numerique",
        interventionMode: "direct_supply",
        sortOrder: 3,
        titleFr: "Fourniture de matériel informatique et équipements réseau",
        titleEn: "IT hardware and networking equipment supply",
        descriptionFr:
          "Sélection et livraison d'ordinateurs, imprimantes, onduleurs, routeurs, commutateurs et accessoires informatiques adaptés à vos usages professionnels.",
        descriptionEn:
          "Selection and delivery of computers, printers, UPS units, routers, switches, and IT accessories tailored to your professional needs.",
        needAddressedFr:
          "Équiper des postes de travail et infrastructures réseau avec du matériel fiable et adapté au budget.",
        needAddressedEn:
          "Equip workstations and network infrastructures with reliable, budget-aligned hardware.",
        itemsConcernedFr: [
          "Ordinateurs portables et fixes",
          "Imprimantes et scanners",
          "Matériel réseau et câblage",
          "Accessoires et périphériques",
        ],
        itemsConcernedEn: [
          "Laptops and desktop PCs",
          "Printers and scanners",
          "Networking hardware and cabling",
          "Accessories and peripherals",
        ],
      },
      {
        slug: "installation-maintenance-assistance-technique",
        categoryKey: "installation_maintenance",
        activitySlug: "technologie-numerique",
        interventionMode: "direct_service",
        sortOrder: 4,
        titleFr: "Installation de postes, maintenance et assistance informatique",
        titleEn: "Workstation setup, maintenance, and IT support",
        descriptionFr:
          "Mise en service d'équipements bureautiques, maintenance préventive et corrective courante, et mobilisation de partenaires spécialisés pour les architectures complexes.",
        descriptionEn:
          "Commissioning of office IT equipment, routine preventive and corrective maintenance, and mobilization of specialized partners for complex setups.",
        needAddressedFr:
          "Assurer la continuité d'activité de vos équipements informatiques avec un accompagnement réactif.",
        needAddressedEn:
          "Ensure business continuity for your IT equipment with responsive support.",
        itemsConcernedFr: [
          "Configuration de postes de travail",
          "Installation d'imprimantes et périphériques",
          "Maintenance informatique de premier niveau",
        ],
        itemsConcernedEn: [
          "Workstation configuration",
          "Printer and peripheral setup",
          "First-level IT maintenance",
        ],
      },
      {
        slug: "organisation-livraison-distribution",
        categoryKey: "delivery_distribution",
        activitySlug: "logistique-services",
        interventionMode: "direct_service",
        sortOrder: 5,
        titleFr: "Organisation de livraisons et distribution multi-sites",
        titleEn: "Delivery organization and multi-site distribution",
        descriptionFr:
          "Planification, regroupement des commandes et acheminement sécurisé des fournitures et équipements vers vos bureaux, agences ou zones d'intervention.",
        descriptionEn:
          "Planning, order consolidation, and secure delivery of supplies and equipment to your offices, branches, or project sites.",
        needAddressedFr:
          "Recevoir vos commandes dans les délais convenus avec un suivi clair jusqu'à la réception.",
        needAddressedEn:
          "Receive your orders on schedule with clear tracking through final handover.",
        itemsConcernedFr: [
          "Livraisons urbaines et régionales",
          "Distribution de lots pour ONG et institutions",
          "Réception et contrôle de conformité",
        ],
        itemsConcernedEn: [
          "Urban and regional deliveries",
          "Batch distribution for NGOs and institutions",
          "Receipt and conformity checks",
        ],
      },
      {
        slug: "coordination-prestations-sous-traitance",
        categoryKey: "service_coordination",
        activitySlug: "logistique-services",
        interventionMode: "partner_service",
        sortOrder: 6,
        titleFr: "Coordination de prestations de services et sous-traitance",
        titleEn: "Service and subcontracting coordination",
        descriptionFr:
          "Organisation, planification et suivi qualité de prestations confiées à des partenaires qualifiés, avec un point de contact unique pour le client.",
        descriptionEn:
          "Organization, scheduling, and quality follow-up of services entrusted to qualified partners, with a single point of contact for the client.",
        needAddressedFr:
          "Déléguer la gestion opérationnelle de plusieurs prestataires tout en gardant la maîtrise des délais et de la qualité.",
        needAddressedEn:
          "Delegate operational management of multiple providers while maintaining control over timelines and quality.",
        itemsConcernedFr: [
          "Suivi de sous-traitance",
          "Contrôle de réalisation",
          "Reporting au client",
        ],
        itemsConcernedEn: [
          "Subcontracting supervision",
          "Execution verification",
          "Client reporting",
        ],
      },
      {
        slug: "recherche-prestataires-specialises",
        categoryKey: "specialized_providers",
        activitySlug: "projets-solutions",
        interventionMode: "partner_service",
        sortOrder: 7,
        titleFr: "Recherche et sélection de prestataires spécialisés",
        titleEn: "Sourcing and selection of specialized providers",
        descriptionFr:
          "Identification de professionnels et d'entreprises spécialisées selon votre besoin technique, mise en concurrence transparente et présentation des meilleures options.",
        descriptionEn:
          "Identification of specialized professionals and companies based on your technical need, transparent benchmarking, and presentation of the best options.",
        needAddressedFr:
          "Accéder rapidement à des compétences spécialisées vérifiées sans perdre de temps en prospection.",
        needAddressedEn:
          "Quickly access vetted specialized expertise without spending time prospecting.",
        itemsConcernedFr: [
          "Analyse comparative des offres",
          "Vérification des capacités d'intervention",
          "Recommandation argumentée",
        ],
        itemsConcernedEn: [
          "Comparative offer analysis",
          "Capability verification",
          "Reasoned recommendation",
        ],
      },
      {
        slug: "accompagnement-coordination-projets",
        categoryKey: "project_support",
        activitySlug: "projets-solutions",
        interventionMode: "partner_service",
        sortOrder: 8,
        titleFr: "Accompagnement et coordination de projets sur mesure",
        titleEn: "Tailored project support and coordination",
        descriptionFr:
          "Prise en charge globale d'un besoin complexe : cadrage, sourcing multi-fournisseurs, coordination des intervenants, installation et suivi jusqu'à la mise en service.",
        descriptionEn:
          "End-to-end handling of a complex need: scoping, multi-supplier sourcing, stakeholder coordination, installation, and follow-up through commissioning.",
        needAddressedFr:
          "Mener à bien des projets transversaux nécessitant à la fois équipements, logistique et interventions techniques.",
        needAddressedEn:
          "Successfully deliver cross-functional projects requiring equipment, logistics, and technical interventions.",
        itemsConcernedFr: [
          "Cadrage du besoin et budget",
          "Pilotage multi-prestataires",
          "Suivi de mise en service",
        ],
        itemsConcernedEn: [
          "Need and budget scoping",
          "Multi-provider steering",
          "Commissioning follow-up",
        ],
      },
    ];

    const insertSrv = db.prepare(
      `INSERT OR IGNORE INTO services (
        id, slug, category_key, activity_slug, intervention_mode, image_url,
        is_published, is_archived, sort_order, title_fr, title_en,
        description_fr, description_en, need_addressed_fr, need_addressed_en,
        items_concerned_fr, items_concerned_en, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, '', 1, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    for (const s of services) {
      insertSrv.run(
        crypto.randomUUID(),
        s.slug,
        s.categoryKey,
        s.activitySlug,
        s.interventionMode,
        s.sortOrder,
        s.titleFr,
        s.titleEn,
        s.descriptionFr,
        s.descriptionEn,
        s.needAddressedFr,
        s.needAddressedEn,
        JSON.stringify(s.itemsConcernedFr),
        JSON.stringify(s.itemsConcernedEn),
        now,
        now
      );
    }
  }

  // 5. Seed product categories (non-ecommerce showcase) if empty
  const prodCount = db
    .prepare("SELECT COUNT(*) as count FROM product_categories")
    .get() as { count: number };

  if (prodCount.count === 0) {
    const categories = [
      {
        activitySlug: "fournitures-commerce",
        sortOrder: 1,
        nameFr: "Fournitures de bureau & Papeterie",
        nameEn: "Office Supplies & Stationery",
        descriptionFr:
          "Consommables administratifs, papier, classement et fournitures courantes pour entreprises et institutions.",
        descriptionEn:
          "Administrative consumables, paper, filing, and everyday supplies for businesses and institutions.",
        examplesFr: ["Ramettes de papier A4/A3", "Classeurs et chemises", "Stylos, marqueurs et blocs"],
        examplesEn: ["A4/A3 paper reams", "Binders and folders", "Pens, markers, and notepads"],
      },
      {
        activitySlug: "technologie-numerique",
        sortOrder: 2,
        nameFr: "Matériel informatique & Réseau",
        nameEn: "IT Hardware & Networking",
        descriptionFr:
          "Postes de travail, périphériques d'impression, équipements réseau et accessoires professionnels.",
        descriptionEn:
          "Workstations, printing peripherals, network equipment, and professional accessories.",
        examplesFr: ["Ordinateurs portables et de bureau", "Imprimantes et consommables", "Routeurs, switches et onduleurs"],
        examplesEn: ["Laptops and desktop computers", "Printers and consumables", "Routers, switches, and UPS"],
      },
      {
        activitySlug: "fournitures-commerce",
        sortOrder: 3,
        nameFr: "Mobilier & Équipements professionnels",
        nameEn: "Furniture & Professional Equipment",
        descriptionFr:
          "Aménagement d'espaces de travail et fourniture d'équipements adaptés aux besoins des organisations.",
        descriptionEn:
          "Workspace furnishing and equipment supply tailored to organizational needs.",
        examplesFr: ["Bureaux et fauteuils ergonomiques", "Armoires de rangement", "Équipements de salle de réunion"],
        examplesEn: ["Desks and ergonomic chairs", "Storage cabinets", "Meeting room equipment"],
      },
      {
        activitySlug: "projets-solutions",
        sortOrder: 4,
        nameFr: "Approvisionnement spécifique sur demande",
        nameEn: "Custom Procurement on Demand",
        descriptionFr:
          "Recherche ciblée de produits hors catalogue selon les spécifications exprimées par le client.",
        descriptionEn:
          "Targeted sourcing of off-catalog products according to client specifications.",
        examplesFr: ["Lots de dotation pour ONG", "Équipements techniques spécifiques", "Commandes institutionnelles"],
        examplesEn: ["NGO endowment kits", "Specific technical equipment", "Institutional orders"],
      },
      {
        activitySlug: "fournitures-commerce",
        sortOrder: 5,
        nameFr: "Équipements & Matériels de construction",
        nameEn: "Construction Equipment & Materials",
        descriptionFr:
          "Fourniture et approvisionnement en matériels de construction, outillage professionnel et équipements de protection pour chantiers et infrastructures.",
        descriptionEn:
          "Supply and procurement of construction materials, professional tools, and protective gear for job sites and infrastructure.",
        examplesFr: ["Matériaux de construction et quincaillerie", "Outillage et équipements de chantier", "Équipements de protection individuelle (EPI)"],
        examplesEn: ["Building materials and hardware", "Site tools and equipment", "Personal protective equipment (PPE)"],
      },
    ];

    const insertProd = db.prepare(
      `INSERT OR IGNORE INTO product_categories (
        id, activity_slug, image_url, sort_order, is_active,
        name_fr, name_en, description_fr, description_en,
        examples_fr, examples_en, updated_at
      ) VALUES (?, ?, '', ?, 1, ?, ?, ?, ?, ?, ?, ?)`
    );

    for (const c of categories) {
      insertProd.run(
        crypto.randomUUID(),
        c.activitySlug,
        c.sortOrder,
        c.nameFr,
        c.nameEn,
        c.descriptionFr,
        c.descriptionEn,
        JSON.stringify(c.examplesFr),
        JSON.stringify(c.examplesEn),
        now
      );
    }
  }

  globalForSeed.__jcgSeedDone = true;
}
