import { photos, type Photo } from "./photos";
import { isLive } from "./site";

export type Treatment = {
  slug: string;
  name: string;
  /** Set to true only when the clinic confirms it offers this treatment.
   *  The live site lists confirmed treatments only. */
  confirmed: boolean;
  photo: Photo;
  short: string;
  intro: string;
  signs: string[];
  steps: { title: string; text: string }[];
  aftercare: string;
  faqs: { q: string; a: string }[];
};

const allTreatments: Treatment[] = [
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    confirmed: false,
    photo: photos.rootCanal,
    short: "Clears infection from inside a tooth so you can keep it.",
    intro:
      "When decay or a crack reaches the nerve of a tooth, a filling on its own is no longer enough. Root canal treatment removes the infected tissue, cleans the inside of the tooth and seals it, so the natural tooth can stay in place.",
    signs: [
      "A deep, throbbing ache, often worse at night",
      "Sensitivity to heat or cold that lingers",
      "Pain when you bite or tap the tooth",
      "Swelling, or a small pimple on the gum",
    ],
    steps: [
      { title: "Diagnosis", text: "The dentist examines the tooth and usually takes an X-ray to see the roots." },
      { title: "Numbing", text: "Local anaesthetic is given and checked before anything begins." },
      { title: "Cleaning and sealing", text: "The canals are cleaned, shaped and filled. This may take one visit or more." },
      { title: "Protecting the tooth", text: "A filling closes the tooth. Back teeth often need a crown as well." },
    ],
    aftercare:
      "Some tenderness for a few days is common. Chew on the other side until the final filling or crown is in place, and call the clinic if pain or swelling gets worse.",
    faqs: [
      { q: "Is a root canal painful?", a: "The tooth is numbed first, so most people feel pressure more than pain. Tell the dentist straight away if you feel anything sharp." },
      { q: "Could the tooth be removed instead?", a: "Sometimes, but a missing tooth can affect chewing and let its neighbours drift. The dentist will explain both routes so you can decide." },
    ],
  },
  {
    slug: "dental-fillings",
    name: "Dental Fillings",
    confirmed: false,
    photo: photos.fillings,
    short: "Repairs decay early and restores the tooth's shape.",
    intro:
      "A filling replaces the part of a tooth lost to decay or a small chip. Treating a cavity early is quicker, and it keeps more of your own tooth.",
    signs: [
      "A visible hole, or a dark spot that is growing",
      "A twinge with sweet, hot or cold food",
      "Food catching in the same place",
      "A rough edge or a small chip",
    ],
    steps: [
      { title: "Check", text: "The dentist finds how deep the decay goes, with an X-ray if it is needed." },
      { title: "Clean", text: "The area is numbed when necessary and the decay is removed." },
      { title: "Fill and shape", text: "The filling is placed, set and shaped to match your bite." },
    ],
    aftercare:
      "Mild sensitivity can last a few days. If the tooth feels high when you bite, ring the clinic, because a small adjustment usually settles it.",
    faqs: [
      { q: "How long do fillings last?", a: "It depends on the material, the size of the filling and your bite. Regular check-ups catch wear before it becomes a problem." },
      { q: "Will the filling be visible?", a: "Tooth-coloured materials blend in well. Ask the dentist which material suits your tooth." },
    ],
  },
  {
    slug: "crowns-and-caps",
    name: "Crowns and Caps",
    confirmed: false,
    photo: photos.crowns,
    short: "Covers a weak or broken tooth so it can work again.",
    intro:
      "A crown, often called a cap, fits over the whole visible part of a tooth. It holds a weakened tooth together and gives back its shape, strength and appearance.",
    signs: [
      "A tooth that has had root canal treatment",
      "A crack, or a large piece broken away",
      "An old filling that is bigger than the tooth around it",
      "A worn or badly discoloured tooth",
    ],
    steps: [
      { title: "Prepare", text: "The tooth is numbed and shaped so the crown can sit over it." },
      { title: "Record", text: "An impression or scan records its exact form and the colour is matched." },
      { title: "Protect", text: "A temporary crown usually covers the tooth while the final one is made." },
      { title: "Fit", text: "The crown is tried in, adjusted to your bite and fixed in place." },
    ],
    aftercare:
      "Brush and clean around the crown as you would a natural tooth. Avoid cracking nuts, ice or bottle caps with it.",
    faqs: [
      { q: "Which crown material is best?", a: "Metal, ceramic and combined materials each have strengths. The right one depends on where the tooth is and how you bite, so ask to be shown the options." },
      { q: "Can a crowned tooth still decay?", a: "Yes, at the edge where the crown meets the tooth. Cleaning along the gum line matters." },
    ],
  },
  {
    slug: "teeth-cleaning-and-polishing",
    name: "Teeth Cleaning and Polishing",
    confirmed: false,
    photo: photos.cleaning,
    short: "Lifts the tartar and stains that brushing leaves behind.",
    intro:
      "Once plaque hardens into tartar, a toothbrush cannot shift it. Professional cleaning, also called scaling, removes it from the teeth and gum line, and polishing leaves the surface smooth.",
    signs: [
      "Yellow or brown build-up near the gums",
      "Tea, coffee or tobacco stains",
      "Breath that stays stale after brushing",
      "Gums that bleed when you brush",
    ],
    steps: [
      { title: "Check", text: "The dentist looks at your teeth and gums first." },
      { title: "Scale", text: "Tartar is loosened and cleared from each tooth." },
      { title: "Polish", text: "Surface stains are polished away." },
      { title: "Guide", text: "You get brushing and flossing advice for your own problem areas." },
    ],
    aftercare: "Teeth can feel a little sensitive for a day or two. Go easy on very hot, cold and strongly coloured food at first.",
    faqs: [
      { q: "Does scaling damage enamel?", a: "Done properly, it removes the deposits and not the tooth. Gaps that appear afterwards were there already, hidden by tartar." },
      { q: "How often should I have it done?", a: "Many people are advised every six to twelve months, but gum health varies. The dentist will suggest an interval for you." },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    confirmed: false,
    photo: photos.implants,
    short: "Replaces a missing tooth from the root up.",
    intro:
      "An implant is a small post placed in the jawbone to do the job of a missing root. Once the bone has healed around it, a crown is attached, and the neighbouring teeth can be left alone.",
    signs: [
      "One or more missing teeth",
      "A denture that slips or feels loose",
      "Trouble chewing on one side",
      "A gap you would like filled without altering the teeth beside it",
    ],
    steps: [
      { title: "Assess", text: "Your health, gums and bone are checked, usually with a scan." },
      { title: "Place", text: "The implant is placed in the bone under local anaesthetic." },
      { title: "Heal", text: "The bone bonds with the implant, which often takes a few months." },
      { title: "Restore", text: "A connector and crown complete the tooth." },
    ],
    aftercare:
      "Keep the area clean and eat soft food in the first days, as directed. Implants need daily cleaning and regular reviews for life. Smoking slows healing.",
    faqs: [
      { q: "Is everyone suitable for an implant?", a: "Not always. Bone volume, gum health, diabetes and smoking all matter. An assessment comes first, and other options such as a bridge may suit you better." },
      { q: "How long does it take?", a: "Often several months from start to finish, because the bone needs time to heal." },
    ],
  },
  {
    slug: "gum-care",
    name: "Gum Care",
    confirmed: false,
    photo: photos.gumCare,
    short: "Treats bleeding and swollen gums before teeth loosen.",
    intro:
      "Bleeding gums are common, but they are not normal. Gum disease starts quietly and can damage the bone that holds teeth in place. Caught early, it can usually be brought under control.",
    signs: [
      "Bleeding when you brush or floss",
      "Red, puffy or tender gums",
      "Gums pulling back from the teeth",
      "A tooth that feels loose",
    ],
    steps: [
      { title: "Measure", text: "The gums are checked for depth, bleeding and bone loss." },
      { title: "Clean", text: "Tartar is removed above, and where needed below, the gum line." },
      { title: "Review", text: "Healing is checked, and further treatment is discussed if it is needed." },
    ],
    aftercare: "Daily cleaning between the teeth makes the biggest difference. Keep your review visits, because gum disease can return without pain.",
    faqs: [
      { q: "Should I stop brushing where it bleeds?", a: "No. Brush gently and keep going, then have it checked. Avoiding the area lets more plaque collect." },
      { q: "Is gum disease linked to diabetes?", a: "Yes, each can make the other harder to control. Tell the dentist if you have diabetes." },
    ],
  },
  {
    slug: "childrens-dental-care",
    name: "Children's Dental Care",
    confirmed: false,
    photo: photos.children,
    short: "Unhurried first visits and checks for growing teeth.",
    intro:
      "Early visits teach a child that the dentist is an ordinary place to be. They also let small problems in milk teeth be found while they are still easy to treat.",
    signs: [
      "The first tooth has arrived, or your child has turned one",
      "White, brown or dark spots on the teeth",
      "Toothache, or avoiding food on one side",
      "A knock or fall that has hurt a tooth",
    ],
    steps: [
      { title: "Settle in", text: "Your child meets the dentist and sees the chair. You stay close by." },
      { title: "Look and count", text: "A gentle check of the teeth, gums and bite." },
      { title: "Plan together", text: "You hear what was found and what, if anything, needs doing." },
    ],
    aftercare: "Help with brushing until around seven or eight, use a fluoride toothpaste in the amount the dentist suggests, and keep sweet drinks for mealtimes.",
    faqs: [
      { q: "Do milk teeth really need treatment?", a: "Often, yes. They hold space for adult teeth, and decay in them can hurt and spread." },
      { q: "My child is nervous. What should I do?", a: "Tell us when you book. Avoid words such as pain or injection at home, and choose a time of day when your child is rested." },
    ],
  },
  {
    slug: "smile-and-cosmetic-dentistry",
    name: "Smile and Cosmetic Dentistry",
    confirmed: false,
    photo: photos.cosmetic,
    short: "Considered changes to colour, shape and spacing.",
    intro:
      "Cosmetic dentistry improves how teeth look, and good results start with healthy teeth and gums. The best plan is usually the smallest change that gets you the smile you have in mind.",
    signs: [
      "Stains that cleaning does not lift",
      "Chipped, short or uneven teeth",
      "Small gaps you would like closed",
      "Old dental work that shows when you smile",
    ],
    steps: [
      { title: "Listen", text: "You explain what bothers you and what you would like to keep." },
      { title: "Examine", text: "Teeth and gums are checked so any health issue is treated first." },
      { title: "Compare", text: "You see the options, with their limits, upkeep and cost." },
      { title: "Refine", text: "Treatment goes ahead at a pace you are happy with." },
    ],
    aftercare: "Results last longer with regular cleaning and fewer staining habits. A night guard may be suggested if you grind your teeth.",
    faqs: [
      { q: "Will it look natural?", a: "That is the aim. Shade, shape and proportion are discussed with you before any permanent step." },
      { q: "Is whitening safe?", a: "It is generally safe when a dentist supervises it. Temporary sensitivity is common, and crowns and fillings do not change colour." },
    ],
  },
];

export const treatments = allTreatments.filter((t) => !isLive || t.confirmed);

if (isLive && treatments.length === 0) {
  throw new Error(
    "NEXT_PUBLIC_SITE_LIVE is true but no treatment has `confirmed: true` in src/content/treatments.ts. Confirm the list with the clinic first.",
  );
}
