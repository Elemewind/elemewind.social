/* Each theory trail lists existing lesson IDs in suggested study order. */
window.LORE_MAP = [
  [
    {name:"Ethics basics", icon:0, ids:[200,201,202]},
    {name:"Choice, constraints and dilemmas", icon:24, ids:[210,211,212,213,214]},
    {name:"Ethos, mores and ethical language", icon:25, ids:[215,216]},
    {name:"Seven threats to ethics", icon:26, ids:[217,218]},
    {name:"Compare theories and prepare for the exam", icon:22, ids:[203,204]}
  ],
  [
    {name:"Natural law and Aquinas", icon:1, ids:[11,12,100]},
    {name:"Social contract theory", icon:2, ids:[13,101,102,103]},
    {name:"Rawls and justice", icon:3, ids:[104]},
    {name:"Moral sentiment and self-interest", icon:4, ids:[105,14]}
  ],
  [
    {name:"Utilitarianism", icon:5, ids:[15,106,16,17,18,107,108,109,19]},
    {name:"Kantian ethics", icon:6, ids:[20,110,21,111]}
  ],
  [
    {name:"Nietzsche and moral power", icon:7, ids:[22,23,112,24]},
    {name:"Existentialism", icon:8, ids:[115,113,114,25,116,26]}
  ],
  [
    {name:"Environmental ethics and policy", icon:9, ids:[27,28,117,118,32]},
    {name:"Land ethics and intrinsic value", icon:10, ids:[29,34]},
    {name:"Anthropocentrism", icon:11, ids:[119]},
    {name:"Biocentrism", icon:20, ids:[120]},
    {name:"Ecocentrism", icon:12, ids:[30,121]},
    {name:"Deep ecology and animal ethics", icon:13, ids:[31,122]},
    {name:"Ethics of future generations", icon:14, ids:[33]}
  ],
  [
    {name:"Feminist ethics and power", icon:15, ids:[35,36,123,124,39,126]},
    {name:"Intersectionality and identity", icon:16, ids:[37,38,125]},
    {name:"Care and feminist responsibility", icon:17, ids:[127,128,40]},
    {name:"Queer ethics and virtue", icon:18, ids:[41,129,130]},
    {name:"Justice, mercy and improvisation", icon:19, ids:[42,131]}
  ]
];

window.LORE_COMPARISON = {
  type:"compare",
  title:"The clinic's waiting list",
  prompt:"A clinic may lose weekend funding. You can report the actual wait or claim it was shorter to keep the service open. Imagine the false report is likely to save the service this year. Try each lens.",
  options:[
    {label:"Utilitarianism", title:"Compare the expected effects of each option",
      feedback:"Keeping the clinic open helps patients. The calculation must also consider misallocated funding, lost trust, and honest alternatives. A short-term gain can be outweighed by longer-term harms.",
      cells:[["If you misreport","Weekend care may continue this year."],["Who else is affected?","Other clinics, future patients, and people allocating funds.",true],["What could change the judgment?","New evidence about harm, trust, or accessible alternatives."]]},
    {label:"Kantian ethics", title:"Test the rule and respect people's agency",
      feedback:"Try universalizing the rule ‘misstate the wait when it helps my clinic.’ The strategy relies on funders accepting claims as truthful, a practice the general rule would undermine.",
      cells:[["Personal rule","Use a misleading report to protect funding."],["Everyone’s rule","A clinic may misreport if it expects to benefit.",true],["Who needs an informed choice?","Funders and patients making decisions from the report."]]}
  ],
  check:["Suppose the false report is now guaranteed to keep the clinic open. Which consideration still distinguishes Kant's test here?",
    ["Whether a general practice of misleading reports would undermine trust in the reports","How many additional patients could be treated","How much harm comes from losing weekend care"],
    ["Yes. Kant asks what happens to the rule and the practice it depends on when anyone can follow it.", "Headcount helps estimate consequences. Kant's test asks whether the rule can be generalized.", "This matters to a utilitarian comparison. Kant also asks whether the rule can be coherently adopted by everyone."]]
};
