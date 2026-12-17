// A 2 AM incident report, filed by the appliance that witnessed it.
// One message to the family group chat, nothing more.

const fridgeReport: string =
  "Family: at 2:04 AM Dad opened me a 4th time in 19 minutes, ate shredded cheese by the fistful, apologized to the cake — not guilt, his opening offer for 1 slice; I don't do alibis.";

// The bounty caps the message at 180 characters; fail loudly rather
// than ever sending the family a report that breaks the limit.
const characterCap = 180;
if (fridgeReport.length > characterCap) {
  throw new Error(`fridge report is ${fridgeReport.length} characters, over the ${characterCap} cap`);
}

console.log(fridgeReport);
