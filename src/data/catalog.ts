import skinjalImg from '../assets/images/skinjal-facewash.webp';
import pgHairImg from '../assets/images/pg-hair-tablets.webp';
import skitoImg from '../assets/images/skito-soap.webp';
import skitoAltImg from '../assets/images/skito-soap-alt.webp';
import cohansImg from '../assets/images/cohans-soap.webp';
import vnwShowcaseImg from '../assets/images/vnw-showcase.webp';
import storol4Img from '../assets/images/storol-4.webp';
import storol4NewImg from '../assets/images/storol-4-new.webp';
import storol8Img from '../assets/images/storol-8.webp';
import storol8NewImg from '../assets/images/storol-8-new.webp';
import vnwLogoImg from '../assets/images/vnw-logo.webp';

export const BRAND_ASSETS = {
  logo: vnwLogoImg,
  cohansShowcase: vnwShowcaseImg,
};

export type ProductCategory = 'Skincare' | 'Hair Care' | 'Body Care' | 'Tablets';

export interface ActiveIngredient {
  name: string;
  amount?: string;
  numericMg?: number;
  role: string;
  mechanism: string;
}

export interface Product {
  id: string;
  enquiryKey: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  packSize: string;
  format: string;
  priceDisplay: string;
  priceNumeric?: number;
  priceNote: string;
  featured?: boolean;
  prescriptionOnly?: boolean;
  image: string;
  secondaryImage?: string;
  secondaryImageLabel?: string;
  imageBlend?: 'normal' | 'multiply';
  imageScale?: string;
  tags: string[];
  description: string;
  longDescription: string;
  usage: string;
  storageNote: string;
  actives: ActiveIngredient[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'skinjal',
    enquiryKey: 'skinjal',
    name: 'Skinjal Facewash',
    subtitle: 'Rich Creamy Facewash',
    category: 'Skincare',
    packSize: '75 ml (2.5 fl oz)',
    format: 'Tube · Daily Use',
    priceDisplay: '₹387',
    priceNumeric: 387,
    priceNote: 'Direct retail available',
    featured: true,
    image: skinjalImg,
    imageBlend: 'normal',
    imageScale: 'max-h-64',
    tags: ['Face Wash', 'Daily Use', 'All Skin Types'],
    description:
      'Rich and creamy pharmaceutical-grade face cleanser. Dermatologist tested — gentle enough for everyday use, powerful enough to see real results.',
    longDescription:
      'Cleanses away deep-rooted impurities to reveal radiant, luminous skin. Formulated with Japanese Clair Blanche-II™, Melanowhite-A / Peony Flower, Glutathione, Vitamin C, and Hydrolysed Milk Peptides to support hydration and enhanced skin feel.',
    usage: 'Apply a small amount to damp face, massage gently in circular motions, and rinse thoroughly. Use morning and evening.',
    storageNote: 'Store in a cool, dry place away from direct sunlight. For external use only.',
    actives: [
      {
        name: 'Japanese Clair Blanche-II™',
        role: 'Multi-pathway brightening complex',
        mechanism: 'Synergistic botanical brightening blend designed to address dullness and uneven facial skin tone during daily cleansing.',
      },
      {
        name: 'Melanowhite-A / Peony Flower',
        role: 'Tone clarity & soothing botanical',
        mechanism: 'Helps soothe reactive skin while supporting clearer, more uniform-looking complexion over consistent use.',
      },
      {
        name: 'Glutathione',
        role: 'Master cellular antioxidant',
        mechanism: 'Helps neutralize oxidative stress on the skin surface and complements daily tone-brightening skincare routines.',
      },
      {
        name: 'Vitamin C',
        role: 'Radiance & antioxidant support',
        mechanism: 'Supports luminous skin appearance and shields skin from daily environmental stressors.',
      },
      {
        name: 'Hydrolysed Milk Peptides',
        role: 'Moisture barrier & skin feel',
        mechanism: 'Ensures hydration and leaves skin feeling soft, supple, and balanced after rinsing rather than stripped.',
      },
    ],
  },
  {
    id: 'pg-hair',
    enquiryKey: 'pghair',
    name: 'VNW PG Hair® Tablets',
    subtitle: 'Previously PG Hair · 10 × 10 Tablets',
    category: 'Hair Care',
    packSize: '10 × 10 Tablets',
    format: 'Oral Tablets · Box of 100',
    priceDisplay: 'Pricing Soon',
    priceNote: 'Wholesale & clinic enquiry open',
    image: pgHairImg,
    imageBlend: 'multiply',
    imageScale: 'max-h-60',
    tags: ['Tablets', 'Hair Growth', 'Nutritional'],
    description:
      'Clinically formulated tablets designed to support hair growth from the inside out.',
    longDescription:
      'A targeted six-active micronutrient and amino-acid formulation delivering Para Amino Benzoic Acid, Calcium Pantothenate, Acetylcysteine, Niacinamide, Zinc, and Biotin in balanced pharmaceutical tablet strengths.',
    usage: 'Take strictly as directed by a physician or dermatologist. Swallow whole with water after meals.',
    storageNote: 'Keep out of reach of children. Store below 25°C in a dry place protected from moisture.',
    actives: [
      {
        name: 'Para Amino Benzoic Acid (PABA)',
        amount: '100 mg',
        numericMg: 100,
        role: 'Follicle pigment & nutritional cofactor',
        mechanism: 'Supports folate metabolism and plays a traditional nutritional role in hair follicle health and strand maintenance.',
      },
      {
        name: 'Calcium Pantothenate (Vitamin B5)',
        amount: '100 mg',
        numericMg: 100,
        role: 'Keratin synthesis & moisture retention',
        mechanism: 'Precursor to Coenzyme A supporting cellular energy in rapidly dividing hair matrix cells.',
      },
      {
        name: 'Acetylcysteine',
        amount: '100 mg',
        numericMg: 100,
        role: 'Sulfur amino acid & antioxidant',
        mechanism: 'Supplies bioavailable L-cysteine for disulfide bonds that give keratin hair shafts structural strength.',
      },
      {
        name: 'Niacinamide (Vitamin B3)',
        amount: '30 mg',
        numericMg: 30,
        role: 'Scalp microcirculation support',
        mechanism: 'Supports cellular metabolism and scalp barrier resilience essential for healthy follicle environments.',
      },
      {
        name: 'Zinc',
        amount: '25 mg',
        numericMg: 25,
        role: 'Hair tissue growth & repair',
        mechanism: 'Essential trace mineral regulating oil glands around follicles and supporting protein synthesis.',
      },
      {
        name: 'Biotin (Vitamin B7)',
        amount: '5 mg',
        numericMg: 5,
        role: 'Keratin infrastructure support',
        mechanism: 'Cofactor for carboxylase enzymes involved in fatty acid and amino acid metabolism crucial to hair density.',
      },
    ],
  },
  {
    id: 'skito',
    enquiryKey: 'skito',
    name: 'Skito™ Soap',
    subtitle: 'Ketoconazole, Glycerine, Kokum Butter & Olive Oil',
    category: 'Body Care',
    packSize: '75 g',
    format: 'Medicated Cleansing Bar',
    priceDisplay: 'Pricing Soon',
    priceNote: 'Available for pharmacy & bulk orders',
    image: skitoImg,
    secondaryImage: skitoAltImg,
    secondaryImageLabel: 'Editorial View',
    imageBlend: 'multiply',
    imageScale: 'max-h-60',
    tags: ['Soap', 'Body', 'Derm Care'],
    description:
      'Nourishing pharma-grade bar soap formulated for daily skin health and hygiene.',
    longDescription:
      'Combines Ketoconazole with skin-conditioning emollients — Glycerine, Kokum Butter, and Olive Oil — balancing effective cleansing hygiene with gentle moisture protection.',
    usage: 'Lather gently over affected or desired body areas. Leave on briefly as advised by your healthcare provider, then rinse well.',
    storageNote: 'Keep soap bar dry between uses. Avoid contact with eyes.',
    actives: [
      {
        name: 'Ketoconazole',
        role: 'Antifungal cleansing active',
        mechanism: 'Targeted dermatological cleansing agent commonly used in medicated bars for hygiene and scalp/body skin care.',
      },
      {
        name: 'Glycerine',
        role: 'Humectant hydration',
        mechanism: 'Draws moisture into the outer stratum corneum to reduce dryness during frequent washing.',
      },
      {
        name: 'Kokum Butter',
        role: 'Botanical barrier emollient',
        mechanism: 'Non-greasy Indian botanical butter rich in essential fatty acids that help soften and condition dry skin.',
      },
      {
        name: 'Olive Oil',
        role: 'Nourishing lipid base',
        mechanism: 'Helps preserve natural skin suppleness and cushions the cleansing base for daily comfort.',
      },
    ],
  },
  {
    id: 'cohans',
    enquiryKey: 'cohans',
    name: 'CoHans Whitening Soap',
    subtitle: 'Glutathione, Glycolic Acid & Kojic Acid Soap',
    category: 'Body Care',
    packSize: '75 g',
    format: 'Brightening Cleansing Bar',
    priceDisplay: 'Pricing Soon',
    priceNote: 'Wholesale & clinic enquiry open',
    image: cohansImg,
    secondaryImage: vnwShowcaseImg,
    secondaryImageLabel: 'Key Actives Graphic',
    imageBlend: 'multiply',
    imageScale: 'max-h-60',
    tags: ['Soap', 'Dermatologist', 'Brightening'],
    description:
      'Advanced cleansing bar with dermatologist-approved ingredients for sensitive and everyday use.',
    longDescription:
      'Formulated around a triple-active brightening triad: Glutathione supports brighter, healthier-looking skin; Glycolic Acid gently exfoliates for smoother texture; and Kojic Acid helps improve the appearance of uneven tone.',
    usage: 'Massage gently into wet skin to build a light lather, rinse thoroughly, and pat dry. Pair with broad-spectrum sunscreen during the day.',
    storageNote: 'Store in a cool, dry place away from standing water.',
    actives: [
      {
        name: 'Glutathione',
        role: 'Supports brighter, healthier-looking skin',
        mechanism: 'Antioxidant tripeptide widely incorporated into dermatology cleansers to support radiant skin clarity.',
      },
      {
        name: 'Glycolic Acid',
        role: 'Gentle exfoliation for smoother texture',
        mechanism: 'Alpha-hydroxy acid (AHA) that assists surface cell turnover for smoother, fresher-feeling skin.',
      },
      {
        name: 'Kojic Acid',
        role: 'Helps improve uneven tone appearance',
        mechanism: 'Targeted skin-brightening agent formulated to complement evening-tone daily cleansing regimens.',
      },
    ],
  },
  {
    id: 'storol-4',
    enquiryKey: 'storol4',
    name: 'Storol™-4',
    subtitle: 'Methylprednisolone Tablets IP · 4 mg',
    category: 'Tablets',
    packSize: '10 × 10 Tablets',
    format: 'Rx Oral Tablets · 4 mg',
    priceDisplay: 'Pricing Soon',
    priceNote: 'Prescription only · Trade enquiry',
    prescriptionOnly: true,
    image: storol4Img,
    secondaryImage: storol4NewImg,
    secondaryImageLabel: 'Front Carton',
    imageBlend: 'normal',
    imageScale: 'max-h-56',
    tags: ['4mg', 'Rx', 'IP Standard'],
    description:
      'Precise-dosage pharmaceutical tablet crafted for reliable, consistent therapeutic use.',
    longDescription:
      'Indian Pharmacopoeia (IP) formulation of Methylprednisolone 4 mg in blister-packed 10 × 10 strips, engineered for consistent dosage accuracy across clinical and dermatology prescriptions.',
    usage: 'Prescription-only medication (Rx). Dosage and tapering duration must be determined solely by a registered medical practitioner.',
    storageNote: 'Store below 30°C in a dry place, protected from light. Keep out of reach of children.',
    actives: [
      {
        name: 'Methylprednisolone IP',
        amount: '4 mg',
        numericMg: 4,
        role: 'Intermediate-acting corticosteroid',
        mechanism: 'Standard 4 mg therapeutic strength used under physician supervision where systemic anti-inflammatory modulation is indicated.',
      },
    ],
  },
  {
    id: 'storol-8',
    enquiryKey: 'storol8',
    name: 'Storol™-8',
    subtitle: 'Methylprednisolone Tablets IP · 8 mg',
    category: 'Tablets',
    packSize: '10 × 10 Tablets',
    format: 'Rx Oral Tablets · 8 mg',
    priceDisplay: 'Pricing Soon',
    priceNote: 'Prescription only · Trade enquiry',
    prescriptionOnly: true,
    image: storol8Img,
    secondaryImage: storol8NewImg,
    secondaryImageLabel: 'Front Carton',
    imageBlend: 'normal',
    imageScale: 'max-h-56',
    tags: ['8mg', 'Rx', 'IP Standard'],
    description:
      'Higher-strength variant of Storol, formulated for effective pharmaceutical outcomes.',
    longDescription:
      'Indian Pharmacopoeia (IP) formulation of Methylprednisolone 8 mg in 10 × 10 tablet cartons, offering convenient higher-strength dosing flexibility for prescribing physicians.',
    usage: 'Prescription-only medication (Rx). To be sold by retail on the prescription of a registered medical practitioner only.',
    storageNote: 'Store below 30°C in a dry place, protected from light. Keep out of reach of children.',
    actives: [
      {
        name: 'Methylprednisolone IP',
        amount: '8 mg',
        numericMg: 8,
        role: 'Higher-strength corticosteroid',
        mechanism: 'Double-strength (8 mg) counterpart to Storol™-4 enabling simplified tablet burden when prescribed clinically.',
      },
    ],
  },
];

