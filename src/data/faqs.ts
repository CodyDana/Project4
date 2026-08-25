export interface Faq {
  q: string;
  a: string;
}

/** Question set mirrors the reference site's FAQ; the answers are our own wording. */
export const faqs: Faq[] = [
  {
    q: 'What is an EIN (Tax ID) Number?',
    a: 'An Employer Identification Number is a nine-digit number the IRS assigns to a business or other entity to identify it for tax purposes. It is the entity equivalent of a Social Security Number, and it is issued on Form SS-4.',
  },
  {
    q: 'Who can apply for an EIN (Tax ID) Number?',
    a: 'Individuals with a valid Social Security Number (SSN) or Individual Taxpayer Identification Number (ITIN) are eligible to apply. If you do not have either one, you will need to obtain one before an EIN application can be submitted.',
  },
  {
    q: 'Why do I need an EIN (Tax ID)?',
    a: 'The most common reasons are starting a new business, opening a business bank account, hiring employees, protecting your personal identity, filing federal tax returns, obtaining a business licence, and meeting other IRS compliance requirements.',
  },
  {
    q: 'What if I already have an EIN or Tax ID Number?',
    a: 'If an EIN was assigned to you previously but you cannot locate it, we can help you retrieve the number and obtain the official verification letter from the IRS.',
  },
  {
    q: 'Is there a difference between an EIN and Tax ID Number?',
    a: 'No, an EIN and a Federal Tax ID Number are the same thing. Note that a State Tax ID Number is a separate identifier issued at the state level, and should not be confused with the federal EIN.',
  },
  {
    q: 'How do I cancel my EIN Number order?',
    a: 'If your EIN has not been delivered yet, contact us by email at any time and we will issue a full refund, no questions asked.',
  },
  {
    q: 'Are we associated with any government agency?',
    a: 'No. This is a private document preparation service and we are not affiliated with the IRS, the U.S. Department of the Treasury, or any other government agency. We operate as your authorized Third-Party Designee, which means we help prepare and submit your EIN application to the IRS on your behalf. Our service is optional. If you prefer, you can apply for an EIN for free by visiting IRS.gov.',
  },
  {
    q: 'How long does it take?',
    a: 'Most applications submitted on a business day are processed the same day. Applications where the responsible party does not have an SSN or ITIN, and certain trusts and estates, take longer because the IRS handles them on a different track.',
  },
  {
    q: 'Why do you need a Social Security number?',
    a: 'Form SS-4 requires the responsible party to provide an SSN or ITIN. We cannot submit the application without it. We use it solely to complete the form and we do not sell or share your information.',
  },
  {
    q: 'What is a responsible party?',
    a: 'The IRS requires one individual who ultimately owns or controls the entity. It must be a natural person, not another company. For a single-member LLC it is usually the owner; for a trust it is the trustee; for an estate it is the executor.',
  },
  {
    q: 'What if the IRS rejects my application?',
    a: 'We find out why, correct it, and refile at no extra charge. If the rejection cannot be resolved, you receive a full refund.',
  },
  {
    q: 'Do you file my state registration too?',
    a: 'No. Forming the entity with your state is separate, and it normally has to happen first. We only handle the federal EIN application.',
  },
];
