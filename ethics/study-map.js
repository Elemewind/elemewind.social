/* Each theory trail lists existing lesson IDs in suggested study order. */
window.LORE_MAP = [
  [
    {
      "name": "Ethics: foundations and moral reasoning",
      "icon": 0,
      "ids": [
        200,
        201,
        202,
        215,
        216
      ],
      "intro": "Distinguish moral practices, ethical arguments, facts, values and the branches of ethics."
    },
    {
      "name": "Choice, freedom and moral dilemmas",
      "icon": 24,
      "ids": [
        210,
        211,
        212,
        214,
        213
      ],
      "intro": "Examine real alternatives, constraints, conflicting duties and the difference between intended and unintended effects."
    },
    {
      "name": "Seven threats to ethics",
      "icon": 26,
      "ids": [
        217,
        218
      ],
      "intro": "Investigate challenges to moral truth, motivation, freedom and authority."
    },
    {
      "name": "Comparing theories and constructing answers",
      "icon": 22,
      "ids": [
        203,
        204
      ],
      "intro": "Build a reasoned answer rather than simply recalling a philosopher's name."
    }
  ],
  [
    {
      "name": "Aquinas and natural law",
      "icon": 1,
      "ids": [
        100,
        11,
        12
      ],
      "intro": "Explore Christian revelation, rationally understood purposes, moral goods and their application."
    },
    {
      "name": "Social contract theory and justice",
      "icon": 2,
      "ids": [
        101,
        102,
        103,
        13,
        104
      ],
      "intro": "Compare security, rights, collective self-rule and impartial justice."
    },
    {
      "name": "Self-interest, sympathy and Hume",
      "icon": 4,
      "ids": [
        14,
        105
      ],
      "intro": "Distinguish mutual advantage from moral concern and ask what motivates ethical action."
    }
  ],
  [
    {
      "name": "Utilitarianism: Bentham, Mill and applications",
      "icon": 5,
      "ids": [
        15,
        106,
        16,
        17,
        18,
        107,
        108,
        109,
        19
      ],
      "intro": "Develop the principle of utility, learn the calculus, compare variants, apply the theory and examine its limitations."
    },
    {
      "name": "Kantian ethics: duty, reason and moral law",
      "icon": 6,
      "ids": [
        20,
        110,
        21,
        111
      ],
      "intro": "Understand good will, imperatives, autonomy, the formulations of the moral law and the postulates."
    }
  ],
  [
    {
      "name": "Nietzsche: morality, power and value creation",
      "icon": 7,
      "ids": [
        22,
        23,
        112,
        24
      ],
      "intro": "Explore the crisis of inherited values, ressentiment, asceticism and life affirmation."
    },
    {
      "name": "Existentialism: freedom, authenticity and responsibility",
      "icon": 8,
      "ids": [
        113,
        114,
        25,
        115,
        116,
        26
      ],
      "intro": "Compare Kierkegaard, Heidegger, Sartre and Beauvoir through choice and situated freedom."
    }
  ],
  [
    {
      "name": "Environmental ethics: science, policy and justice",
      "icon": 9,
      "ids": [
        27,
        28,
        117,
        118,
        32
      ],
      "intro": "Distinguish evidence from value judgments and apply ethical theories to environmental policy."
    },
    {
      "name": "Nature's moral value and environmental perspectives",
      "icon": 10,
      "ids": [
        29,
        119,
        120,
        121,
        30,
        31,
        34,
        122
      ],
      "intro": "Compare human-centered, life-centered and ecosystem-centered ethical reasoning, land ethics and animal ethics."
    },
    {
      "name": "Responsibilities to future generations",
      "icon": 14,
      "ids": [
        33
      ],
      "intro": "Examine obligations across generations, objections, rights, care and sustainable living."
    }
  ],
  [
    {
      "name": "Feminist ethics: power, inequality and identity",
      "icon": 15,
      "ids": [
        35,
        36,
        123,
        124,
        37,
        38,
        125,
        39,
        126
      ],
      "intro": "Understand gendered power, structural inequality, identity and feminist criticisms of moral theory."
    },
    {
      "name": "Care ethics and feminist responsibility",
      "icon": 17,
      "ids": [
        127,
        128,
        40
      ],
      "intro": "Explore relationships, dependency, the distribution of obligations and unequal power."
    },
    {
      "name": "Queer ethics: dignity, virtue, justice and mercy",
      "icon": 18,
      "ids": [
        41,
        129,
        130,
        42,
        131
      ],
      "intro": "Examine variation, assimilation, character and contextual ethical judgment."
    }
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