export const MARQUEE_ITEMS = [
  'Pharmaceutical Grade',
  'Dermatologist Tested',
  'Clinically Formulated',
  'Trusted by Professionals',
  'Made in India',
  'Rich Creamy Formula',
];

export const QUALITY_STANDARDS = [
  {
    index: '01',
    title: 'Pharmaceutical Grade',
    description:
      'Every product is formulated to pharmaceutical standards — no compromises on purity, potency, or quality control.',
  },
  {
    index: '02',
    title: 'Dermatologist Tested',
    description:
      'Clinically validated by skincare professionals. Safe, effective, and suitable for a range of skin types and conditions.',
  },
  {
    index: '03',
    title: 'Trusted by Professionals',
    description:
      'VNW Pharma formulations are used and recommended by healthcare providers and dermatology clinics across India.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Clinical Formulations',
    description: 'Products designed with active pharmaceutical ingredients',
  },
  {
    title: 'Quality Assured',
    description: 'Rigorous quality control at every stage of production',
  },
  {
    title: 'Skin-Friendly Ingredients',
    description: 'Rich and creamy formulations that are gentle yet effective',
  },
  {
    title: 'Based in Maharashtra',
    description: 'Thane, Maharashtra, India',
  },
];

export const FAQS = [
  {
    question: 'Do you offer wholesale or bulk pricing?',
    answer:
      'Yes — we work closely with distributors, pharmacies, and clinics across India. Select "Wholesale / Distribution" in the form above and our team will reach out with pricing tiers and MOQ details.',
  },
  {
    question: 'Are your products available online?',
    answer:
      "We're expanding our online presence. Skinjal Facewash is currently available directly. Contact us to enquire about availability in your region or through your preferred platform.",
  },
  {
    question: 'Are the products safe for sensitive skin?',
    answer:
      'All VNW Pharma products are dermatologist tested to pharmaceutical standards. Most are suitable for a range of skin types including sensitive skin. Consult your dermatologist if you have specific concerns.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Standard retail orders ship within 3–5 business days. Bulk or wholesale orders may need additional lead time. Contact us for exact timelines.',
  },
  {
    question: "I'm a healthcare professional. Can I get samples?",
    answer:
      'Absolutely. Select "Healthcare Professional" in the form and include your credentials — our medical liaison team will respond promptly.',
  },
];

export const CONTACT_INFO = {
  company: 'VNW Pharma',
  fullName: 'VNW Pharmaceuticals',
  address: 'Thane, Maharashtra, India — 400601',
  phoneDisplay: '+91 99220 07573',
  phoneHref: 'tel:+919922007573',
  whatsappHref: 'https://wa.me/919922007573',
  email: 'vnwpharmaa@gmail.com',
  emailHref: 'mailto:vnwpharmaa@gmail.com',
  hours: 'Mon – Sat | 9 AM – 6 PM IST',
  coverage: 'Pan-India distribution available',
  instagramUrl: 'https://www.instagram.com/vnwpharmaceuticals/?hl=en',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61560644813704',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241316.6587744441!2d72.74109500000001!3d19.217428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b8346e5a9125%3A0xb76e8f56b4059547!2sThane%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1715000000000',
};
