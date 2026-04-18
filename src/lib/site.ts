export const SITE = {
  name: "City Accountants",
  phone: "+44 121 777 8000",
  phoneHref: "tel:+441217778000",
  address: "43B Formans Rd, Birmingham B11 3AA, United Kingdom",
  addressShort: "43B Formans Rd, Birmingham B11 3AA",
  hours: [
    { day: "Monday", time: "10 AM–5 PM" },
    { day: "Tuesday", time: "10 AM–5 PM" },
    { day: "Wednesday", time: "10 AM–5 PM" },
    { day: "Thursday", time: "10 AM–5 PM" },
    { day: "Friday", time: "10 AM–5 PM" },
    { day: "Saturday", time: "Closed" },
    { day: "Sunday", time: "Closed" },
  ],
  accessibility: "Wheelchair accessible entrance",
  services: ["Chartered accountant", "Accountant", "Tax consultant"] as const,
  offer: "Free initial consultation",
  mapEmbed:
    "https://www.google.com/maps?q=43B+Formans+Rd,+Birmingham+B11+3AA,+United+Kingdom&output=embed",
};
