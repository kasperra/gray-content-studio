/* Sender identification used across the legal pages and any commercial email.

   CAN-SPAM requires a valid physical postal address in commercial mail, and the
   same details should be reachable from the site. These are the studio's live
   sender details, and the only values to change when its contact details do —
   every email footer and legal page reads them from here, so a change is a
   change to what customers are told. */
export const LEGAL = {
  entity: "Gray Content Studio",
  email: "kasra@graycontentstudio.co",
  /** Must stay a real, monitored postal address — see CAN-SPAM, above. */
  postalAddress: "Gray Content Studio, 815 Porter Street, Richmond, VA 23224, United States",
  /* The same address in parts, for schema.org PostalAddress in the
     LocalBusiness markup the location pages emit. A crawler reading a
     structured address against a one-line string that disagrees with it
     is worse than emitting neither, so these must stay in sync with
     `postalAddress` above — they describe the same building. */
  street: "815 Porter Street",
  city: "Richmond",
  state: "VA",
  zip: "23224",
  country: "US",
  lastUpdated: "August 24, 2026",
} as const;
