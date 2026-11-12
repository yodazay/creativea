import { creators, workItems, giftingOpportunities, pathContent } from './data.js';

const STORAGE = {
  theme: 'talentTheme',
  locale: 'talentLocale',
  saved: 'talentSaved',
  brief: 'talentBriefDraft',
  briefs: 'talentCampaignBriefs',
  applications: 'talentCreatorApplications',
  gifting: 'talentGiftingApplications'
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const safeRead = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
};
const safeWrite = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { showToast('This browser could not save the change. Check its storage settings.'); return false; }
};
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const creatorById = id => creators.find(item => item.id === Number(id));
const creatorBySlug = slug => creators.find(item => item.slug === slug);
const siteAsset = path => new URL(path, import.meta.url).pathname;
const creatorVisuals = { Fashion: siteAsset('./assets/coast.jpg'), Lifestyle: siteAsset('./assets/city-run.jpg'), Beauty: siteAsset('./assets/matcha.jpg'), Food: siteAsset('./assets/healthy-bowl.jpg'), Travel: siteAsset('./assets/coast.jpg'), Fitness: siteAsset('./assets/pilates.jpg') };
const creatorVisual = creator => creatorVisuals[creator.category] || '';
const formatFollowers = value => value >= 100000 ? `${Math.round(value / 1000)}K` : value >= 1000 ? `${(value / 1000).toFixed(1)}K` : String(value);
const formatPrice = value => new Intl.NumberFormat(locale === 'ar' ? 'ar-TN' : locale === 'fr' ? 'fr-TN' : 'en-TN', { maximumFractionDigits: 0 }).format(value);
const siteBasePath = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const routePaths = { home: '/', discover: '/discover', brands: '/brands', creators: '/creators', gifting: '/gifting', how: '/how-it-works', faq: '/faq', about: '/about', contact: '/contact' };
const pagePaths = Object.fromEntries(Object.entries(routePaths).map(([page, route]) => [
  page,
  route === '/' ? `${siteBasePath}/` || '/' : `${siteBasePath}${route}/`
]));

