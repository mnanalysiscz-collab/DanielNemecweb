// Automatically checked public starting rates. See scripts/update-bank-rates.cjs.
window.mortgageBankData = {
  "checkedOn": "2026-10-02",
  "expiresOn": "2026-10-10",
  "banks": [
    {
      "id": "moneta",
      "name": "MONETA Money Bank",
      "mark": "M",
      "rate": 4.99,
      "minLoanExclusive": null,
      "maxLtv": 80,
      "conditions": "Ceníková sazba od, fixace 3 roky, LTV do 80 %. Zahrnuje slevu za aktivní účet a pojištění schopnosti splácet. Modelová splátka je bez pojistného.",
      "source": "https://www.moneta.cz/hypoteky/hypoteka",
      "checkedOn": "2026-12-21",
      "checkedAt": "2026-12-28T03:54:04.561Z",
      "expiresOn": "2026-12-29",
      "status": "unavailable",
      "lastAttemptAt": "2026-12-29T05:17:20.426Z",
      "rateSource": "tomastik-index"
    },
    {
      "id": "csas",
      "name": "Česká spořitelna",
      "mark": "ČS",
      "rate": 5.49,
      "conditions": "Veřejně uváděná sazba „od“. Konkrétní fixaci, LTV a podmínky zvýhodnění je nutné ověřit individuálně.",
      "source": "https://www.csas.cz/cs/osobni-finance/hypoteky/hypoteka",
      "checkedOn": "2026-12-29",
      "checkedAt": "2026-12-29T05:17:20.426Z",
      "expiresOn": "2027-01-01",
      "status": "verified",
      "lastAttemptAt": "2026-12-29T05:17:20.426Z"
    },
    {
      "id": "kb",
      "name": "Komerční banka",
      "mark": "KB",
      "rate": 5.69,
      "conditions": "Sazba „od“ při příjmu na účet KB, rizikovém životním pojištění a pojištění nemovitosti u Komerční pojišťovny a PENB A/B. Konkrétní fixaci a LTV ověříme.",
      "source": "https://www.kb.cz/cs/obcane/pujcky/hypoteky/hypoteka",
      "checkedOn": "2026-12-29",
      "checkedAt": "2026-12-29T05:17:20.426Z",
      "expiresOn": "2027-01-01",
      "status": "verified",
      "lastAttemptAt": "2026-12-29T05:17:20.426Z"
    }
  ],
  "automatic": true
};
