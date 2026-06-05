// data/diseases.ts
export interface Disease {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  description: string;
  symptoms: string[];
  causes: string[];
  riskFactors: string[];
  treatment: string[];
  prevention: string[];
  whenToSeeDoctor: string[];
  severity: 'mild' | 'moderate' | 'severe';
  contagious: boolean;
  imageUrl?: string;
  prevalence: string;
  commonAgeGroups: string[];
}

export const skinDiseases: Disease[] = [
  {
    id: 'acne',
    name: 'Acne Vulgaris',
    scientificName: 'Acne vulgaris',
    category: 'Inflammatory',
    description: 'Acne is a common skin condition that occurs when hair follicles become clogged with oil and dead skin cells. It causes whiteheads, blackheads, or pimples and usually appears on the face, forehead, chest, upper back, and shoulders.',
    symptoms: [
      'Whiteheads (closed plugged pores)',
      'Blackheads (open plugged pores)',
      'Small red, tender bumps (papules)',
      'Pimples (pustules) which are papules with pus at their tips',
      'Large, solid, painful lumps under the skin (nodules)',
      'Painful, pus-filled lumps under the skin (cystic lesions)'
    ],
    causes: [
      'Excess oil (sebum) production',
      'Hair follicles clogged by oil and dead skin cells',
      'Bacteria (Propionibacterium acnes)',
      'Inflammation',
      'Hormonal changes during puberty, pregnancy, or menstrual cycles',
      'Certain medications like corticosteroids or testosterone'
    ],
    riskFactors: [
      'Age (teenagers and young adults)',
      'Hormonal changes',
      'Family history',
      'Greasy or oily substances',
      'Friction or pressure on skin',
      'Stress'
    ],
    treatment: [
      'Over-the-counter topical treatments (benzoyl peroxide, salicylic acid)',
      'Prescription topical retinoids',
      'Oral antibiotics for moderate to severe acne',
      'Oral contraceptives for women',
      'Isotretinoin for severe cystic acne',
      'Chemical peels and extraction procedures',
      'Laser and light therapy'
    ],
    prevention: [
      'Wash face twice daily with gentle cleanser',
      'Use oil-free, non-comedogenic products',
      'Avoid touching face',
      'Keep hair clean and away from face',
      'Avoid picking or squeezing pimples',
      'Manage stress levels',
      'Maintain a balanced diet low in sugar and dairy'
    ],
    whenToSeeDoctor: [
      'Over-the-counter products don\'t work after several weeks',
      'Acne is severe or leaving scars',
      'Acne is causing emotional distress',
      'You develop large, painful nodules or cysts'
    ],
    severity: 'moderate',
    contagious: false,
    prevalence: 'Affects up to 50 million Americans annually',
    commonAgeGroups: ['Teenagers', 'Young adults', 'Women in 20s-40s']
  },
  {
    id: 'eczema',
    name: 'Eczema (Atopic Dermatitis)',
    scientificName: 'Atopic dermatitis',
    category: 'Inflammatory',
    description: 'Eczema is a condition that makes your skin red and itchy. It\'s common in children but can occur at any age. Atopic dermatitis is long-lasting (chronic) and tends to flare periodically. It may be accompanied by asthma or hay fever.',
    symptoms: [
      'Dry, cracked skin',
      'Itching, which may be severe, especially at night',
      'Red to brownish-gray patches on hands, feet, ankles, wrists, neck, upper chest, eyelids, inside the bend of elbows and knees',
      'Small, raised bumps that may leak fluid and crust over when scratched',
      'Thickened, cracked, scaly skin',
      'Raw, sensitive, swollen skin from scratching'
    ],
    causes: [
      'Combination of genetic and environmental factors',
      'Immune system dysfunction',
      'Skin barrier defects (filaggrin gene mutations)',
      'Environmental triggers like irritants and allergens',
      'Stress'
    ],
    riskFactors: [
      'Family history of eczema, allergies, or asthma',
      'Living in urban areas with higher pollution',
      'Living in cold climates',
      'Being a child (though can occur at any age)'
    ],
    treatment: [
      'Moisturizers applied daily to maintain skin barrier',
      'Topical corticosteroids to reduce inflammation',
      'Topical calcineurin inhibitors (tacrolimus, pimecrolimus)',
      'Oral antihistamines to reduce itching',
      'Wet wrap therapy for severe flares',
      'Phototherapy (light therapy)',
      'Systemic immunosuppressants for severe cases'
    ],
    prevention: [
      'Regular moisturizing (at least twice daily)',
      'Identify and avoid triggers',
      'Take short, lukewarm baths or showers',
      'Use gentle, fragrance-free soaps and cleansers',
      'Pat skin dry instead of rubbing',
      'Wear soft, breathable fabrics like cotton',
      'Manage stress through relaxation techniques'
    ],
    whenToSeeDoctor: [
      'Symptoms disrupt sleep or daily activities',
      'Skin becomes painful or shows signs of infection (oozing, crusting, fever)',
      'Home treatments don\'t provide relief',
      'You develop many inflamed areas'
    ],
    severity: 'moderate',
    contagious: false,
    prevalence: 'Affects 10-20% of children and 1-3% of adults worldwide',
    commonAgeGroups: ['Infants', 'Children', 'Adults with history of eczema']
  },
  {
    id: 'psoriasis',
    name: 'Psoriasis',
    scientificName: 'Psoriasis vulgaris',
    category: 'Autoimmune',
    description: 'Psoriasis is a chronic autoimmune condition that causes the rapid buildup of skin cells. This buildup of cells causes scaling on the skin\'s surface. Inflammation and redness around the scales are fairly common. Psoriasis patches can range from a few spots of dandruff-like scaling to major eruptions that cover large areas.',
    symptoms: [
      'Red patches of skin covered with thick, silvery scales',
      'Small scaling spots (commonly seen in children)',
      'Dry, cracked skin that may bleed',
      'Itching, burning or soreness',
      'Thickened, pitted or ridged nails',
      'Swollen and stiff joints (psoriatic arthritis)'
    ],
    causes: [
      'T cells (white blood cells) mistakenly attack healthy skin cells',
      'Overproduction of skin cells (new cells move to surface in days instead of weeks)',
      'Genetic predisposition',
      'Triggered by infections, stress, or injury'
    ],
    riskFactors: [
      'Family history of psoriasis',
      'Viral or bacterial infections (especially strep throat)',
      'Stress',
      'Obesity',
      'Smoking',
      'Heavy alcohol consumption',
      'Vitamin D deficiency'
    ],
    treatment: [
      'Topical corticosteroids',
      'Vitamin D analogues (calcipotriene)',
      'Topical retinoids',
      'Coal tar preparations',
      'Salicylic acid',
      'Phototherapy (UVB light)',
      'Systemic medications (methotrexate, cyclosporine)',
      'Biologics (adalimumab, etanercept, ustekinumab)'
    ],
    prevention: [
      'Identify and avoid triggers',
      'Manage stress through relaxation techniques',
      'Maintain healthy weight',
      'Limit alcohol consumption',
      'Quit smoking',
      'Keep skin moisturized',
      'Take lukewarm baths with Epsom salts'
    ],
    whenToSeeDoctor: [
      'Symptoms are severe or widespread',
      'Psoriasis causes discomfort or pain',
      'You have joint problems (swelling, pain, stiffness)',
      'Home treatments don\'t help',
      'You have concerns about skin appearance'
    ],
    severity: 'moderate',
    contagious: false,
    prevalence: 'Affects 2-3% of the world population (125 million people)',
    commonAgeGroups: ['Adults 15-35', 'Adults 50-60']
  },
  {
    id: 'melanoma',
    name: 'Melanoma (Skin Cancer)',
    scientificName: 'Malignant melanoma',
    category: 'Cancerous',
    description: 'Melanoma is a serious form of skin cancer that develops in the cells (melanocytes) that produce melanin — the pigment that gives your skin its color. Melanoma can also form in your eyes and, rarely, inside your body, such as in your nose or throat.',
    symptoms: [
      'A change in an existing mole (size, shape, color)',
      'A new pigmented or unusual-looking growth on skin',
      'Asymmetry - two halves don\'t match',
      'Border irregularity - ragged, notched, or blurred edges',
      'Color variation - multiple colors (brown, black, tan, red, white, blue)',
      'Diameter larger than 6mm (about pencil eraser size)',
      'Evolution - changing in size, shape, color, or new symptoms'
    ],
    causes: [
      'Ultraviolet (UV) radiation exposure from sun or tanning beds',
      'DNA damage in melanocytes',
      'Genetic mutations',
      'Weakened immune system'
    ],
    riskFactors: [
      'Fair skin that burns easily',
      'History of severe sunburns',
      'Excessive UV light exposure',
      'Living near equator or high altitude',
      'Many moles (more than 50)',
      'Family history of melanoma',
      'Personal history of skin cancer',
      'Weakened immune system',
      'Age (risk increases with age)'
    ],
    treatment: [
      'Surgical excision (wide local excision)',
      'Sentinel lymph node biopsy',
      'Immunotherapy (checkpoint inhibitors)',
      'Targeted therapy (BRAF inhibitors)',
      'Radiation therapy',
      'Chemotherapy',
      'Isolated limb perfusion for advanced cases'
    ],
    prevention: [
      'Avoid peak sun hours (10 AM - 4 PM)',
      'Use broad-spectrum SPF 30+ sunscreen daily',
      'Wear protective clothing, hats, and sunglasses',
      'Seek shade when outdoors',
      'Avoid tanning beds completely',
      'Perform monthly skin self-exams',
      'See dermatologist annually for skin check'
    ],
    whenToSeeDoctor: [
      'Any suspicious mole or spot (ABCDE rule)',
      'A sore that doesn\'t heal',
      'Pigment spreading beyond border',
      'Redness or swelling beyond mole',
      'Change in sensation (itchiness, tenderness, pain)'
    ],
    severity: 'severe',
    contagious: false,
    prevalence: 'Over 100,000 new cases diagnosed annually in US',
    commonAgeGroups: ['Adults over 50', 'Young adults (from tanning beds)']
  },
  {
    id: 'rosacea',
    name: 'Rosacea',
    scientificName: 'Rosacea',
    category: 'Inflammatory',
    description: 'Rosacea is a common skin condition that causes redness and visible blood vessels in your face. It may also produce small, red, pus-filled bumps. These signs and symptoms may flare up for weeks to months and then go away for a while.',
    symptoms: [
      'Facial redness (flushing or persistent redness)',
      'Visible blood vessels (telangiectasia)',
      'Swollen red bumps (papules and pustules)',
      'Eye problems (dry, irritated, swollen eyelids)',
      'Enlarged nose (rhinophyma) - more common in men',
      'Burning or stinging sensation',
      'Dry, rough skin'
    ],
    causes: [
      'Unknown exact cause',
      'Combination of genetic and environmental factors',
      'Immune system reaction to bacteria',
      'Demodex mites (skin mites)',
      'H. pylori bacteria',
      'Cathelicidin (abnormal protein in skin)'
    ],
    riskFactors: [
      'Fair skin that burns easily',
      'Age 30-50',
      'Female gender (though more severe in men)',
      'Family history of rosacea',
      'Celtic or Scandinavian ancestry',
      'History of severe acne'
    ],
    treatment: [
      'Topical medications (metronidazole, azelaic acid, ivermectin)',
      'Oral antibiotics (doxycycline, tetracycline)',
      'Isotretinoin for severe cases',
      'Brimonidine gel to reduce redness',
      'Laser and light therapy (for blood vessels and redness)',
      'Electrosurgery for enlarged nose',
      'Eye drops and eyelid hygiene for ocular rosacea'
    ],
    prevention: [
      'Identify and avoid triggers (spicy foods, alcohol, hot drinks)',
      'Use gentle, fragrance-free skin care products',
      'Protect skin from sun with SPF 30+ sunscreen',
      'Avoid extreme temperatures',
      'Manage stress',
      'Avoid harsh scrubs and astringents'
    ],
    whenToSeeDoctor: [
      'Persistent facial redness',
      'Bumps or pimples on face',
      'Eye irritation or vision problems',
      'Enlarged or bumpy nose'
    ],
    severity: 'moderate',
    contagious: false,
    prevalence: 'Affects over 16 million Americans',
    commonAgeGroups: ['Adults 30-50', 'Women more than men']
  },
  {
    id: 'fungal_infection',
    name: 'Fungal Skin Infection',
    scientificName: 'Dermatophytosis',
    category: 'Infection',
    description: 'Fungal skin infections are caused by various fungi that live on dead tissues of skin, hair, and nails. The most common types include ringworm, athlete\'s foot, jock itch, and yeast infections. These infections thrive in warm, moist environments.',
    symptoms: [
      'Red, itchy, scaly, or raised patches',
      'Ring-shaped rash with clearer center',
      'Cracking, peeling, or blistering skin',
      'Burning sensation',
      'Discolored, thick, or crumbling nails',
      'Hair loss in affected area'
    ],
    causes: [
      'Dermatophytes (fungi that need keratin to grow)',
      'Yeast (Candida albicans)',
      'Mold',
      'Warm, moist environments',
      'Direct contact with infected person or animal',
      'Contact with contaminated surfaces (floors, towels, clothing)'
    ],
    riskFactors: [
      'Walking barefoot in public areas (locker rooms, pools)',
      'Excessive sweating',
      'Tight, non-breathable clothing',
      'Weakened immune system',
      'Diabetes',
      'Obesity',
      'Poor hygiene',
      'Living in warm, humid climates'
    ],
    treatment: [
      'Over-the-counter antifungal creams (clotrimazole, miconazole, terbinafine)',
      'Prescription topical antifungals',
      'Oral antifungal medications for severe cases',
      'Antifungal powders or sprays',
      'Medicated shampoos for scalp infections',
      'Keeping area clean and dry',
      'Wearing breathable fabrics'
    ],
    prevention: [
      'Keep skin clean and dry',
      'Wear flip-flops in public showers and pools',
      'Don\'t share towels, combs, or clothing',
      'Wear loose, breathable fabrics (cotton)',
      'Change socks and underwear daily',
      'Treat infected pets',
      'Use antifungal powder if prone to infections'
    ],
    whenToSeeDoctor: [
      'Over-the-counter treatments don\'t work after 2 weeks',
      'Infection is widespread',
      'You have diabetes or weakened immune system',
      'Signs of bacterial infection (increased pain, swelling, pus, fever)',
      'Nails or scalp are infected'
    ],
    severity: 'mild',
    contagious: true,
    prevalence: 'Very common - 20-25% of population affected at any time',
    commonAgeGroups: ['All ages', 'More common in athletes and children']
  },
  {
    id: 'vitiligo',
    name: 'Vitiligo',
    scientificName: 'Vitiligo',
    category: 'Autoimmune',
    description: 'Vitiligo is a long-term condition where pale white patches develop on the skin. It\'s caused by the lack of melanin, a pigment in the skin. Vitiligo can affect any area of skin, but it commonly appears on the face, neck, hands, and skin creases.',
    symptoms: [
      'Patchy loss of skin color (white patches)',
      'Premature whitening or graying of hair on scalp, eyelashes, eyebrows, or beard',
      'Loss of color in tissues inside mouth and nose',
      'Loss of color in retina (eye)',
      'Patches may stay the same for years or grow larger',
      'Patches are more visible in darker skin types'
    ],
    causes: [
      'Autoimmune disorder (immune system attacks melanocytes)',
      'Genetic mutations',
      'Oxidative stress',
      'Neurochemical factors',
      'Triggered by stress, sunburn, or chemical exposure'
    ],
    riskFactors: [
      'Family history of vitiligo or other autoimmune diseases',
      'Having another autoimmune disease (thyroid disease, alopecia areata, type 1 diabetes)',
      'Certain genetic markers (HLA genes)'
    ],
    treatment: [
      'Topical corticosteroids',
      'Topical calcineurin inhibitors (tacrolimus, pimecrolimus)',
      'Phototherapy (narrowband UVB)',
      'Excimer laser for localized patches',
      'Depigmentation for widespread vitiligo',
      'Surgical options (skin grafting, blister grafting, tattooing)',
      'Camouflage makeup (cosmetic cover-up)'
    ],
    prevention: [
      'No known prevention',
      'Use sunscreen to protect depigmented skin from sunburn',
      'Avoid tattoos (may trigger new patches)',
      'Manage stress levels',
      'Protect skin from trauma'
    ],
    whenToSeeDoctor: [
      'You notice white patches developing on skin',
      'Patches are spreading rapidly',
      'Vitiligo affects quality of life',
      'You experience other symptoms (thyroid issues, etc.)'
    ],
    severity: 'mild',
    contagious: false,
    prevalence: 'Affects 0.5-2% of world population',
    commonAgeGroups: ['Most common before age 20', 'All ages affected']
  },
  {
    id: 'hives',
    name: 'Hives (Urticaria)',
    scientificName: 'Urticaria',
    category: 'Allergic',
    description: 'Hives are red, itchy welts that result from a skin reaction. The welts vary in size and appear and fade repeatedly as the reaction runs its course. Hives are often caused by an allergic reaction to food, medication, or other irritants.',
    symptoms: [
      'Raised, red welts of various sizes',
      'Intense itching',
      'Welts that change shape, disappear, and reappear',
      'Welts that blanch (turn white) when pressed',
      'Swelling of deeper skin layers (angioedema) - lips, eyelids, throat',
      'Burning or stinging sensation'
    ],
    causes: [
      'Allergic reactions (foods, medications, insect stings)',
      'Physical triggers (pressure, cold, heat, exercise, sun exposure)',
      'Stress',
      'Infections (viral, bacterial)',
      'Autoimmune conditions',
      'Unknown (chronic spontaneous urticaria)'
    ],
    riskFactors: [
      'Previous history of hives',
      'Known allergies',
      'Autoimmune disorders',
      'Frequent infections',
      'Stress'
    ],
    treatment: [
      'Antihistamines (cetirizine, loratadine, fexofenadine, diphenhydramine)',
      'Corticosteroids for severe cases',
      'H2 blockers (ranitidine, famotidine)',
      'Omalizumab (Xolair) for chronic hives',
      'Leukotriene modifiers',
      'Immunosuppressants for refractory cases',
      'Cool compresses for symptom relief'
    ],
    prevention: [
      'Identify and avoid triggers',
      'Take antihistamines preventatively if known triggers',
      'Avoid scratching',
      'Wear loose, soft clothing',
      'Keep skin cool (avoid overheating)',
      'Manage stress',
      'Keep a diary to identify triggers'
    ],
    whenToSeeDoctor: [
      'Hives last more than a few days',
      'You have difficulty breathing or swallowing (emergency)',
      'Hives are severe or painful',
      'You have swelling of face, lips, or throat',
      'Hives interfere with sleep or daily activities'
    ],
    severity: 'mild',
    contagious: false,
    prevalence: 'Affects 20% of population at some point',
    commonAgeGroups: ['All ages', 'More common in children']
  },
  {
    id: 'wart',
    name: 'Warts',
    scientificName: 'Verruca vulgaris',
    category: 'Viral',
    description: 'Warts are small, non-cancerous growths caused by the human papillomavirus (HPV). They can appear anywhere on the body but are most common on hands, fingers, and feet. Warts are contagious and can spread through direct contact.',
    symptoms: [
      'Small, rough, flesh-colored bumps',
      'Black pinpoints (clotted blood vessels)',
      'Flat or slightly raised surface',
      'Can be single or in clusters',
      'Pain when walking (plantar warts on feet)',
      'Cauliflower-like appearance',
      'Bleeding when picked or scratched'
    ],
    causes: [
      'Human papillomavirus (HPV) infection',
      'Direct contact with wart (person or surface)',
      'Virus enters through broken skin',
      'Weakened immune system'
    ],
    riskFactors: [
      'Children and young adults',
      'Weakened immune system',
      'Walking barefoot in public areas',
      'Handling meat (butcher\'s warts)',
      'Biting nails or picking at hangnails'
    ],
    treatment: [
      'Salicylic acid preparations (over-the-counter)',
      'Cryotherapy (freezing with liquid nitrogen)',
      'Cantharidin (blistering agent)',
      'Electrosurgery and curettage (burning and cutting)',
      'Laser treatment',
      'Immunotherapy (stimulate immune system)',
      'Prescription topical treatments (imiquimod, 5-fluorouracil)'
    ],
    prevention: [
      'Avoid touching warts on yourself or others',
      'Don\'t share towels, razors, or nail clippers',
      'Cover warts with bandage',
      'Wear flip-flops in public showers and pools',
      'Keep feet dry',
      'Don\'t bite nails or pick at warts'
    ],
    whenToSeeDoctor: [
      'Warts are painful or change appearance',
      'Home treatments don\'t work after several weeks',
      'Warts multiply or spread',
      'You have weakened immune system',
      'Warts on face or genitals'
    ],
    severity: 'mild',
    contagious: true,
    prevalence: 'Affects 10% of children and young adults',
    commonAgeGroups: ['Children', 'Teenagers', 'Young adults']
  },
  {
    id: 'herpes',
    name: 'Herpes Simplex (Cold Sores)',
    scientificName: 'Herpes simplex virus',
    category: 'Viral',
    description: 'Herpes simplex is a viral infection that causes small, painful blisters on the skin. Oral herpes (HSV-1) typically causes cold sores around the mouth, while genital herpes (HSV-2) affects the genital area. The virus remains in the body for life and can reactivate.',
    symptoms: [
      'Tingling, itching, or burning before blisters appear',
      'Small, painful, fluid-filled blisters',
      'Blisters that ooze, crust over, and heal',
      'Red, swollen skin around blisters',
      'Fever, body aches, swollen lymph nodes (first outbreak)',
      'Recurrent outbreaks are usually milder'
    ],
    causes: [
      'Herpes simplex virus type 1 (HSV-1) - usually oral',
      'Herpes simplex virus type 2 (HSV-2) - usually genital',
      'Direct contact with infected person (skin-to-skin)',
      'Contact with infected saliva or genital secretions',
      'Can be transmitted even without visible symptoms'
    ],
    riskFactors: [
      'Having multiple sexual partners',
      'Weakened immune system',
      'Stress, fatigue, or illness (triggers outbreaks)',
      'Sun exposure (triggers cold sores)',
      'Hormonal changes (menstruation)',
      'Trauma to affected area'
    ],
    treatment: [
      'Antiviral medications (acyclovir, valacyclovir, famciclovir)',
      'Topical antiviral creams (for cold sores)',
      'Pain relievers (ibuprofen, acetaminophen)',
      'Cold compresses for comfort',
      'Suppressive therapy for frequent outbreaks',
      'Lysine supplements (may help prevent)'
    ],
    prevention: [
      'Avoid direct contact with sores',
      'Don\'t share personal items (lip balm, razors, towels)',
      'Use condoms during sexual activity',
      'Take antiviral medication as prescribed',
      'Manage stress',
      'Use sunscreen on lips',
      'Avoid triggers (stress, fatigue, illness)'
    ],
    whenToSeeDoctor: [
      'First outbreak (to confirm diagnosis)',
      'Outbreaks are frequent or severe',
      'Symptoms don\'t improve with treatment',
      'You have weakened immune system',
      'Outbreaks near eyes'
    ],
    severity: 'moderate',
    contagious: true,
    prevalence: '67% of world population under 50 has HSV-1',
    commonAgeGroups: ['All ages', 'Most common in adults']
  },
  {
    id: 'cellulitis',
    name: 'Cellulitis',
    scientificName: 'Cellulitis',
    category: 'Bacterial',
    description: 'Cellulitis is a common, potentially serious bacterial skin infection. It appears as a swollen, red area of skin that feels hot and tender. Cellulitis can affect any part of the body but most commonly affects the lower legs.',
    symptoms: [
      'Red, inflamed area of skin that expands',
      'Swelling and warmth in affected area',
      'Pain or tenderness',
      'Fever, chills, and sweating',
      'Blisters or skin dimpling',
      'Fatigue and malaise',
      'Red streaks extending from the area (sign of spread)'
    ],
    causes: [
      'Bacteria entering through skin cracks (Streptococcus, Staphylococcus)',
      'Skin injuries (cuts, scrapes, burns, surgical wounds)',
      'Insect bites or stings',
      'Skin conditions (eczema, athlete\'s foot)',
      'IV drug use',
      'Surgery'
    ],
    riskFactors: [
      'Weakened immune system',
      'Chronic skin conditions (eczema, psoriasis)',
      'Diabetes',
      'Lymphedema (chronic swelling)',
      'Obesity',
      'Previous history of cellulitis',
      'Athlete\'s foot (allows bacteria entry)'
    ],
    treatment: [
      'Oral antibiotics (cephalexin, clindamycin, amoxicillin)',
      'IV antibiotics for severe cases (hospitalization)',
      'Pain relievers',
      'Elevating affected area to reduce swelling',
      'Rest and increased fluid intake',
      'Treating underlying conditions (athlete\'s foot)'
    ],
    prevention: [
      'Keep skin clean and moisturized',
      'Treat cuts and scrapes promptly',
      'Wear protective footwear',
      'Treat underlying skin conditions',
      'Keep chronic conditions (diabetes) under control',
      'Don\'t ignore signs of infection'
    ],
    whenToSeeDoctor: [
      'ANY signs of cellulitis (medical emergency)',
      'Fever or chills with skin redness',
      'Red area expanding rapidly',
      'Severe pain or swelling',
      'You have diabetes or weakened immune system'
    ],
    severity: 'severe',
    contagious: false,
    prevalence: 'Affects 14.5 million people annually in US',
    commonAgeGroups: ['Older adults', 'People with chronic conditions']
  },
  {
    id: 'seborrheic_dermatitis',
    name: 'Seborrheic Dermatitis',
    scientificName: 'Seborrheic dermatitis',
    category: 'Inflammatory',
    description: 'Seborrheic dermatitis is a common skin condition that mainly affects the scalp, causing scaly patches, red skin, and stubborn dandruff. It can also affect oily areas of the body like the face, upper chest, and back.',
    symptoms: [
      'Dandruff (white or yellow flakes) on scalp, hair, eyebrows, beard',
      'Red, inflamed skin',
      'Greasy, yellowish scales or crusts',
      'Itching, possibly mild',
      'Patches on nasolabial folds, ears, eyelids, chest, armpits, groin',
      'Cradle cap in infants (thick, yellow crusts on scalp)'
    ],
    causes: [
      'Yeast (Malassezia) overgrowth on skin',
      'Inflammatory reaction to yeast',
      'Androgen hormones',
      'Increased sebum (oil) production',
      'Genetic factors',
      'Neurological conditions (Parkinson\'s, HIV)'
    ],
    riskFactors: [
      'Infants (cradle cap)',
      'Adults 30-60 years old',
      'Male gender',
      'Oily skin',
      'Neurological disorders',
      'Weakened immune system',
      'Stress, fatigue',
      'Cold, dry weather'
    ],
    treatment: [
      'Antidandruff shampoos (ketoconazole, selenium sulfide, zinc pyrithione)',
      'Topical antifungals (cream, foam, gel)',
      'Topical corticosteroids (for inflammation)',
      'Calcineurin inhibitors (tacrolimus, pimecrolimus)',
      'Salicylic acid preparations',
      'Tea tree oil (mild cases)',
      'Coal tar shampoos'
    ],
    prevention: [
      'Wash scalp regularly with medicated shampoo',
      'Avoid harsh soaps and detergents',
      'Manage stress',
      'Get adequate sleep',
      'Use oil-free skin care products',
      'Avoid alcohol-based products'
    ],
    whenToSeeDoctor: [
      'Symptoms are severe or widespread',
      'Over-the-counter treatments don\'t work',
      'Signs of infection (increased redness, swelling, drainage, fever)',
      'Condition causes emotional distress'
    ],
    severity: 'mild',
    contagious: false,
    prevalence: 'Affects 3-5% of general population',
    commonAgeGroups: ['Infants', 'Adults 30-60']
  }
];

// Additional diseases - add more to reach 58+
export const getAllDiseases = (): Disease[] => {
  // You can add more diseases here to reach 58+
  const additionalDiseases: Disease[] = [
    // Add more diseases to reach 58 total
  ];
  
  return [...skinDiseases, ...additionalDiseases];
};

export const diseaseCategories = [
  'All',
  'Inflammatory',
  'Autoimmune',
  'Cancerous',
  'Infection',
  'Bacterial',
  'Viral',
  'Allergic'
];

export const severityLevels = ['All', 'mild', 'moderate', 'severe'];