function renderPage(page, hash = '') {
  const activePage = pagePaths[page] ? page : 'home';
  $$('[data-page]').forEach(section => { section.hidden = section.dataset.page !== activePage; });
  $$('#primaryNav [data-page-route]').forEach(link => {
    if (link.dataset.pageRoute === activePage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.documentElement.classList.add('page-routing-ready');
  if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
  else window.scrollTo(0, 0);
}

function navigateToPage(page, hash = '') {
  const activePage = pagePaths[page] ? page : 'home';
  const url = new URL(location.href);
  url.pathname = pagePaths[activePage];
  url.hash = hash;
  history.pushState({}, '', url);
  renderPage(activePage, hash);
}

function pageFromLocation() {
  const currentPath = location.pathname.startsWith(siteBasePath) ? location.pathname.slice(siteBasePath.length) : location.pathname;
  const pathname = currentPath.replace(/\/$/, '') || '/';
  return Object.entries(routePaths).find(([, route]) => route === pathname)?.[0] || 'home';
}

function applyPageBasePath() {
  $$('a[data-page-route]').forEach(link => {
    const route = pagePaths[link.dataset.pageRoute];
    if (route) link.setAttribute('href', `${route}${link.hash}`);
  });
}

const translations = {
  en: {
    skip: 'Skip to content', navDiscover: 'Discover', navBrands: 'For brands', navCreators: 'For creators', navGifting: 'Gifting', navHow: 'How it works',
    shortlist: 'Shortlist', startCampaign: 'Start a campaign', heroEyebrow: "Tunisia's creator network", heroTitle: 'Find creators who <em>move</em> people.',
    heroLede: 'Meet the voices shaping culture in Tunisia. Discover creators by city, community and content style, then turn the right match into a real collaboration.',
    exploreCreators: 'Explore creators', imBrand: "I'm a brand", sceneFinderToggle: 'Find my scene', sceneFinderKicker: 'A GOOD PLACE TO START', sceneFinderTitle: 'What kind of story are you here to tell?', sceneFinderLede: 'Pick a scene. We’ll find a creator whose world fits.', sceneCourt: 'Court time', sceneMatcha: 'Matcha break', sceneCoast: 'Coastal reset', sceneResultKicker: 'A SAMPLE CREATOR FOR THIS SCENE', sceneVisualNote: 'EDITORIAL VISUAL · NOT A CREATOR PORTRAIT', heroFootnote: 'A focused network for brands, agencies and independent creators.', demoLabel: 'DEMO ENVIRONMENT',
    demoNotice: 'Creator profiles, audience figures, rates and portfolio concepts on this preview are illustrative. No live partnerships or verification claims are being made.',
    howDemo: 'How we handle trust', workEyebrow: 'Beyond the follower count', workTitle: 'Start with the <i>work.</i>',
    workLede: "A creator's point of view is the real introduction. Explore sample portfolio directions and the stories they could tell.", browseProfiles: 'Browse creator profiles',
    workDisclaimer: 'Portfolio tiles are fictional concept work created to demonstrate the product experience.', directoryEyebrow: 'Find the right fit', directoryTitle: 'Meet your next <i>creator.</i>',
    directoryLede: 'Explore the sample creator index. Filter by location, category, platform and audience.', discoverHeroTitle: 'Find creators to <i>make things move.</i>', discoverHeroLede: 'Browse standout voices in style, sport, food and city life.', featuredCreators: 'Creators with a point of view', showAllCreators: 'Show all creators', viewProfile: 'View profile', inviteCreator: 'Start a brief', sampleProfiles: 'sample profiles in this preview', directoryTools: 'DIRECTORY TOOLS', refine: 'Refine your search', reset: 'Reset',
    city: 'City', allCities: 'All Tunisia', category: 'Category', allCategories: 'All categories', platform: 'Platform', allPlatforms: 'All platforms', audienceSize: 'Audience size', anySize: 'Any size', language: 'Language', anyLanguage: 'Any language',
    openToGifting: 'Open to gifting', filterUrlNote: 'Your filters are reflected in the page URL, so you can share a search.', searchCreators: 'Search creators', searchPlaceholder: 'Search by name, city or style…', sortBy: 'Sort by', recommended: 'Recommended', mostFollowers: 'Most followers', engagement: 'Engagement', priceLowHigh: 'Price: low to high', sampleOnly: 'Sample data only',
    loadMore: 'Load more creators', directoryFooter: "Can't find the right profile? Tell us what you need and we'll help shape the shortlist.", sendBrief: 'Send a campaign brief', howEyebrow: 'A clearer way to collaborate', howTitle: 'From first idea to <i>final post.</i>', howLede: 'A thoughtful process for both sides. No endless back-and-forth to get started.',
    forBrands: 'For brands', forCreators: 'For creators', brandEyebrow: 'FOR BRANDS & AGENCIES', brandTitle: 'Good work starts with a <i>good match.</i>',
    brandLede: 'Brief a campaign, compare relevant creators and keep the conversation organised. Start with a focused shortlist or ask for a managed recommendation.',
    brandPoint1: 'Discover by audience, city and content category', brandPoint2: 'Review portfolio concepts and indicative packages', brandPoint3: 'Send one structured brief instead of scattered DMs', startBrief: 'Start your campaign brief', noCommitment: 'No commitment at this stage. Brief submissions stay in this demo browser.',
    creatorEyebrow: 'FOR CREATORS', creatorTitle: 'Turn your audience into <i>opportunity.</i>', creatorLede: 'Build a profile that gives brands more than a follower count. Show your work, explain your style and make it easier for the right partnerships to find you.',
    creatorBenefit1: 'A shareable portfolio for your best work', creatorBenefit2: 'A clear space for your services and rates', creatorBenefit3: 'Relevant paid and gifting opportunities', applyToJoin: 'Apply to join', creatorApplyNote: 'Applications in this preview are saved locally and are not reviewed by a live team.',
    giftingEyebrow: 'A different kind of first hello', giftingTitle: 'Good things are <i>worth sharing.</i>', giftingLede: 'A gifting board for product, place and experience collaborations. These sample offers illustrate how opportunities could work.',
    createGifting: 'Create a gifting campaign', giftingDisclaimer: 'All opportunities below are demo concepts, not live offers from real businesses.', pricingEyebrow: 'Simple starting point', pricingTitle: 'Browse freely.<br><i>Build with intent.</i>',
    pricingLede: 'The business model is still being shaped. Here is a proposed structure, with no invented prices or commitments.', talkPricing: 'Talk through your needs', freeToBrowse: 'Free to browse', pricingToConfirm: 'Pricing to be confirmed', customScope: 'Scoped to each campaign',
    pricingDisclaimer: 'Proposal only. Plans, fees, invoicing, VAT treatment and payment terms are not final and will be confirmed before launch.', trustEyebrow: 'Trust is earned, not designed', trustTitle: 'Clear signals.<br><i>Honest context.</i>',
    trustLede: 'A polished profile is not proof on its own. A real marketplace needs transparent sources, clear permissions and a process for resolving issues.',
    trustOneTitle: 'Verification has levels', trustOneText: 'Identity, account ownership and audience review are different checks. Each should be explained separately.',
    trustTwoTitle: 'Metrics need a source', trustTwoText: 'Creator-reported figures must be labelled. Connected-account data should show when it was last refreshed.',
    trustThreeTitle: 'Work needs permission', trustThreeText: 'Portfolio content should be uploaded by its owner or displayed with the required brand and creator permissions.',
    faqEyebrow: 'The useful details', faqTitle: 'A few things<br><i>worth knowing.</i>', faqLede: 'The questions brands and creators usually ask before starting.', contactUs: 'Contact the team',
    faq1q: 'Are these real creator profiles?', faq1a: 'No. The names, handles, figures, rates and portfolio concepts in this preview are illustrative demo data. They must be replaced with creator-submitted information and permissioned work before launch.',
    faq2q: 'Does talent.tn take a commission?', faq2a: 'The commercial model has not been finalised. Subscription, managed-service and commission options need to be tested against local buying behaviour and payment constraints.',
    faq3q: 'How are creator metrics checked?', faq3a: 'The intended product distinguishes creator-reported data from connected-account data. No API connection or independent audience verification is active in this static preview.',
    faq4q: 'Can a creator choose which information is public?', faq4a: 'The production product should let creators control profile visibility, rate visibility and contact privacy. This preview contains no real account or privacy controls.',
    faq5q: 'How do campaign requests work here?', faq5a: "The brief wizard demonstrates the intended flow. Submissions are stored only in this browser's local storage and are not delivered to a team or CRM.",
    faq6q: 'Can I use WhatsApp to discuss a campaign?', faq6a: 'WhatsApp is planned as a first-class contact option. A real business number and WhatsApp Business integration must be configured before the contact handoff can go live.',
    contactEyebrow: "LET'S MAKE THE RIGHT INTRODUCTION", contactTitle: 'Have a brief in mind?', contactLede: "Tell us what you're working on. Start with a few details and shape the rest as you go.",
    contactSetup: 'Contact details shown are launch placeholders and must be confirmed.', footerTagline: 'Built for Tunisia. Made for meaningful collaborations.', discover: 'Discover', workShowcase: 'Work showcase', overview: 'Overview', pricing: 'Pricing', joinNetwork: 'Join the network', trustSafety: 'Trust & safety', faq: 'FAQ', company: 'Company', contact: 'Contact', about: 'About', legal: 'Legal', footerMade: 'Made in Tunisia, with care.', legalNote: 'Legal pages and policies require review before launch.', compareSelected: 'creators selected to compare', clear: 'Clear', compare: 'Compare', creatorProfile: 'CREATOR PROFILE', yourSelection: 'YOUR SELECTION', sideBySide: 'SIDE BY SIDE', compareCreators: 'Compare creators', savedBrief: 'You have a saved brief in progress.', resume: 'Resume'
  },
  fr: {
    skip: 'Aller au contenu', navDiscover: 'Découvrir', navBrands: 'Pour les marques', navCreators: 'Pour les créateurs', navGifting: 'Cadeaux', navHow: 'Comment ça marche', shortlist: 'Sélection', startCampaign: 'Lancer une campagne',
    heroEyebrow: 'Le réseau des créateurs en Tunisie', heroTitle: 'Trouvez les créateurs qui <em>font bouger</em> les choses.', heroLede: 'Rencontrez les voix qui façonnent la culture en Tunisie. Découvrez les créateurs par ville, communauté et style de contenu, puis transformez la bonne rencontre en collaboration.',
    exploreCreators: 'Explorer les créateurs', imBrand: 'Je représente une marque', sceneFinderToggle: 'Trouver mon univers', sceneFinderKicker: 'UN BON POINT DE DÉPART', sceneFinderTitle: 'Quelle histoire voulez-vous raconter ?', sceneFinderLede: 'Choisissez une ambiance. Nous trouverons un créateur qui vous correspond.', sceneCourt: 'Sur le court', sceneMatcha: 'Pause matcha', sceneCoast: 'Escapade en bord de mer', sceneResultKicker: 'UN CRÉATEUR DE DÉMO POUR CETTE AMBIANCE', sceneVisualNote: 'VISUEL ÉDITORIAL · PAS UN PORTRAIT', heroFootnote: 'Un réseau dédié aux marques, agences et créateurs indépendants.', demoLabel: 'ENVIRONNEMENT DE DÉMO', demoNotice: 'Les profils, audiences, tarifs et portfolios présentés ici sont fictifs. Aucune collaboration ni vérification réelle n’est revendiquée.', howDemo: 'Notre approche de la confiance',
    workEyebrow: 'Au-delà du nombre d’abonnés', workTitle: 'Commençons par le <i>travail.</i>', workLede: 'Le regard d’un créateur est sa meilleure présentation. Découvrez des exemples de portfolios et les histoires qu’ils pourraient raconter.', browseProfiles: 'Voir les profils', workDisclaimer: 'Ces visuels sont des concepts fictifs créés pour illustrer le produit.',
    directoryEyebrow: 'Trouver le bon profil', directoryTitle: 'Rencontrez votre prochain <i>créateur.</i>', directoryLede: 'Explorez notre index de démonstration. Filtrez par ville, catégorie, plateforme et audience.', discoverHeroTitle: 'Trouvez des créateurs pour <i>faire bouger les idées.</i>', discoverHeroLede: 'Découvrez des voix inspirantes dans le style, le sport, la cuisine et la vie urbaine.', featuredCreators: 'Créateurs à découvrir', showAllCreators: 'Voir tous les créateurs', viewProfile: 'Voir le profil', inviteCreator: 'Préparer un brief', sampleProfiles: 'profils de démonstration', directoryTools: 'OUTILS DE RECHERCHE', refine: 'Affiner la recherche', reset: 'Réinitialiser', city: 'Ville', allCities: 'Toute la Tunisie', category: 'Catégorie', allCategories: 'Toutes les catégories', platform: 'Plateforme', allPlatforms: 'Toutes les plateformes', audienceSize: 'Taille de l’audience', anySize: 'Toutes tailles', language: 'Langue', anyLanguage: 'Toutes les langues', openToGifting: 'Ouvert aux collaborations cadeau', filterUrlNote: 'Les filtres apparaissent dans l’URL pour partager votre recherche.', searchCreators: 'Rechercher des créateurs', searchPlaceholder: 'Nom, ville ou univers…', sortBy: 'Trier par', recommended: 'Recommandés', mostFollowers: 'Plus d’abonnés', engagement: 'Engagement', priceLowHigh: 'Prix croissant', sampleOnly: 'Données fictives', loadMore: 'Voir plus de créateurs', directoryFooter: 'Vous ne trouvez pas le bon profil ? Décrivez votre besoin pour préparer une sélection.', sendBrief: 'Envoyer un brief',
    howEyebrow: 'Une collaboration plus claire', howTitle: 'De la première idée à la <i>publication.</i>', howLede: 'Un parcours réfléchi pour les deux parties, sans échanges interminables pour commencer.', forBrands: 'Pour les marques', forCreators: 'Pour les créateurs', brandEyebrow: 'POUR LES MARQUES ET LES AGENCES', brandTitle: 'Un bon projet commence par la <i>bonne rencontre.</i>', brandLede: 'Présentez votre campagne, comparez les profils pertinents et gardez les échanges organisés. Commencez par une sélection ou demandez un accompagnement.', brandPoint1: 'Rechercher par audience, ville et catégorie', brandPoint2: 'Consulter les portfolios et tarifs indicatifs', brandPoint3: 'Envoyer un brief structuré plutôt que des messages dispersés', startBrief: 'Préparer un brief', noCommitment: 'Sans engagement. Les briefs restent enregistrés dans ce navigateur de démonstration.',
    creatorEyebrow: 'POUR LES CRÉATEURS', creatorTitle: 'Transformez votre audience en <i>opportunités.</i>', creatorLede: 'Présentez aux marques bien plus qu’un nombre d’abonnés. Montrez votre travail, votre style et facilitez les bonnes collaborations.', creatorBenefit1: 'Un portfolio partageable', creatorBenefit2: 'Un espace clair pour vos services et tarifs', creatorBenefit3: 'Des opportunités rémunérées et de gifting', applyToJoin: 'Candidater', creatorApplyNote: 'Les candidatures sont enregistrées localement et ne sont pas examinées par une équipe.',
    giftingEyebrow: 'Une première rencontre différente', giftingTitle: 'Les belles choses se <i>partagent.</i>', giftingLede: 'Un espace dédié aux produits, lieux et expériences. Ces offres illustrent le fonctionnement envisagé.', createGifting: 'Créer une campagne gifting', giftingDisclaimer: 'Toutes les opportunités présentées sont fictives et ne constituent pas des offres réelles.', pricingEyebrow: 'Un point de départ simple', pricingTitle: 'Explorez librement.<br><i>Construisez avec intention.</i>', pricingLede: 'Le modèle économique reste à définir. Voici une structure envisagée, sans prix ni engagement inventé.', talkPricing: 'Parler de vos besoins', freeToBrowse: 'Consultation gratuite', pricingToConfirm: 'Tarifs à confirmer', customScope: 'Selon chaque campagne', pricingDisclaimer: 'Proposition uniquement. Les offres, frais, facturation, TVA et modalités de paiement restent à confirmer avant le lancement.',
    trustEyebrow: 'La confiance se mérite', trustTitle: 'Des signaux clairs.<br><i>Un contexte honnête.</i>', trustLede: 'Un profil soigné ne suffit pas à prouver sa fiabilité. Une vraie plateforme doit expliquer les sources, les autorisations et la gestion des litiges.', trustOneTitle: 'La vérification a plusieurs niveaux', trustOneText: 'Identité, propriété du compte et analyse de l’audience sont des contrôles différents.', trustTwoTitle: 'Chaque statistique a une source', trustTwoText: 'Les chiffres déclarés par le créateur doivent être signalés. Les données connectées doivent afficher leur date de mise à jour.', trustThreeTitle: 'Les contenus nécessitent une autorisation', trustThreeText: 'Les portfolios doivent être publiés par leur propriétaire ou avec les autorisations nécessaires.',
    faqEyebrow: 'Les détails utiles', faqTitle: 'Quelques réponses<br><i>utiles.</i>', faqLede: 'Les questions fréquentes des marques et des créateurs.', contactUs: 'Contacter l’équipe', faq1q: 'Ces profils sont-ils réels ?', faq1a: 'Non. Les noms, comptes, chiffres, tarifs et portfolios de cette démonstration sont fictifs. Ils devront être remplacés par des informations fournies par les créateurs et des contenus autorisés.', faq2q: 'talent.tn prélève-t-elle une commission ?', faq2a: 'Le modèle commercial n’est pas finalisé. Abonnement, accompagnement et commission doivent être évalués selon les usages et contraintes de paiement en Tunisie.', faq3q: 'Comment les statistiques sont-elles vérifiées ?', faq3a: 'Le produit devra distinguer les données déclarées par le créateur des données issues de comptes connectés. Aucune connexion API ni vérification indépendante n’est active dans cette démo.', faq4q: 'Un créateur peut-il choisir les informations publiques ?', faq4a: 'La version finale devra permettre de contrôler la visibilité du profil, des tarifs et des coordonnées. Ces contrôles ne sont pas actifs ici.', faq5q: 'Que deviennent les demandes de campagne ?', faq5a: 'Le formulaire illustre le parcours prévu. Les demandes restent dans le stockage local de ce navigateur et ne sont envoyées à aucune équipe ni aucun CRM.', faq6q: 'Peut-on discuter d’une campagne sur WhatsApp ?', faq6a: 'WhatsApp est prévu comme canal de contact. Un numéro professionnel et une intégration WhatsApp Business doivent être configurés avant son activation.', contactEyebrow: 'FAISONS LA BONNE RENCONTRE', contactTitle: 'Vous avez une idée de campagne ?', contactLede: 'Présentez votre projet. Commencez par quelques détails et complétez le brief au fur et à mesure.', contactSetup: 'Les coordonnées affichées sont provisoires et doivent être confirmées.', footerTagline: 'Pensé pour la Tunisie. Fait pour des collaborations utiles.', discover: 'Découvrir', workShowcase: 'Portfolio', overview: 'Présentation', pricing: 'Tarifs', joinNetwork: 'Rejoindre le réseau', trustSafety: 'Confiance et sécurité', faq: 'FAQ', company: 'Entreprise', contact: 'Contact', about: 'À propos', legal: 'Mentions légales', footerMade: 'Créé en Tunisie, avec soin.', legalNote: 'Les pages juridiques et politiques doivent être relues avant lancement.', compareSelected: 'créateurs sélectionnés', clear: 'Effacer', compare: 'Comparer', creatorProfile: 'PROFIL CRÉATEUR', yourSelection: 'VOTRE SÉLECTION', sideBySide: 'COMPARAISON', compareCreators: 'Comparer les créateurs', savedBrief: 'Vous avez un brief enregistré en cours.', resume: 'Reprendre'
  },
  ar: {
    skip: 'انتقل إلى المحتوى', navDiscover: 'اكتشف', navBrands: 'للشركات', navCreators: 'لصنّاع المحتوى', navGifting: 'فرص الهدايا', navHow: 'كيف تعمل المنصة', shortlist: 'القائمة المختصرة', startCampaign: 'ابدأ حملة',
    heroEyebrow: 'شبكة صنّاع المحتوى في تونس', heroTitle: 'اكتشف صنّاع المحتوى الذين <em>يتركون أثراً.</em>', heroLede: 'تعرّف على الأصوات التي تساهم في تشكيل الثقافة في تونس. اكتشف صنّاع المحتوى حسب المدينة والمجتمع وأسلوب المحتوى، ثم حوّل الاختيار المناسب إلى تعاون حقيقي.',
    exploreCreators: 'استكشف صنّاع المحتوى', imBrand: 'أنا أمثّل علامة تجارية', sceneFinderToggle: 'اكتشف أجوائي', sceneFinderKicker: 'بداية موفقة', sceneFinderTitle: 'ما القصة التي تريد أن ترويها؟', sceneFinderLede: 'اختر أجواءك وسنقترح صانع محتوى يناسبها.', sceneCourt: 'وقت اللعب', sceneMatcha: 'استراحة ماتشا', sceneCoast: 'استراحة على الساحل', sceneResultKicker: 'صانع محتوى تجريبي يناسب هذه الأجواء', sceneVisualNote: 'صورة تحريرية · ليست صورة صانع المحتوى', heroFootnote: 'شبكة تجمع العلامات التجارية والوكالات وصنّاع المحتوى المستقلين.', demoLabel: 'نسخة تجريبية', demoNotice: 'الملفات والأرقام والأسعار وأعمال المحافظ المعروضة هنا أمثلة توضيحية. لا ندّعي وجود شراكات أو عمليات تحقق فعلية.', howDemo: 'كيف نتعامل مع الثقة',
    workEyebrow: 'ما وراء عدد المتابعين', workTitle: 'لنبدأ <i>بالأعمال.</i>', workLede: 'أسلوب صانع المحتوى هو أفضل مقدمة له. استكشف نماذج توضيحية للأعمال والقصص التي يمكن تقديمها.', browseProfiles: 'تصفّح الملفات', workDisclaimer: 'هذه الأعمال نماذج خيالية أُنشئت لتوضيح تجربة المنصة.',
    directoryEyebrow: 'اعثر على الاختيار المناسب', directoryTitle: 'تعرّف على <i>صانع المحتوى القادم.</i>', directoryLede: 'استكشف دليل الحسابات التجريبية وصفِّ النتائج حسب المدينة والفئة والمنصة والجمهور.', discoverHeroTitle: 'اعثر على صنّاع محتوى <i>يصنعون الأثر.</i>', discoverHeroLede: 'اكتشف أصواتاً مميزة في الأسلوب والرياضة والطعام والحياة الحضرية.', featuredCreators: 'صنّاع محتوى مميزون', showAllCreators: 'عرض الجميع', viewProfile: 'عرض الملف', inviteCreator: 'ابدأ موجزاً', sampleProfiles: 'ملفات تجريبية في هذه النسخة', directoryTools: 'أدوات الدليل', refine: 'تصفية البحث', reset: 'إعادة ضبط', city: 'المدينة', allCities: 'كل تونس', category: 'الفئة', allCategories: 'كل الفئات', platform: 'المنصة', allPlatforms: 'كل المنصات', audienceSize: 'حجم الجمهور', anySize: 'كل الأحجام', language: 'اللغة', anyLanguage: 'كل اللغات', openToGifting: 'متاح لفرص الإهداء', filterUrlNote: 'تُحفظ عوامل التصفية في رابط الصفحة لتتمكن من مشاركة البحث.', searchCreators: 'ابحث عن صانع محتوى', searchPlaceholder: 'ابحث بالاسم أو المدينة أو الأسلوب…', sortBy: 'ترتيب حسب', recommended: 'مقترح', mostFollowers: 'الأكثر متابعة', engagement: 'التفاعل', priceLowHigh: 'السعر من الأقل', sampleOnly: 'بيانات تجريبية', loadMore: 'عرض المزيد', directoryFooter: 'لم تجد الملف المناسب؟ أخبرنا بما تحتاجه لنساعدك في إعداد قائمة مختصرة.', sendBrief: 'أرسل موجز الحملة',
    howEyebrow: 'طريقة أوضح للتعاون', howTitle: 'من الفكرة الأولى إلى <i>النشر.</i>', howLede: 'خطوات واضحة للطرفين دون مراسلات طويلة للبدء.', forBrands: 'للشركات', forCreators: 'لصنّاع المحتوى', brandEyebrow: 'للشركات والوكالات', brandTitle: 'العمل الجيد يبدأ <i>بالاختيار المناسب.</i>', brandLede: 'قدّم تفاصيل حملتك وقارن بين صنّاع المحتوى ونظّم التواصل. ابدأ بقائمة مختصرة أو اطلب ترشيحات بإدارة كاملة.', brandPoint1: 'اكتشف حسب الجمهور والمدينة وفئة المحتوى', brandPoint2: 'راجع نماذج الأعمال والباقات التقديرية', brandPoint3: 'أرسل موجزاً منظماً بدلاً من الرسائل المتفرقة', startBrief: 'ابدأ موجز حملتك', noCommitment: 'لا يوجد التزام في هذه المرحلة. تُحفظ الطلبات محلياً في هذا المتصفح التجريبي.',
    creatorEyebrow: 'لصنّاع المحتوى', creatorTitle: 'حوّل جمهورك إلى <i>فرص.</i>', creatorLede: 'أنشئ ملفاً يعرّف الشركات بأكثر من عدد المتابعين. اعرض أعمالك وأسلوبك لتسهيل الوصول إلى فرص التعاون المناسبة.', creatorBenefit1: 'محفظة أعمال قابلة للمشاركة', creatorBenefit2: 'مساحة واضحة لخدماتك وأسعارك', creatorBenefit3: 'فرص تعاون مدفوعة وفرص إهداء', applyToJoin: 'قدّم طلب الانضمام', creatorApplyNote: 'تُحفظ الطلبات في هذا المتصفح فقط ولا يراجعها فريق فعلي.',
    giftingEyebrow: 'بداية مختلفة للتعارف', giftingTitle: 'الأشياء الجميلة تستحق <i>المشاركة.</i>', giftingLede: 'مساحة لفرص المنتجات والتجارب والأماكن. توضح هذه الأمثلة كيف يمكن أن تعمل الفرص.', createGifting: 'أنشئ حملة إهداء', giftingDisclaimer: 'جميع الفرص أدناه أمثلة تجريبية وليست عروضاً حقيقية من شركات.', pricingEyebrow: 'بداية بسيطة', pricingTitle: 'استكشف بحرية.<br><i>وابنِ بهدف واضح.</i>', pricingLede: 'لا يزال نموذج العمل قيد الدراسة. هذا هيكل مقترح دون أسعار أو التزامات غير مؤكدة.', talkPricing: 'ناقش احتياجاتك', freeToBrowse: 'التصفح مجاني', pricingToConfirm: 'الأسعار قيد التحديد', customScope: 'حسب نطاق كل حملة', pricingDisclaimer: 'هذا مقترح فقط. يجب تأكيد الخطط والرسوم والفواتير والضرائب وطرق الدفع قبل الإطلاق.',
    trustEyebrow: 'الثقة تُكتسب ولا تُصمّم', trustTitle: 'مؤشرات واضحة.<br><i>ومعلومات صادقة.</i>', trustLede: 'المظهر الاحترافي وحده لا يثبت المصداقية. تحتاج المنصة إلى مصادر شفافة وأذونات واضحة وآلية لمعالجة الخلافات.', trustOneTitle: 'للتحقق مستويات مختلفة', trustOneText: 'الهوية وملكية الحساب ومراجعة الجمهور عمليات منفصلة ويجب توضيح كل منها.', trustTwoTitle: 'لكل رقم مصدر', trustTwoText: 'يجب تمييز الأرقام التي يصرّح بها صانع المحتوى عن البيانات المتصلة بالحساب مع تاريخ التحديث.', trustThreeTitle: 'عرض الأعمال يحتاج إلى إذن', trustThreeText: 'يجب رفع المحتوى من مالكه أو عرضه بعد الحصول على أذونات صانع المحتوى والعلامة التجارية.',
    faqEyebrow: 'تفاصيل مهمة', faqTitle: 'إجابات <i>يجدر معرفتها.</i>', faqLede: 'أسئلة تطرحها الشركات وصنّاع المحتوى قبل البدء.', contactUs: 'تواصل مع الفريق', faq1q: 'هل هذه ملفات حقيقية لصنّاع المحتوى؟', faq1a: 'لا. الأسماء والحسابات والأرقام والأسعار ونماذج الأعمال في هذه النسخة بيانات تجريبية. يجب استبدالها بمعلومات مقدمة من أصحابها ومحتوى مصرح بعرضه قبل الإطلاق.', faq2q: 'هل تحصل talent.tn على عمولة؟', faq2a: 'لم يُحسم النموذج التجاري بعد. يجب تقييم الاشتراك وخدمات الإدارة والعمولة وفق سلوك الشراء وقيود الدفع المحلية.', faq3q: 'كيف يتم التحقق من أرقام صانع المحتوى؟', faq3a: 'يجب أن تميز المنصة بين البيانات التي يصرّح بها صانع المحتوى والبيانات المتصلة بالحساب. لا يوجد ربط API أو تحقق مستقل في هذه النسخة.', faq4q: 'هل يمكن لصانع المحتوى التحكم في المعلومات العامة؟', faq4a: 'يجب أن تتيح النسخة النهائية التحكم في ظهور الملف والأسعار وبيانات الاتصال. هذه الضوابط غير مفعّلة هنا.', faq5q: 'ماذا يحدث لطلبات الحملات هنا؟', faq5a: 'يوضح نموذج الموجز المسار المقترح. تُحفظ الطلبات في التخزين المحلي لهذا المتصفح ولا تُرسل إلى فريق أو نظام CRM.', faq6q: 'هل يمكن مناقشة حملة عبر واتساب؟', faq6a: 'من المخطط اعتماد واتساب كقناة تواصل أساسية. يجب إعداد رقم العمل وربط WhatsApp Business قبل تفعيل التحويل.', contactEyebrow: 'لنبدأ بالتواصل المناسب', contactTitle: 'هل لديك فكرة لحملة؟', contactLede: 'أخبرنا عن مشروعك. ابدأ ببعض التفاصيل وأكمل الموجز خطوة بخطوة.', contactSetup: 'بيانات التواصل المعروضة مؤقتة ويجب تأكيدها قبل الإطلاق.', footerTagline: 'من تونس، لتعاونات ذات معنى.', discover: 'اكتشف', workShowcase: 'معرض الأعمال', overview: 'نظرة عامة', pricing: 'الأسعار', joinNetwork: 'انضم إلى الشبكة', trustSafety: 'الثقة والأمان', faq: 'الأسئلة الشائعة', company: 'الشركة', contact: 'التواصل', about: 'من نحن', legal: 'القانوني', footerMade: 'صُنع في تونس بعناية.', legalNote: 'يجب مراجعة الصفحات والسياسات القانونية قبل الإطلاق.', compareSelected: 'صنّاع محتوى للمقارنة', clear: 'مسح', compare: 'قارن', creatorProfile: 'ملف صانع المحتوى', yourSelection: 'اختياراتك', sideBySide: 'مقارنة مباشرة', compareCreators: 'قارن صنّاع المحتوى', savedBrief: 'لديك موجز حملة محفوظ.', resume: 'استئناف'
  }
};

let locale = localStorage.getItem(STORAGE.locale) || 'en';
if (!translations[locale]) locale = 'en';
let theme = localStorage.getItem(STORAGE.theme) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let savedIds = safeRead(STORAGE.saved, []).filter(id => creators.some(c => c.id === id));
let comparedIds = [];
let visibleCount = 6;
let toastTimer;
let activeProfileSlug = null;
let briefDraft = safeRead(STORAGE.brief, {});
let currentGift = null;
let activeScene = null;
const sceneRecommendations = {
  court: { creatorId: 2, image: siteAsset('./assets/padel-team.jpg'), imageAlt: 'Four women meeting on an indoor padel court', credit: 'Anhelina Vasylyk', creditUrl: 'https://www.pexels.com/photo/group-of-women-playing-indoor-padel-tennis-35248501/' },
  matcha: { creatorId: 4, image: siteAsset('./assets/matcha.jpg'), imageAlt: 'Iced matcha on a colorful café table', credit: 'Samet Burak Daglioglu', creditUrl: 'https://www.pexels.com/photo/iced-matcha-latte-on-vibrant-terrazzo-table-32300845/' },
  coast: { creatorId: 5, image: siteAsset('./assets/coast.jpg'), imageAlt: 'A Mediterranean coastal town between mountains and sea', credit: 'Umut Raw', creditUrl: 'https://www.pexels.com/photo/scenic-mediterranean-coastal-town-view-36899275/' }
};

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3400);
}

function applyLocale(nextLocale) {
  locale = translations[nextLocale] ? nextLocale : 'en';
  localStorage.setItem(STORAGE.locale, locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  $('#languageSelect').value = locale;
  document.title = locale === 'fr' ? 'talent.tn — Découvrez les créateurs en Tunisie' : locale === 'ar' ? 'talent.tn — اكتشف صنّاع المحتوى في تونس' : 'talent.tn — Find creators who move people';
  $$('[data-i18n]').forEach(element => {
    const translated = translations[locale][element.dataset.i18n];
    if (translated === undefined) return;
    if (element.dataset.i18nRich === 'true') {
      element.innerHTML = translated;
    } else if (element.querySelector('svg')) {
      const textNode = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (textNode) textNode.textContent = translated + ' ';
    } else {
      element.textContent = translated;
    }
  });
  $$('[data-i18n-placeholder]').forEach(element => {
    const translated = translations[locale][element.dataset.i18nPlaceholder];
    if (translated) element.placeholder = translated;
  });
  $('#resultCount').textContent = resultCountText(getFilteredCreators().length);
  renderDirectory();
  renderFeaturedCreators();
  if (activeScene) renderSceneRecommendation(activeScene);
  renderHowItWorks($('.path-tab.is-active')?.dataset.path || 'brand');
}

function applyTheme(nextTheme) {
  theme = nextTheme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE.theme, theme);
  const button = $('#themeToggle');
  button.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
  button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}

function resultCountText(count) {
  if (locale === 'fr') return `${count} profil${count > 1 ? 's' : ''} de démonstration`;
  if (locale === 'ar') return `${count} ملفات تجريبية`;
  return `Showing ${count} sample creator${count === 1 ? '' : 's'}`;
}

function renderWorkGrid(target = '#workGrid', items = workItems) {
  $(target).innerHTML = items.map(item => {
    const creator = creatorById(item.creatorId);
    return `<button class="work-tile ${escapeHtml(item.palette)}" type="button" data-profile="${creator.id}" aria-label="${escapeHtml(item.title)} by ${escapeHtml(creator.name)} — demo concept">
      <span class="work-tile-top"><span>${escapeHtml(item.label)}</span><span class="work-demo-tag">DEMO CONCEPT</span></span>
      <span class="work-tile-title">${escapeHtml(item.title)}</span>
      <span class="work-tile-copy">${escapeHtml(item.copy)}</span>
      <span class="work-tile-bottom"><span>${escapeHtml(creator.name)} · ${escapeHtml(item.category)}</span>${icon('arrow-up-right')}</span>
    </button>`;
  }).join('');
}

function renderFeaturedCreators() {
  const cards = creators.slice(0, 3).map(creator => {
    const visual = creatorVisual(creator);
    const isSaved = savedIds.includes(creator.id);
    return `<article class="spotlight-card">
      <div class="spotlight-media">${visual ? `<img src="${visual}" alt="" aria-hidden="true" loading="lazy" decoding="async">` : ''}<span class="spotlight-visual-label">${escapeHtml(translations[locale].sampleOnly)}</span><button class="spotlight-save ${isSaved ? 'is-saved' : ''}" type="button" data-save="${creator.id}" aria-label="${isSaved ? 'Remove' : 'Add'} ${escapeHtml(creator.name)} ${isSaved ? 'from' : 'to'} shortlist" aria-pressed="${isSaved}">${icon('heart')}</button></div>
      <div class="spotlight-card-body"><div class="spotlight-meta"><span>${escapeHtml(creator.category)}</span><span>${escapeHtml(creator.city)}</span></div><h3>${escapeHtml(creator.name)}</h3><div class="spotlight-handle">${escapeHtml(creator.handle)} · ${escapeHtml(creator.platform)}</div>
        <div class="spotlight-stats"><span><b>${formatFollowers(creator.followers)}</b> ${locale === 'fr' ? 'abonnés' : locale === 'ar' ? 'متابع' : 'followers'}</span><b>${formatPrice(creator.rateMin)}+ TND</b></div>
        <div class="spotlight-actions"><button class="spotlight-profile" type="button" data-profile="${creator.id}">${escapeHtml(translations[locale].viewProfile)} ${icon('arrow-up-right')}</button><button class="spotlight-invite" type="button" data-invite="${creator.id}" aria-label="${escapeHtml(translations[locale].inviteCreator)} ${escapeHtml(creator.name)}">${icon('arrow')}</button></div>
      </div>
    </article>`;
  }).join('');
  const extraCreators = creators.slice(3, 6);
  const initials = extraCreators.map(creator => `<span class="spotlight-mini-avatar cover-${escapeHtml(creator.palette)}">${escapeHtml(creator.initials)}</span>`).join('');
  $('#featuredCreatorGrid').innerHTML = `${cards}<a class="spotlight-all-card" href="/discover#creators" data-page-route="discover"><span class="spotlight-all-arrow">${icon('arrow-up-right')}</span><strong>${escapeHtml(translations[locale].showAllCreators)}</strong><span class="spotlight-all-count"><b>${creators.length}</b> ${escapeHtml(translations[locale].sampleProfiles)}</span><span class="spotlight-mini-avatars" aria-hidden="true">${initials}</span></a>`;
}

function renderHowItWorks(path) {
  const content = pathContent[path] || pathContent.brand;
  $('#pathPanel').innerHTML = content.map(([number, title, copy]) => `<article class="path-step"><span class="path-step-number">${number} / 04</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(copy)}</p></article>`).join('');
  $$('.path-tab').forEach(tab => {
    const active = tab.dataset.path === path;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  $('#pathPanel').setAttribute('aria-labelledby', path === 'brand' ? 'brandTab' : 'creatorTab');
}

function renderSceneRecommendation(sceneKey) {
  const scene = sceneRecommendations[sceneKey];
  const creator = creatorById(scene?.creatorId);
  if (!scene || !creator) return;
  activeScene = sceneKey;
  $$('.scene-choice').forEach(button => {
    const active = button.dataset.scene === sceneKey;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('#sceneResult').innerHTML = `<article class="scene-result-card"><figure><img src="${scene.image}" alt="${escapeHtml(scene.imageAlt)}" loading="lazy" decoding="async"><figcaption>${escapeHtml(translations[locale].sceneVisualNote)}</figcaption></figure><div class="scene-result-copy"><span class="scene-result-kicker">${escapeHtml(translations[locale].sceneResultKicker)}</span><h3>${escapeHtml(creator.name)}</h3><span class="scene-result-meta">${escapeHtml(creator.category)} · ${escapeHtml(creator.city)} · ${escapeHtml(creator.platform)}</span><p>${escapeHtml(creator.bio)}</p><a class="scene-result-credit" href="${scene.creditUrl}" target="_blank" rel="noreferrer">Photo: ${escapeHtml(scene.credit)} / Pexels</a><button class="button button-primary" type="button" data-profile="${creator.id}">${escapeHtml(translations[locale].viewProfile)} ${icon('arrow-up-right')}</button></div></article>`;
}

function renderGifting() {
  $('#giftingGrid').innerHTML = giftingOpportunities.map(opportunity => `
    <article class="gifting-card">
      <div class="gifting-art ${escapeHtml(opportunity.palette)}"><img class="gifting-art-image" src="${escapeHtml(siteAsset(opportunity.image))}" alt="${escapeHtml(opportunity.imageAlt)}" loading="lazy" decoding="async"><div class="gifting-art-top"><span>${escapeHtml(opportunity.type.toUpperCase())}</span><span>DEMO / 0${opportunity.id.slice(1)}</span></div><div class="gifting-art-monogram">${escapeHtml(opportunity.brand.split(' ').map(word => word[0]).join('').slice(0,2).toUpperCase())}</div><a class="gifting-photo-credit" href="${escapeHtml(opportunity.photoUrl)}" target="_blank" rel="noreferrer">Photo: ${escapeHtml(opportunity.photoCredit)} / Pexels</a></div>
      <div class="gifting-body"><span class="gifting-type">${escapeHtml(opportunity.category)} · ${escapeHtml(opportunity.city)}</span><h3>${escapeHtml(opportunity.title)}</h3><div class="gifting-brand">Illustrative brand: ${escapeHtml(opportunity.brand)}</div>
        <div class="gifting-meta"><span>Offer: <b>${escapeHtml(opportunity.value)}</b></span><span>Deliverables: <b>${escapeHtml(opportunity.deliverables)}</b></span><span>${escapeHtml(opportunity.deadline)}</span></div>
        <div class="gifting-foot"><span>${opportunity.slots} sample places</span><button type="button" data-gift-details="${escapeHtml(opportunity.id)}">View opportunity ${icon('arrow-up-right')}</button></div>
      </div>
    </article>`).join('');
}

function readFilters() {
  const params = new URLSearchParams(location.search);
  return {
    city: params.get('city') || '', category: params.get('category') || '', platform: params.get('platform') || '',
    audience: params.get('audience') || '', language: params.get('language') || '', gifting: params.get('gifting') === '1',
    search: params.get('q') || '', sort: params.get('sort') || 'featured'
  };
}

function updateFiltersFromUrl() {
  const filters = readFilters();
  $('#filterCity').value = filters.city;
  $('#filterCategory').value = filters.category;
  $('#filterPlatform').value = filters.platform;
  $('#filterAudience').value = filters.audience;
  $('#filterLanguage').value = filters.language;
  $('#filterGifting').checked = filters.gifting;
  $('#creatorSearch').value = filters.search;
  $('#sortCreators').value = filters.sort;
}

function writeFiltersToUrl() {
  const url = new URL(location.href);
  const fields = {
    city: $('#filterCity').value, category: $('#filterCategory').value, platform: $('#filterPlatform').value,
    audience: $('#filterAudience').value, language: $('#filterLanguage').value, gifting: $('#filterGifting').checked ? '1' : '',
    q: $('#creatorSearch').value.trim(), sort: $('#sortCreators').value === 'featured' ? '' : $('#sortCreators').value
  };
  Object.entries(fields).forEach(([key, value]) => value ? url.searchParams.set(key, value) : url.searchParams.delete(key));
  history.replaceState(history.state, '', url);
}

function audienceMatch(followers, size) {
  if (!size) return true;
  if (size === 'nano') return followers < 10000;
  if (size === 'micro') return followers >= 10000 && followers < 50000;
  if (size === 'mid') return followers >= 50000 && followers < 100000;
  return followers >= 100000;
}

function getFilteredCreators() {
  const filters = {
    city: $('#filterCity').value, category: $('#filterCategory').value, platform: $('#filterPlatform').value,
    audience: $('#filterAudience').value, language: $('#filterLanguage').value, gifting: $('#filterGifting').checked,
    search: $('#creatorSearch').value.trim().toLocaleLowerCase(), sort: $('#sortCreators').value
  };
  let list = creators.filter(creator => {
    const haystack = [creator.name, creator.handle, creator.city, creator.category, creator.platform, creator.bio, ...creator.languages].join(' ').toLocaleLowerCase();
    return (!filters.city || creator.city === filters.city)
      && (!filters.category || creator.category === filters.category)
      && (!filters.platform || creator.platform === filters.platform)
      && audienceMatch(creator.followers, filters.audience)
      && (!filters.language || creator.languages.includes(filters.language))
      && (!filters.gifting || creator.openToGifting)
      && (!filters.search || haystack.includes(filters.search));
  });
  if (filters.sort === 'followers') list = [...list].sort((a,b) => b.followers - a.followers);
  if (filters.sort === 'engagement') list = [...list].sort((a,b) => b.engagement - a.engagement);
  if (filters.sort === 'price') list = [...list].sort((a,b) => a.rateMin - b.rateMin);
  return list;
}

function creatorCard(creator) {
  const isSaved = savedIds.includes(creator.id);
  const isCompared = comparedIds.includes(creator.id);
  const visual = creatorVisual(creator);
  const languages = creator.languages.slice(0,2).join(' / ');
  const price = `${formatPrice(creator.rateMin)}–${formatPrice(creator.rateMax)} TND`;
  return `<article class="creator-card">
    <div class="creator-cover cover-${escapeHtml(creator.palette)}">
      ${visual ? `<img class="creator-cover-image" src="${visual}" alt="" aria-hidden="true" loading="lazy" decoding="async">` : ''}<span class="creator-cover-label">EDITORIAL VISUAL · NOT A PORTRAIT</span>
      <div class="creator-cover-top"><span>${escapeHtml(creator.category.toUpperCase())}</span><span class="cover-demo">SAMPLE PROFILE</span></div>
      <span class="creator-initials" aria-hidden="true">${escapeHtml(creator.initials)}</span>
      <div class="creator-cover-bottom"><span>${escapeHtml(creator.city.toUpperCase())}</span><span>${escapeHtml(creator.platform.toUpperCase())}</span></div>
      <button class="creator-save ${isSaved ? 'is-saved' : ''}" type="button" data-save="${creator.id}" aria-label="${isSaved ? 'Remove' : 'Add'} ${escapeHtml(creator.name)} ${isSaved ? 'from' : 'to'} shortlist" aria-pressed="${isSaved}">${icon('heart')}</button>
    </div>
    <div class="creator-card-body">
      <div class="creator-name-line"><h3>${escapeHtml(creator.name)}</h3><span class="demo-mark">DEMO</span></div>
      <div class="creator-handle">${escapeHtml(creator.handle)} · ${escapeHtml(creator.city)}</div>
      <div class="creator-tags"><span class="creator-tag">${escapeHtml(creator.category)}</span><span class="creator-tag">${escapeHtml(creator.platform)}</span><span class="creator-tag">${escapeHtml(languages)}</span></div>
      <div class="creator-mini-work" aria-label="Sample portfolio themes"><span>01 / ${escapeHtml(creator.work[0].split(' ')[0].toUpperCase())}</span><span>02 / ${escapeHtml(creator.work[1].split(' ')[0].toUpperCase())}</span><span>03 / ${escapeHtml(creator.work[2].split(' ')[0].toUpperCase())}</span></div>
      <div class="creator-card-stats"><div><small>Audience</small><strong>${formatFollowers(creator.followers)}</strong><span class="metric-source">Illustrative</span></div><div><small>Engagement</small><strong>${creator.engagement.toFixed(1)}%</strong><span class="metric-source">Illustrative</span></div></div>
      <div class="creator-card-bottom"><div class="creator-rate">Indicative demo rate<b>${price}</b></div><div class="card-actions"><label class="compare-check"><input type="checkbox" data-compare="${creator.id}" ${isCompared ? 'checked' : ''} aria-label="Compare ${escapeHtml(creator.name)}">Compare</label><button class="profile-link" type="button" data-profile="${creator.id}">View profile ${icon('arrow-up-right')}</button></div></div>
    </div>
  </article>`;
}

function renderDirectory() {
  const list = getFilteredCreators();
  $('#resultCount').textContent = resultCountText(list.length);
  $('#creatorGrid').innerHTML = list.length ? list.slice(0, visibleCount).map(creatorCard).join('') : `<div class="empty-state"><h3>${locale === 'fr' ? 'Aucun profil trouvé' : locale === 'ar' ? 'لم يتم العثور على ملفات' : 'No creators found'}</h3><p>${locale === 'fr' ? 'Essayez de modifier un filtre ou envoyez-nous votre brief.' : locale === 'ar' ? 'جرّب تغيير عوامل التصفية أو أرسل موجز حملتك.' : 'Try changing a filter, or send us a brief and we can help define the right shortlist.'}</p><button class="button button-secondary" type="button" data-reset-empty>${locale === 'fr' ? 'Effacer les filtres' : locale === 'ar' ? 'مسح عوامل التصفية' : 'Clear filters'}</button></div>`;
  $('#loadMore').hidden = list.length <= visibleCount;
  $('#loadMore').textContent = `${translations[locale].loadMore} (${Math.max(0,list.length - visibleCount)})`;
  updateCompareTray();
}

function resetFilters() {
  $('#filtersForm').reset();
  $('#creatorSearch').value = '';
  $('#sortCreators').value = 'featured';
  visibleCount = 6;
  writeFiltersToUrl();
  renderDirectory();
}

function toggleSave(id) {
  const creator = creatorById(id);
  if (!creator) return;
  savedIds = savedIds.includes(creator.id) ? savedIds.filter(savedId => savedId !== creator.id) : [...savedIds, creator.id];
  safeWrite(STORAGE.saved, savedIds);
  $('#shortlistCount').textContent = String(savedIds.length);
  renderDirectory();
  renderFeaturedCreators();
  if ($('#shortlistDialog').open) renderShortlist();
  showToast(savedIds.includes(creator.id) ? `${creator.name} added to your shortlist` : `${creator.name} removed from your shortlist`);
}

function toggleCompare(id, checked) {
  if (checked && !comparedIds.includes(Number(id))) {
    if (comparedIds.length >= 3) {
      showToast('You can compare up to three creators at a time.');
      renderDirectory();
      return;
    }
    comparedIds.push(Number(id));
  } else if (!checked) {
    comparedIds = comparedIds.filter(item => item !== Number(id));
  }
  updateCompareTray();
  renderDirectory();
}

function updateCompareTray() {
  const tray = $('#compareTray');
  tray.hidden = comparedIds.length === 0;
  $('#compareCount').textContent = `${comparedIds.length} / 3`;
  $('#compareCount').nextElementSibling.textContent = translations[locale].compareSelected;
  $('#openCompare').disabled = comparedIds.length < 2;
}

function profileMarkup(creator) {
  const visual = creatorVisual(creator);
  return `<div class="profile-hero">
    <div class="profile-cover cover-${escapeHtml(creator.palette)}">${visual ? `<img class="profile-cover-image" src="${visual}" alt="" aria-hidden="true">` : ''}<span>${escapeHtml(creator.initials)}</span><span class="profile-cover-label">EDITORIAL VISUAL · NOT A PORTRAIT</span></div>
    <div class="profile-content"><span class="demo-mark">DEMO PROFILE · NOT VERIFIED</span><h3>${escapeHtml(creator.name)}</h3><div class="profile-handle">${escapeHtml(creator.handle)} · ${escapeHtml(creator.city)} · ${escapeHtml(creator.platform)}</div>
      <p class="profile-bio">${escapeHtml(creator.bio)}</p><div class="profile-tags">${[creator.category, ...creator.languages, creator.openToGifting ? 'Open to gifting' : 'Paid collaborations'].map(value => `<span class="creator-tag">${escapeHtml(value)}</span>`).join('')}</div>
    </div>
  </div>
  <div class="profile-metrics"><div class="profile-metric"><small>Audience</small><b>${formatFollowers(creator.followers)}</b></div><div class="profile-metric"><small>Engagement</small><b>${creator.engagement.toFixed(1)}%</b></div><div class="profile-metric"><small>Indicative range</small><b>${formatPrice(creator.rateMin)}–${formatPrice(creator.rateMax)} TND</b></div></div>
  <p class="profile-explainer">Illustrative sample values only. Engagement methodology for the eventual product: average interactions per post over a defined recent-post window divided by follower count. No connected account or verification is active in this preview.</p>
  <section class="profile-work"><h4>Portfolio direction <span class="demo-mark">CONCEPT WORK</span></h4><div class="profile-work-grid">${creator.work.map((title, index) => `<div class="profile-work-card"><span>0${index+1} / SAMPLE ITEM</span><b>${escapeHtml(title)}</b></div>`).join('')}</div></section>
  <div class="profile-actions"><button class="button button-secondary" type="button" data-save="${creator.id}">${savedIds.includes(creator.id) ? 'Remove from shortlist' : 'Save to shortlist'}</button><button class="button button-primary" type="button" data-invite="${creator.id}">Invite to a campaign ${icon('arrow')}</button><button class="button button-secondary" type="button" data-share-profile="${creator.slug}">${icon('share')} Share profile</button></div>
  <p class="profile-demo-note">This is a demonstration profile. The identity, metrics, portfolio concepts and rates must be supplied or confirmed by the creator before publication.</p>`;
}

function openProfile(idOrSlug, fromHistory = false) {
  const creator = typeof idOrSlug === 'string' ? (creatorBySlug(idOrSlug) || creatorById(idOrSlug)) : creatorById(idOrSlug);
  if (!creator) return;
  activeProfileSlug = creator.slug;
  $('#profileDialogContent').innerHTML = profileMarkup(creator);
  $('#profileDialog').showModal();
  if (!fromHistory) {
    const url = new URL(location.href);
    url.searchParams.set('creator', creator.slug);
    history.pushState({ profile: creator.slug }, '', url);
  }
}

function closeProfileDialog() {
  if ($('#profileDialog').open) $('#profileDialog').close();
}

$('#profileDialog').addEventListener('close', () => {
  activeProfileSlug = null;
  const url = new URL(location.href);
  if (url.searchParams.has('creator')) {
    url.searchParams.delete('creator');
    history.replaceState(history.state, '', url);
  }
});

function renderShortlist() {
  const list = creators.filter(creator => savedIds.includes(creator.id));
  $('#shortlistContent').innerHTML = list.length ? `<div class="shortlist-list">${list.map(creator => `<div class="shortlist-item"><div class="shortlist-avatar cover-${creator.palette}">${creator.initials}</div><div class="shortlist-item-info"><b>${escapeHtml(creator.name)}</b><span>${escapeHtml(creator.category)} · ${escapeHtml(creator.city)} · ${formatFollowers(creator.followers)} demo followers</span></div><button class="text-button" type="button" data-profile="${creator.id}">View</button><button class="text-button" type="button" data-save="${creator.id}">Remove</button></div>`).join('')}</div><div class="shortlist-actions"><button class="button button-secondary" id="shareShortlist" type="button">${icon('share')} Share shortlist</button><button class="button button-primary" id="briefShortlist" type="button">Build a campaign brief ${icon('arrow')}</button></div>` : `<div class="shortlist-empty">Save creator profiles to build a shortlist. Your selection stays in this browser.</div>`;
}

function openShortlist() {
  renderShortlist();
  $('#shortlistDialog').showModal();
}

function renderCompare() {
  const list = comparedIds.map(creatorById).filter(Boolean);
  if (list.length < 2) return;
  const rows = [
    ['City', creator => creator.city], ['Category', creator => creator.category], ['Platform', creator => creator.platform],
    ['Audience', creator => `${formatFollowers(creator.followers)} (demo)`], ['Engagement', creator => `${creator.engagement.toFixed(1)}% (demo)`],
    ['Languages', creator => creator.languages.join(', ')], ['Indicative rate', creator => `${formatPrice(creator.rateMin)}–${formatPrice(creator.rateMax)} TND`],
    ['Open to gifting', creator => creator.openToGifting ? 'Yes' : 'Not specified']
  ];
  $('#compareContent').innerHTML = `<div class="compare-table-wrap"><table class="compare-table"><thead><tr><th scope="col">Compare</th>${list.map(c => `<th scope="col">${escapeHtml(c.name)}<br><span class="demo-mark">DEMO</span></th>`).join('')}</tr></thead><tbody>${rows.map(([label, getValue]) => `<tr><th scope="row">${label}</th>${list.map(creator => `<td>${escapeHtml(getValue(creator))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="form-help">All figures and prices are illustrative demo values, not verified performance or quotes.</p><div class="shortlist-actions"><button class="button button-primary" id="briefCompared" type="button">Create a brief with this selection</button><button class="button button-secondary" id="clearComparedFromDialog" type="button">Clear comparison</button></div>`;
  $('#compareDialog').showModal();
}

function openGiftDetails(id) {
  const opportunity = giftingOpportunities.find(item => item.id === id);
  if (!opportunity) return;
  currentGift = opportunity;
  $('#actionDialogKicker').textContent = 'GIFTING OPPORTUNITY · DEMO';
  $('#actionDialogTitle').textContent = opportunity.title;
  $('#actionDialogContent').innerHTML = `<div class="gifting-art ${opportunity.palette}" style="min-height:180px;margin-block-end:17px"><img class="gifting-art-image" src="${escapeHtml(siteAsset(opportunity.image))}" alt="" aria-hidden="true"><div class="gifting-art-top"><span>${escapeHtml(opportunity.type.toUpperCase())}</span><span>DEMO OFFER</span></div><div class="gifting-art-monogram">${escapeHtml(opportunity.brand.split(' ').map(word => word[0]).join('').slice(0,2).toUpperCase())}</div><a class="gifting-photo-credit" href="${escapeHtml(opportunity.photoUrl)}" target="_blank" rel="noreferrer">Photo: ${escapeHtml(opportunity.photoCredit)} / Pexels</a></div><p class="form-intro">Illustrative offer from <b>${escapeHtml(opportunity.brand)}</b> · ${escapeHtml(opportunity.city)} · ${escapeHtml(opportunity.category)}</p><div class="profile-metrics"><div class="profile-metric"><small>Offer</small><b>${escapeHtml(opportunity.value)}</b></div><div class="profile-metric"><small>Sample places</small><b>${opportunity.slots}</b></div><div class="profile-metric"><small>Deadline</small><b>${escapeHtml(opportunity.deadline.replace('Demo deadline: ',''))}</b></div></div><h3 style="font:800 14px var(--font-display);margin:18px 0 5px">What is expected</h3><p class="form-intro">${escapeHtml(opportunity.deliverables)}</p><h3 style="font:800 14px var(--font-display);margin:16px 0 5px">Who can apply</h3><p class="form-intro">${escapeHtml(opportunity.requirements)}</p><p class="profile-demo-note">This is a fictional demonstration offer. Do not treat it as a real booking or delivery commitment.</p><div class="profile-actions"><button class="button button-primary" type="button" data-apply-gift="${opportunity.id}">Apply with my profile ${icon('arrow')}</button></div>`;
  $('#actionDialog').showModal();
}

function openActionDialog() {
  if (!$('#actionDialog').open) $('#actionDialog').showModal();
}
function closeActionDialog() {
  if ($('#actionDialog').open) $('#actionDialog').close();
}

function draftHasContent(draft) {
  return draft && Object.entries(draft).some(([key, value]) => key !== 'step' && (Array.isArray(value) ? value.length : String(value || '').trim().length));
}
function updateResumeBanner() {
  $('#resumeBrief').hidden = !draftHasContent(briefDraft);
}
function saveDraftFromForm(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  const selectedPlatforms = [...form.querySelectorAll('input[name="platforms"]:checked')].map(input => input.value);
  briefDraft = { ...briefDraft, ...data, platforms: selectedPlatforms, step: briefDraft.step || 1 };
  safeWrite(STORAGE.brief, briefDraft);
  updateResumeBanner();
}
function fieldMarkup({ label, name, type = 'text', value = '', placeholder = '', required = false, options = [], full = false, help = '', min = '', max = '' }) {
  const className = `form-field${full ? ' form-field-full' : ''}`;
  const labelText = `<label for="field-${escapeHtml(name)}">${escapeHtml(label)}${required ? ' <span aria-hidden="true">*</span>' : ' <span class="optional">(optional)</span>'}</label>`;
  let control;
  if (type === 'textarea') control = `<textarea class="field-textarea" id="field-${escapeHtml(name)}" name="${escapeHtml(name)}" placeholder="${escapeHtml(placeholder)}" ${required ? 'required' : ''}>${escapeHtml(value)}</textarea>`;
  else if (type === 'select') control = `<select class="field-select" id="field-${escapeHtml(name)}" name="${escapeHtml(name)}" ${required ? 'required' : ''}><option value="">Choose an option</option>${options.map(option => `<option value="${escapeHtml(option)}" ${String(value) === option ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select>`;
  else control = `<input class="field-input" id="field-${escapeHtml(name)}" name="${escapeHtml(name)}" type="${escapeHtml(type)}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${required ? 'required' : ''} ${min ? `min="${min}"` : ''} ${max ? `max="${max}"` : ''}>`;
  return `<div class="${className}">${labelText}${control}${help ? `<p class="form-help">${escapeHtml(help)}</p>` : ''}</div>`;
}

function openBriefWizard(prefill = {}) {
  closeProfileDialog();
  closeActionDialog();
  currentGift = null;
  briefDraft = { ...briefDraft, ...prefill, step: Number(briefDraft.step) || 1 };
  renderBriefStep();
  openActionDialog();
}

function renderBriefStep() {
  const step = Math.min(3, Math.max(1, Number(briefDraft.step) || 1));
  briefDraft.step = step;
  safeWrite(STORAGE.brief, briefDraft);
  updateResumeBanner();
  const steps = [
    `<div class="form-grid">
      ${fieldMarkup({ label: 'What is the main goal?', name: 'goal', type: 'select', value: briefDraft.goal || '', required: true, options: ['Awareness', 'Product or service launch', 'Traffic', 'Sales or leads', 'Event attendance', 'Content production'] })}
      ${fieldMarkup({ label: 'Campaign name or product', name: 'campaignName', value: briefDraft.campaignName || '', placeholder: 'e.g. Summer collection', full: true })}
      ${fieldMarkup({ label: 'What content do you need?', name: 'deliverables', type: 'textarea', value: briefDraft.deliverables || '', placeholder: 'e.g. 2 short videos and a story sequence', required: true, full: true })}
      <div class="form-field form-field-full"><label>Preferred platforms <span class="optional">(optional)</span></label><div class="form-check-row">${['Instagram','TikTok','YouTube'].map(platform => `<label><input type="checkbox" name="platforms" value="${platform}" ${(briefDraft.platforms || []).includes(platform) ? 'checked' : ''}> ${platform}</label>`).join('')}</div></div>
    </div>`,
    `<div class="form-grid">
      ${fieldMarkup({ label: 'Campaign city', name: 'city', type: 'select', value: briefDraft.city || '', options: ['Tunis','La Marsa','Sousse','Sfax','Nabeul','Hammamet','Monastir','Nationwide'] })}
      ${fieldMarkup({ label: 'Audience or community', name: 'audience', value: briefDraft.audience || '', placeholder: 'e.g. young professionals' })}
      ${fieldMarkup({ label: 'Estimated budget (TND)', name: 'budget', type: 'select', value: briefDraft.budget || '', options: ['Under 500','500–1,000','1,000–3,000','3,000–5,000','5,000–10,000','10,000+','To be discussed'] })}
      ${fieldMarkup({ label: 'Ideal launch date', name: 'timeline', type: 'date', value: briefDraft.timeline || '' })}
      ${fieldMarkup({ label: 'Creator preference', name: 'creatorPreference', value: briefDraft.creatorPreference || '', placeholder: 'Name, category or “match me”', full: true })}
      ${fieldMarkup({ label: 'Additional context', name: 'details', type: 'textarea', value: briefDraft.details || '', placeholder: 'Anything else we should know?', full: true })}
    </div>`,
    `<div class="form-grid">
      ${fieldMarkup({ label: 'Brand or agency', name: 'brand', value: briefDraft.brand || '', placeholder: 'Company name', required: true })}
      ${fieldMarkup({ label: 'Your name', name: 'contactName', value: briefDraft.contactName || '', placeholder: 'Contact person', required: true })}
      ${fieldMarkup({ label: 'Work email', name: 'email', type: 'email', value: briefDraft.email || '', placeholder: 'name@company.com' })}
      ${fieldMarkup({ label: 'Phone / WhatsApp', name: 'phone', type: 'tel', value: briefDraft.phone || '+216 ', placeholder: '+216 XX XXX XXX' })}
      ${fieldMarkup({ label: 'Preferred contact channel', name: 'channel', type: 'select', value: briefDraft.channel || 'WhatsApp', options: ['WhatsApp','Phone call','Email'] })}
      <div class="form-field form-field-full"><label><input type="checkbox" name="consent" value="yes" ${briefDraft.consent === 'yes' ? 'checked' : ''} required> I agree that my details may be used to respond to this campaign enquiry.</label></div>
    </div><p class="form-help">Please provide at least one working contact method. This demo does not transmit personal information to a server.</p>`
  ];
  const titles = ['Campaign direction', 'Audience and timing', 'Your contact details'];
  $('#actionDialogKicker').textContent = `CAMPAIGN BRIEF · STEP ${step} OF 3`;
  $('#actionDialogTitle').textContent = titles[step - 1];
  $('#actionDialogContent').innerHTML = `<form class="dialog-form" id="briefForm" data-form-type="brief" novalidate><p class="form-intro">A few focused details are enough to get the conversation started. You can go back and change any answer.</p><div class="stepper" aria-label="Step ${step} of 3">${[1,2,3].map(index => `<span class="${index <= step ? 'is-done' : ''}"></span>`).join('')}</div>${steps[step - 1]}<p class="form-error" id="formError" aria-live="polite"></p><div class="form-actions">${step > 1 ? '<button class="button button-secondary" type="button" id="briefBack">Back</button>' : '<span class="form-help">Your progress is saved in this browser.</span>'}<button class="button button-primary" type="submit">${step === 3 ? 'Save demo brief' : 'Continue'} ${icon('arrow')}</button></div></form>`;
  const form = $('#briefForm');
  form.addEventListener('input', () => saveDraftFromForm(form));
  form.addEventListener('change', () => saveDraftFromForm(form));
  form.addEventListener('submit', handleBriefStepSubmit);
  $('#briefBack')?.addEventListener('click', () => { saveDraftFromForm(form); briefDraft.step = step - 1; renderBriefStep(); });
}

function handleBriefStepSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  saveDraftFromForm(form);
  const step = Number(briefDraft.step) || 1;
  const error = $('#formError');
  if (step < 3) {
    if (!form.reportValidity()) return;
    briefDraft.step = step + 1;
    renderBriefStep();
    return;
  }
  const hasContact = String(briefDraft.email || '').trim() || String(briefDraft.phone || '').trim();
  if (!hasContact) {
    error.textContent = 'Please add an email address or phone number so there is a way to contact you.';
    return;
  }
  if (!form.reportValidity()) return;
  const records = safeRead(STORAGE.briefs, []);
  records.push({ ...briefDraft, platforms: briefDraft.platforms || [], createdAt: new Date().toISOString(), storage: 'local-demo-only' });
  safeWrite(STORAGE.briefs, records);
  briefDraft = {};
  localStorage.removeItem(STORAGE.brief);
  updateResumeBanner();
  $('#actionDialogKicker').textContent = 'BRIEF SAVED';
  $('#actionDialogTitle').textContent = 'Your campaign outline is saved.';
  $('#actionDialogContent').innerHTML = `<div class="form-success"><div class="form-success-mark">${icon('check')}</div><h3>Thanks for sharing the outline.</h3><p>This demo saved your brief in this browser only. No message was sent to talent.tn, and no team has received the enquiry.</p><button class="button button-primary" type="button" data-close-dialog>Back to talent.tn</button></div>`;
  showToast('Demo brief saved locally. No message was sent.');
}

function openCreatorApplication() {
  closeProfileDialog();
  $('#actionDialogKicker').textContent = 'CREATOR APPLICATION · DEMO';
  $('#actionDialogTitle').textContent = 'Put your work in the frame.';
  $('#actionDialogContent').innerHTML = `<form class="dialog-form" id="creatorForm" data-form-type="creator" novalidate><p class="form-intro">Start with the essentials. A production application would continue with account verification and at least three portfolio items.</p><div class="form-grid">
    ${fieldMarkup({ label: 'Your name', name: 'name', required: true, placeholder: 'First and last name' })}
    ${fieldMarkup({ label: 'Creator handle', name: 'handle', required: true, placeholder: '@yourhandle' })}
    ${fieldMarkup({ label: 'City', name: 'city', type: 'select', required: true, options: ['Tunis','La Marsa','Sousse','Sfax','Nabeul','Hammamet','Monastir','Bizerte','Djerba','Gabès','Kairouan'] })}
    ${fieldMarkup({ label: 'Main category', name: 'category', type: 'select', required: true, options: ['Fashion','Beauty','Food','Travel','Lifestyle','Fitness','Tech','Gaming','Parenting and Family','Home and Decor','Entertainment / Comedy','Art and Music'] })}
    ${fieldMarkup({ label: 'Portfolio or social profile', name: 'portfolio', type: 'url', placeholder: 'https://…', full: true, required: true })}
    ${fieldMarkup({ label: 'Email or phone', name: 'contact', required: true, placeholder: '+216… or name@email.com', full: true })}
    </div><p class="form-error" id="creatorFormError" aria-live="polite"></p><div class="form-actions form-actions-end"><button class="button button-primary" type="submit">Save demo application ${icon('arrow')}</button></div><p class="form-help">Your application will remain in this browser. It is not submitted to a live review team.</p></form>`;
  $('#creatorForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const record = { ...Object.fromEntries(new FormData(form)), createdAt: new Date().toISOString(), storage: 'local-demo-only' };
    const applications = safeRead(STORAGE.applications, []);
    applications.push(record);
    safeWrite(STORAGE.applications, applications);
    $('#actionDialogKicker').textContent = 'APPLICATION SAVED';
    $('#actionDialogTitle').textContent = 'Your sample application is saved.';
    $('#actionDialogContent').innerHTML = `<div class="form-success"><div class="form-success-mark">${icon('check')}</div><h3>Thank you for the introduction.</h3><p>This is a local demonstration. No application has been sent to talent.tn or reviewed by a team.</p><button class="button button-primary" type="button" data-close-dialog>Back to talent.tn</button></div>`;
    showToast('Demo application saved in this browser.');
  });
  openActionDialog();
}

function openGiftingApplication(id) {
  const opportunity = giftingOpportunities.find(item => item.id === id);
  if (!opportunity) return;
  currentGift = opportunity;
  $('#actionDialogKicker').textContent = 'GIFTING APPLICATION · DEMO';
  $('#actionDialogTitle').textContent = `Apply: ${opportunity.title}`;
  $('#actionDialogContent').innerHTML = `<form class="dialog-form" id="giftForm" novalidate><p class="form-intro">Application for the sample opportunity from ${escapeHtml(opportunity.brand)}. This is only a local interaction preview.</p><div class="form-grid">
    ${fieldMarkup({ label: 'Your name', name: 'name', required: true })}
    ${fieldMarkup({ label: 'Creator handle', name: 'handle', required: true })}
    ${fieldMarkup({ label: 'Contact email or phone', name: 'contact', required: true, full: true })}
    ${fieldMarkup({ label: 'Profile or portfolio link', name: 'profile', type: 'url', required: true, placeholder: 'https://…', full: true })}
    <div class="form-field form-field-full"><label><input type="checkbox" name="terms" value="yes" required> I understand the offer is a fictional demo and no gifting arrangement is being created.</label></div>
    </div><p class="form-error" id="giftFormError" aria-live="polite"></p><div class="form-actions form-actions-end"><button class="button button-primary" type="submit">Save demo application ${icon('arrow')}</button></div></form>`;
  $('#giftForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const applications = safeRead(STORAGE.gifting, []);
    applications.push({ ...Object.fromEntries(new FormData(form)), opportunityId: opportunity.id, opportunity: opportunity.title, createdAt: new Date().toISOString(), storage: 'local-demo-only' });
    safeWrite(STORAGE.gifting, applications);
    $('#actionDialogKicker').textContent = 'DEMO APPLICATION SAVED';
    $('#actionDialogTitle').textContent = 'Your sample application is saved.';
    $('#actionDialogContent').innerHTML = `<div class="form-success"><div class="form-success-mark">${icon('check')}</div><h3>Thanks for your interest.</h3><p>This application is stored only in this browser. No brand has received it and no offer has been reserved.</p><button class="button button-primary" type="button" data-close-dialog>Close</button></div>`;
    showToast('Demo gifting application saved locally.');
  });
  openActionDialog();
}

async function copyText(value, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
    else {
      const textarea = document.createElement('textarea');
      textarea.value = value; textarea.style.position = 'fixed'; textarea.style.opacity = '0';
      document.body.append(textarea); textarea.select();
      const ok = document.execCommand('copy'); textarea.remove();
      if (!ok) throw new Error('Copy failed');
    }
    showToast(successMessage);
  } catch {
    showToast('Copy is not available in this browser. You can copy the page URL from the address bar.');
  }
}

function shareProfile(slug) {
  const url = new URL(location.href);
  url.searchParams.set('creator', slug);
  copyText(url.toString(), 'Profile link copied.');
}
function shareShortlist() {
  if (!savedIds.length) return;
  const url = new URL(location.href);
  url.searchParams.set('shortlist', savedIds.join(','));
  copyText(url.toString(), 'Shortlist link copied.');
}

function closeAllDialogs(except) {
  ['profileDialog','actionDialog','shortlistDialog','compareDialog'].forEach(id => {
    const dialog = document.getElementById(id);
    if (dialog.id !== except && dialog.open) dialog.close();
  });
}

document.addEventListener('click', event => {
  const target = event.target.closest('button, a');
  if (!target) return;
  if (target.id === 'sceneFinderToggle') {
    const panel = $('#sceneFinderPanel');
    const open = !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    panel.inert = !open;
    target.setAttribute('aria-expanded', String(open));
    return;
  }
  if (target.matches('[data-scene]')) { renderSceneRecommendation(target.dataset.scene); return; }
  if (target.matches('a[data-page-route]:not([data-open-brief])')) {
    event.preventDefault();
    navigateToPage(target.dataset.pageRoute, new URL(target.href).hash.slice(1));
    return;
  }
  if (target.matches('[data-close-dialog]')) {
    const dialog = target.closest('dialog');
    if (dialog?.open) dialog.close();
    return;
  }
  if (target.matches('[data-profile]')) { openProfile(target.dataset.profile); return; }
  if (target.matches('[data-save]')) { toggleSave(target.dataset.save); return; }
  if (target.matches('[data-invite]')) { const creator = creatorById(target.dataset.invite); openBriefWizard({ creatorPreference: creator?.name || '' }); return; }
  if (target.matches('[data-share-profile]')) { shareProfile(target.dataset.shareProfile); return; }
  if (target.matches('[data-open-brief]')) { event.preventDefault(); openBriefWizard(); return; }
  if (target.matches('[data-open-creator]')) { openCreatorApplication(); return; }
  if (target.matches('[data-gift-details]')) { openGiftDetails(target.dataset.giftDetails); return; }
  if (target.matches('[data-apply-gift]')) { openGiftingApplication(target.dataset.applyGift); return; }
  if (target.matches('[data-reset-empty]')) { resetFilters(); return; }
  if (target.id === 'shortlistTrigger') { openShortlist(); return; }
  if (target.id === 'shareShortlist') { shareShortlist(); return; }
  if (target.id === 'briefShortlist') { openBriefWizard({ creatorPreference: creators.filter(c => savedIds.includes(c.id)).map(c => c.name).join(', ') }); return; }
  if (target.id === 'briefCompared') { openBriefWizard({ creatorPreference: comparedIds.map(id => creatorById(id)?.name).filter(Boolean).join(', ') }); return; }
  if (target.id === 'clearComparedFromDialog' || target.id === 'clearCompare') { comparedIds = []; renderDirectory(); if ($('#compareDialog').open) $('#compareDialog').close(); return; }
  if (target.id === 'openCompare') { renderCompare(); return; }
  if (target.id === 'loadMore') { visibleCount += 6; renderDirectory(); return; }
  if (target.id === 'resetFilters') { resetFilters(); return; }
  if (target.id === 'resumeBriefButton') { renderBriefStep(); openActionDialog(); return; }
  if (target.id === 'discardBriefButton') { briefDraft = {}; localStorage.removeItem(STORAGE.brief); updateResumeBanner(); showToast('Saved draft removed from this browser.'); return; }
  if (target.id === 'menuToggle') {
    const open = $('#primaryNav').classList.toggle('is-open');
    target.setAttribute('aria-expanded', String(open));
    target.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    return;
  }
});

document.addEventListener('change', event => {
  if (event.target.matches('[data-compare]')) { toggleCompare(event.target.dataset.compare, event.target.checked); return; }
  if (event.target.closest('#filtersForm')) { visibleCount = 6; writeFiltersToUrl(); renderDirectory(); }
});
$('#creatorSearch').addEventListener('input', () => {
  visibleCount = 6;
  writeFiltersToUrl();
  renderDirectory();
});
$('#sortCreators').addEventListener('change', () => { writeFiltersToUrl(); renderDirectory(); });
$('#filtersForm').addEventListener('reset', () => setTimeout(() => { writeFiltersToUrl(); renderDirectory(); }, 0));
$('.path-tabs').addEventListener('click', event => {
  const tab = event.target.closest('[data-path]');
  if (tab) renderHowItWorks(tab.dataset.path);
});
$('#primaryNav').addEventListener('click', event => {
  if (event.target.closest('a') && $('#primaryNav').classList.contains('is-open')) {
    $('#primaryNav').classList.remove('is-open');
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    $('#menuToggle').setAttribute('aria-label', 'Open navigation');
  }
});
$('#languageSelect').addEventListener('change', event => applyLocale(event.target.value));
$('#themeToggle').addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

window.addEventListener('popstate', () => {
  renderPage(pageFromLocation(), location.hash.slice(1));
  updateFiltersFromUrl();
  renderDirectory();
  const creatorSlug = new URL(location.href).searchParams.get('creator');
  if (creatorSlug) {
    if (activeProfileSlug !== creatorSlug) openProfile(creatorSlug, true);
  } else closeProfileDialog();
});

// Share links can restore a shortlist on another browser as a convenience; it remains a local demo selection.
function restoreSharedShortlist() {
  const value = new URL(location.href).searchParams.get('shortlist');
  if (!value) return;
  const ids = value.split(',').map(Number).filter(id => creators.some(creator => creator.id === id));
  if (ids.length) {
    savedIds = [...new Set([...savedIds, ...ids])];
    safeWrite(STORAGE.saved, savedIds);
    $('#shortlistCount').textContent = String(savedIds.length);
    showToast('Shared sample shortlist loaded into this browser.');
  }
}

function init() {
  renderPage(pageFromLocation(), location.hash.slice(1));
  applyTheme(theme);
  updateFiltersFromUrl();
  restoreSharedShortlist();
  $('#shortlistCount').textContent = String(savedIds.length);
  renderWorkGrid();
  renderWorkGrid('#homeWorkGrid', workItems.slice(0, 3));
  renderGifting();
  renderDirectory();
  renderFeaturedCreators();
  applyPageBasePath();
  renderHowItWorks('brand');
  $('#year').textContent = String(new Date().getFullYear());
  applyLocale(locale);
  updateResumeBanner();
  const creatorSlug = new URL(location.href).searchParams.get('creator');
  if (creatorSlug) openProfile(creatorSlug, true);
  if (new URL(location.href).searchParams.has('shortlist')) openShortlist();
}

init();
