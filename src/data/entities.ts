export interface Entity {
  slug: string;
  name: string;
  shortName: string;
  /** Short label used on the homepage entity buttons, matching the reference wording. */
  btnLabel: string;
  /** Card heading — the reference drops the "(LLC)" suffix here. */
  cardLabel: string;
  /** Indefinite article for the display name — avoids "a Estate". */
  article: 'a' | 'an';
  icon: string;
  blurb: string;
  metaTitle: string;
  metaDescription: string;
  who: string;
  needs: string[];
  notes?: string;
}

/** The nine SS-4 entity categories the IRS recognises for EIN assignment. */
export const entities: Entity[] = [
  {
    slug: 'sole-proprietor',
    btnLabel: 'Individual / Sole Proprietor',
    cardLabel: 'Individual / Sole Proprietor',
    name: 'Sole Proprietor / Individual',
    shortName: 'Sole Proprietor',
    article: 'a',
    icon: 'user',
    blurb: 'One owner, no separate legal entity. The most common starting point for freelancers and side businesses.',
    metaTitle: 'EIN for a Sole Proprietor - Apply Online',
    metaDescription: 'Get an EIN for your sole proprietorship. Guided application, reviewed before filing.',
    who: 'You run a business by yourself and have not formed an LLC or corporation.',
    needs: [
      'Your legal name and SSN or ITIN',
      'Your business or trade name, if you use one',
      'Business mailing address',
      'The date you started or acquired the business',
    ],
    notes:
      'A sole proprietor generally needs an EIN once they hire employees, file excise or pension plan returns, or a bank requires one to open a business account.',
  },
  {
    slug: 'limited-liability-company',
    btnLabel: 'Limited Liability Company (LLC)',
    cardLabel: 'Limited Liability Company',
    name: 'Limited Liability Company (LLC)',
    shortName: 'LLC',
    article: 'a',
    icon: 'building',
    blurb: 'A registered entity that separates your personal assets from your business liabilities.',
    metaTitle: 'EIN for an LLC - Apply Online',
    metaDescription:
      'Apply for an EIN for your single-member or multi-member LLC. Guided application with review before filing.',
    who: 'You have formed, or are forming, an LLC with your state.',
    needs: [
      'The exact legal name of the LLC as registered',
      'State and date of formation',
      'Number of members',
      'The responsible party name and SSN or ITIN',
    ],
    notes:
      'A single-member LLC is taxed as a disregarded entity by default; a multi-member LLC defaults to partnership treatment. Either can elect corporate treatment separately.',
  },
  {
    slug: 'corporation',
    btnLabel: 'Corporation',
    cardLabel: 'Corporation',
    name: 'Corporation',
    shortName: 'Corporation',
    article: 'a',
    icon: 'columns',
    blurb: 'A C-corporation taxed separately from its shareholders, with stock and a formal board.',
    metaTitle: 'EIN for a Corporation - Apply Online',
    metaDescription:
      'Apply for an EIN for your C-corporation. Guided application reviewed before filing.',
    who: 'You have incorporated, or are incorporating, in a U.S. state.',
    needs: [
      'The exact legal name of the corporation',
      'State and date of incorporation',
      'Number of shares issued',
      'The responsible party name and SSN or ITIN',
    ],
  },
  {
    slug: 's-corporation',
    btnLabel: 'S-Corporation',
    cardLabel: 'S-Corporation',
    name: 'S-Corporation',
    shortName: 'S-Corporation',
    article: 'an',
    icon: 'columns',
    blurb: 'A corporation that has elected pass-through taxation, so profits are reported on shareholder returns.',
    metaTitle: 'EIN for an S-Corporation - Apply Online',
    metaDescription:
      'Apply for an EIN for your S-corporation. Guided application reviewed before filing.',
    who: 'You have incorporated and intend to elect S-corporation status.',
    needs: [
      'The exact legal name of the corporation',
      'State and date of incorporation',
      'Number of shareholders',
      'The responsible party name and SSN or ITIN',
    ],
    notes:
      'An EIN is separate from the S-election itself. Electing S-corporation status requires filing Form 2553 with the IRS, which is not part of this service.',
  },
  {
    slug: 'partnership',
    btnLabel: 'Partnership',
    cardLabel: 'Partnership',
    name: 'Partnership',
    shortName: 'Partnership',
    article: 'a',
    icon: 'users',
    blurb: 'Two or more people carrying on a trade or business together and sharing in the profits.',
    metaTitle: 'EIN for a Partnership - Apply Online',
    metaDescription:
      'Apply for an EIN for your general or limited partnership. Guided application reviewed before filing.',
    who: 'You are going into business with one or more partners.',
    needs: [
      'The legal name of the partnership',
      'State and date the partnership started',
      'Names of the partners',
      'The responsible party name and SSN or ITIN',
    ],
  },
  {
    slug: 'non-profit',
    btnLabel: 'Non Profit Organization',
    cardLabel: 'Non Profit Organization',
    name: 'Non-Profit Organization',
    shortName: 'Non-Profit',
    article: 'a',
    icon: 'heart',
    blurb: 'A charitable, educational, religious, or other organization formed for a purpose other than profit.',
    metaTitle: 'EIN for a Non-Profit Organization - Apply Online',
    metaDescription:
      'Apply for an EIN for your non-profit organization. Guided application reviewed before filing.',
    who: 'You have formed, or are forming, a non-profit organization.',
    needs: [
      'The legal name of the organization',
      'State and date of formation',
      'Its purpose or activity',
      'The responsible party name and SSN or ITIN',
    ],
    notes:
      'An EIN is not the same as 501(c)(3) tax-exempt status. Exemption is applied for separately on Form 1023 or 1023-EZ, which is not part of this service.',
  },
  {
    slug: 'trust',
    btnLabel: 'Trust',
    cardLabel: 'Trust',
    name: 'Trust',
    shortName: 'Trust',
    article: 'a',
    icon: 'shield',
    blurb: 'A legal arrangement where a trustee holds and manages assets on behalf of the beneficiaries.',
    metaTitle: 'EIN for a Trust - Apply Online',
    metaDescription:
      'Apply for an EIN for an irrevocable, testamentary, or other trust. Guided application reviewed before filing.',
    who: 'You are the trustee of a trust that needs its own taxpayer identification number.',
    needs: [
      'The exact name of the trust as written in the trust document',
      'The date the trust was funded',
      'Type of trust',
      'The trustee name and SSN or ITIN',
    ],
    notes:
      'A revocable living trust generally uses the SSN of the grantor while the grantor is alive, and does not need its own EIN until it becomes irrevocable.',
  },
  {
    slug: 'estate',
    btnLabel: 'Estate of Deceased Individual',
    cardLabel: 'Estate of Deceased Individual',
    name: 'Estate of a Deceased Individual',
    shortName: 'Estate',
    article: 'an',
    icon: 'file',
    blurb: 'The estate created to settle the affairs and assets of someone who has died.',
    metaTitle: 'EIN for an Estate - Apply Online',
    metaDescription:
      'Apply for an EIN for the estate of a deceased individual. Guided application reviewed before filing.',
    who: 'You are the executor, administrator, or personal representative of an estate.',
    needs: [
      'The full legal name and SSN of the decedent',
      'Date of death',
      'The name, address, and SSN or ITIN of the executor',
    ],
    notes:
      'We know this one usually arrives at a difficult time. If anything is unclear, contact us and a person will walk you through it.',
  },
  {
    slug: 'church-controlled',
    btnLabel: 'Church Controlled Organization',
    cardLabel: 'Church Controlled Organization',
    name: 'Church or Church-Controlled Organization',
    shortName: 'Church-Controlled',
    article: 'a',
    icon: 'landmark',
    blurb: 'A church, or an organization operated and controlled by a church, such as a school or mission.',
    metaTitle: 'EIN for a Church or Church-Controlled Organization - Apply Online',
    metaDescription:
      'Apply for an EIN for a church or church-controlled organization. Guided application reviewed before filing.',
    who: 'You represent a church or an organization controlled by one.',
    needs: [
      'The legal name of the organization',
      'State and date of formation',
      'The responsible party name and SSN or ITIN',
    ],
  },
];

export const getEntity = (slug: string) => entities.find((e) => e.slug === slug);
