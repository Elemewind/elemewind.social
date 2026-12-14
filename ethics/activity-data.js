/* Original practice situations. Keys are the existing lesson IDs. */
function forestDiagram([people, creek, trees]) {
  return `<svg class="forest-diagram" viewBox="0 0 488 132" aria-hidden="true" focusable="false">
    <path class="forest-land" d="M0 110H35V101H91V112H163V105H225V114H303V103H380V109H430V98H488V132H0Z"/>
    <path class="forest-link ${creek ? "in-view" : ""}" d="M139 75H192 M294 75H347"/>
    <g class="forest-node ${people ? "in-view" : ""}">
      <path d="M28 53H128V103H28Z" />
      <path d="M19 62H36V53H49V44H62V35H94V44H107V53H120V62H137 M62 103V77H92V103" fill="none" />
      <path d="M36 74h14v14H36z M105 74h14v14h-14z" />
    </g>
    <g class="forest-node ${creek ? "in-view" : ""}">
      <path d="M201 40H288V55H260V69H245V84H278V102H212V88H227V66H243V55H201Z" />
    </g>
    <g class="forest-node ${trees ? "in-view" : ""}">
      <path d="M357 85H384V111H397V85H427V71H413V50H402V29H381V50H370V71H357Z" />
      <path d="M424 91H439V110H452V91H471V79H462V62H450V47H440V62H428V79H420Z" />
    </g>
  </svg>`;
}

window.LORE_ACTIVITIES = {
  201: {
    type: "classify",
    title: "Notice what kind of statement you are making",
    prompt: "An elevator is out of service in the building where class meets. Sort what students say at the next meeting.",
    categories: ["Describes what is happening", "Judges what ought to happen"],
    items: [
      { prompt: "Three classrooms are reachable only by stairs today.", answer: 0,
        feedback: ["You could check the building and see whether this is true.", "This tells us what access currently looks like. A further statement can say why that situation is unfair."] },
      { prompt: "Classes should move somewhere all students can reach.", answer: 1,
        feedback: ["To justify ‘should,’ explain why students deserve access and what the school can reasonably provide.", "This makes a claim about what the school ought to do. The first statement helps show why it matters."] },
      { prompt: "Students missed a quiz because the elevator was out.", answer: 0,
        feedback: ["This describes an effect you could investigate. It can support a judgment about what should change.", "A consequence can be morally important and still be a fact about what happened."] }
    ]
  },
  11: {
    type: "classify",
    title: "Why is the lamp on?",
    prompt: "May brownout, kaya binuksan mo ang rechargeable lamp. Sort each explanation into what makes the result happen or what the action is for.",
    categories: ["How it happens", "What it is for"],
    items: [
      { prompt: "The battery sends current through the lamp.", answer: 0,
        feedback: ["That names the process that produces light. Aristotle calls this kind of explanation an efficient cause.", "Electric current explains how the light comes on. Ask what you wanted the light for to identify the purpose."] },
      { prompt: "You turn on the lamp so your sibling can finish reading.", answer: 1,
        feedback: ["Finishing the book is the goal you have in mind. The battery and circuit explain how the light gets there.", "That names the end the action is directed toward, or its final cause."] },
      { prompt: "A neighbor rings the bell to warn people about rising water.", answer: 1,
        feedback: ["If the question were how the sound is produced, the vibrating bell would matter. This sentence gives the reason for ringing it.", "Warning the neighbors is the point of the action. The same event can have a mechanism and a purpose."] }
    ],
    check: ["A class plants shade trees so future students have a cooler courtyard. Which phrase names the final cause?",
      ["A cooler courtyard for future students", "Roots taking up water", "Students digging holes"],
      ["Correct. A cooler courtyard is the end the class is aiming at.", "Water uptake explains how the tree grows. Look for what the whole planting project is for.", "Digging helps produce the result. Ask what the students hope the result will achieve."]]
  },
  12: {
    type: "compare",
    title: "Trace an action back to a good",
    prompt: "Open each example and follow how a good becomes a reason for a concrete decision.",
    flow: true,
    options: [
      { label: "Keep a footbridge open", title: "First check whether the bridge is safe",
        feedback: "A natural-law analysis starts with something worth protecting. Practical judgment still has to work out what protects it here.",
        cells: [["Human good", "Life and bodily safety"], ["Moral principle", "Protect people from foreseeable danger"], ["Choice here", "Close the damaged bridge and provide a safe detour", true]] },
      { label: "Share an exam schedule", title: "Give everyone accurate information",
        feedback: "The broad principle still needs a decision about timing, audience and accessibility. This step is case-based reasoning.",
        cells: [["Human good", "Knowledge and participation"], ["Moral principle", "Support learning and honest cooperation"], ["Choice here", "Send the updated schedule in formats the class can access", true]] }
    ]
  },
  13: {
    type: "compare",
    title: "A new community without shared rules",
    prompt: "Imagine families moving into a settlement with one well and no government. Explore what each thinker would worry about first.",
    options: [
      { label: "Hobbes", title: "Can anyone trust the agreement?",
        feedback: "Kung walang enforcement, even people who prefer peace have reason to fear that others will break their promises.",
        cells: [["Problem", "Mutual insecurity", true], ["Response", "Authorize a common power to enforce the rules"], ["Purpose", "Make peace and cooperation possible"]] },
      { label: "Locke", title: "Who protects rights when a dispute happens?",
        feedback: "People already have rights. Consent makes a limited authority legitimate when it protects those rights.",
        cells: [["Problem", "People judge their own disputes", true], ["Response", "Create an impartial authority through consent"], ["Purpose", "Protect life, liberty and property"]] },
      { label: "Rousseau", title: "Whose interests do the rules serve?",
        feedback: "If the wealthiest families write rules for themselves, everyone else obeys someone else's will. The general will is directed toward the common good.",
        cells: [["Problem", "Dependence on powerful private interests", true], ["Response", "Citizens make laws together as equals"], ["Purpose", "Collective self-rule and the common good"]] }
    ],
    check: ["The community has a strong enforcer, but the richest families still make laws only for their benefit. Which concern best matches Rousseau?",
      ["A common authority needs more power", "The laws should express an interest shared by citizens", "Only the owners of the well can decide"],
      ["That is closer to the problem Hobbes foregrounds. Here, enforcement works and the purpose of the rules is in question.", "Correct. A powerful authority alone cannot make private advantage into the common good.", "Ownership alone does not tell us whether citizens govern themselves on equal terms."], 1]
  },
  104: {
    type: "branch",
    title: "Write the rule before you know your place",
    prompt: "Your town is planning storm shelters. Choose an access rule before finding out where you will live.",
    start: "rule",
    scenes: {
      rule: { title: "Choose a shelter rule", text: "You know how the shelters work. You don't know your income, neighborhood, or mobility needs.",
        options: [
          { label: "First come, first served", feedback: "Everyone faces the same queue. Their ability to reach it can differ.", next: "queue" },
          { label: "Reserve accessible places and offer free transport", feedback: "This plan sets aside resources so more people can actually use the shelters.", next: "access" },
          { label: "Give priority to households that paid more taxes", feedback: "Past payments decide who gets protected first.", next: "tax" }
        ] },
      queue: { title: "Your position is revealed", text: "You use a wheelchair and live far from the shelter. Would you accept this rule before knowing your place, when an equal queue may give you no practical chance to enter?" },
      access: { title: "Your position is revealed", text: "You use a wheelchair and live far from the shelter. Transport and accessible space now matter. Would you still accept this plan if you lived next door and occasionally had to wait?" },
      tax: { title: "Your position is revealed", text: "You have a low income and live far from the shelter. Could you justify lower priority to someone in your position? Behind the veil of ignorance, you must choose without knowing your own advantage." }
    }
  },
  15: {
    type: "allocate",
    title: "Split the barangay's heat-relief budget",
    prompt: "You have four credits and two projects serving different residents. Move the slider. All welfare scores, headcounts and effects are illustrative. Compare how much each extra credit helps, pati kung sino ang napapabayaan.",
    sliderLabel: "Credits for school shade",
    total: 4,
    start: 4,
    plans: [
      { name: "School shade", values: [
        [0, 9, 0, "Students stay in full sun."],
        [10, 5, 25, "Shade covers the lunchtime queue."],
        [16, 2, 50, "Two waiting areas get shade."],
        [19, 1, 75, "A third waiting area gets shade."],
        [21, 0, 100, "Every waiting area gets shade."]
      ] },
      { name: "Home cooling support", values: [
        [0, 26, 0, "High-risk residents go without support."],
        [12, 14, 3, "The three most urgent homes get help."],
        [21, 5, 6, "More high-risk homes get help."],
        [27, 2, 9, "Most urgent cases are covered."],
        [30, 0, 12, "All households in the program are covered."]
      ] }
    ],
    check: ["Four credits on shade reach 100 people. Why can spending two credits on each project yield greater net welfare?",
      ["The needs at home count only if they outnumber the students", "The split prevents substantial harm and still creates benefit at school", "The same budget always produces the same welfare"],
      ["Counting people alone misses the severity of their needs. Look at the harm prevented and the size of the benefit.", "Correct. The gain in home cooling and the harm it prevents outweigh the lost shade benefits in this model.", "Cost stays constant. The effects depend on where the credits go."], 1]
  },
  16: {
    type: "compare",
    title: "What makes an experience valuable?",
    prompt: "Imagine someone has often enjoyed both a snack break and a music workshop. They keep choosing the workshop even though it takes more effort. Compare two ways to interpret that choice.",
    options: [
      { label: "Compare intensity and duration", title: "Bentham's approach asks about the amount of pleasure",
        feedback: "Intensity and duration are two of Bentham's considerations. A snack break may give strong immediate pleasure; the workshop may produce effects that last.",
        cells: [["Snack break", "Immediate comfort"], ["Workshop", "Satisfaction that may grow with skill"], ["Evidence to ask for", "How intense and how lasting is each effect?", true]] },
      { label: "Compare different kinds of enjoyment", title: "Mill also asks what kind of activity gives the pleasure",
        feedback: "Mill takes seriously the preferences of people who know both experiences. Learning and exercising abilities can be part of what makes a pleasure valuable even when it takes effort.",
        cells: [["Snack break", "Sensory pleasure"], ["Workshop", "Creative and intellectual enjoyment"], ["Evidence to ask for", "What do people familiar with both experiences consistently value?", true]] }
    ]
  },
  18: {
    type: "compare",
    title: "Who belongs in the welfare calculation?",
    prompt: "A school considers switching suppliers to save money. The cheaper option relies on practices that cause animals sustained distress. Compare two ways to draw the boundary of the decision.",
    options: [
      { label: "Count only people", title: "Some effects disappear from view",
        feedback: "Savings and student benefits matter. If the capacity to suffer is morally relevant, leaving animals out removes a cost that belongs in the comparison.",
        cells: [["Students", "Potentially lower prices", true], ["Animals", "Distress left out"], ["Decision", "The cheaper option looks more favorable"]] },
      { label: "Count everyone affected who can suffer", title: "Comparable suffering gets considered",
        feedback: "This reflects the impartiality behind the animal case in Rachels and Rachels. Counting a being's suffering leaves the relative magnitude of the other effects open.",
        cells: [["Students", "Potentially lower prices"], ["Animals", "Sustained distress enters the comparison", true], ["Decision", "Compare the savings with the harm and look for alternatives"]] }
    ]
  },
  20: {
    type: "compare",
    title: "Same action, different motive",
    prompt: "Three classmates return the same lost wallet. Select what each person was thinking.",
    flow: true,
    options: [
      { label: "I might get a reward", title: "The action agrees with duty",
        feedback: "The owner still gets their wallet. Kant asks whether the reason for acting comes from duty itself.",
        cells: [["Motive", "Get a reward", true], ["Action", "Return the wallet"], ["If nobody rewards them", "Their stated reason goes away"]] },
      { label: "I want everyone to like me", title: "Approval is doing the work",
        feedback: "Even a socially helpful action may come from a motive that depends on what others think.",
        cells: [["Motive", "Win approval", true], ["Action", "Return the wallet"], ["If nobody sees them", "Their stated reason goes away"]] },
      { label: "The owner is entitled to it", title: "They act from duty",
        feedback: "Ibabalik pa rin kahit walang nakakakita. For Kant, acting out of respect for a moral obligation gives the action its distinctive moral worth.",
        cells: [["Motive", "Respect the obligation", true], ["Action", "Return the wallet"], ["If nobody sees them", "Their reason still holds"]] }
    ]
  },
  21: {
    type: "compare",
    title: "Turn a personal rule into everybody's rule",
    prompt: "You need to borrow money. Test two maxims, or personal rules, by imagining them as rules everyone acts on.",
    flow: true,
    options: [
      { label: "Promise repayment even when I plan to break it", title: "The rule undermines its own purpose",
        feedback: "The false promise works only while the lender trusts promises. Generalize the rule and you undermine the very practice the deception needs.",
        cells: [["My rule", "Use a false promise to get money"], ["Everyone's rule", "Anyone needing money may falsely promise repayment"], ["Result", "Promises of repayment lose their credibility", true]] },
      { label: "Ask honestly and let the lender decide", title: "The request still makes sense",
        feedback: "The lender can make an informed choice. Whether you obtain the money is a different question from whether the rule can be a universal practice.",
        cells: [["My rule", "Explain what I can really repay"], ["Everyone's rule", "Borrowers disclose true repayment intentions"], ["Result", "Honest requests and informed decisions remain possible", true]] }
    ],
    check: ["A dishonest borrower says their loan will have good consequences. What does Kant's universalization test ask first?",
      ["Whether most people would approve", "Whether the borrower ends up happier", "Whether false promises can work as a universal practice"],
      ["Majority approval is a survey. Kant asks whether the rule can coherently be adopted by everyone.", "The test concerns the rule behind the choice, even if this borrower benefits.", "Correct. The maxim relies on a practice that would lose its function if the maxim were universal."], 2]
  },
  23: {
    type: "compare",
    title: "Who gets to name a virtue?",
    prompt: "Imagine two groups describing the same powerful local leader. Read the evaluations side by side in your mind and ask whose position each word expresses.",
    options: [
      { label: "The ruling circle", title: "‘Good’ begins with what the powerful admire in themselves",
        feedback: "Nietzsche's master morality contrasts noble self-affirmation with what it sees as ordinary or low.",
        cells: [["Admires", "Pride and strength", true], ["Calls the opposite", "Low or common"], ["Starts from", "Self-affirmation by the powerful"]] },
      { label: "People subject to that power", title: "The same traits take on a different moral meaning",
        feedback: "In Nietzsche's genealogy, resentment can motivate a reversal that first names the powerful evil and then values qualities like humility.",
        cells: [["Admires", "Humility and patience"], ["Calls the opposite", "Evil", true], ["Starts from", "A reaction to domination"]] }
    ]
  },
  115: {
    type: "branch",
    title: "Decide how to answer the club president",
    prompt: "The club asks you to cut a member from the program because the sponsor dislikes them. You could lose a position you need if you object.",
    start: "request",
    scenes: {
      request: { title: "The president wants your answer", text: "Anong sasabihin mo?",
        options: [
          { label: "‘I have no choice. I’m just following orders.’", feedback: "That describes a real pressure and presents your response as if it were already decided for you.", next: "orders" },
          { label: "‘I disagree. Can we review the decision together?’", feedback: "You take responsibility for objecting and ask others to share the decision.", next: "objection" },
          { label: "‘I will comply because I need the position.’", feedback: "You acknowledge a decision made under pressure. Owning the choice leaves its effect on the excluded member open to ethical criticism.", next: "comply" }
        ] },
      orders: { title: "Can you name the choice you are making?", text: "Sartre calls it bad faith when a person treats a role as if it removes their agency. The sponsor's power makes alternatives costly, and those costs belong in your description of the situation." },
      objection: { title: "The president asks for a next step", text: "You still need to decide how to involve the excluded member.",
        options: [
          { label: "Ask what outcome and support the member wants", feedback: "Their ability to shape the response matters alongside your freedom to raise the objection.", next: "solidarity" },
          { label: "Decide on their behalf and announce it", feedback: "Your willingness to object matters. Taking over the decision can still shrink the member's room to act.", next: "speaking" }
        ] },
      comply: { title: "What responsibility stays with you?", text: "The practical constraint is real. Beauvoir's situated freedom asks how your circumstances limit your choices and what your decision does to someone else's freedom." },
      solidarity: { title: "Help widen someone else's choices", text: "For Beauvoir, taking others' freedom seriously means noticing the concrete conditions that let people act for themselves." },
      speaking: { title: "A supportive intention can have a limiting effect", text: "Ask how the member can participate in the decision. A response that protects your sense of agency may still leave their situation unchanged." }
    }
  },
  27: {
    type: "classify",
    title: "Facts and values at the forest edge",
    prompt: "The town is deciding whether to build a road through the forest. Sort the statements a council might hear.",
    categories: ["Evidence about the situation", "Judgment about what should happen"],
    items: [
      { prompt: "Field surveys show the road would fragment the habitat.", answer: 0,
        feedback: ["The surveys provide evidence the council can examine.", "This predicts an effect. You need a further value judgment to decide how much avoiding that effect matters."] },
      { prompt: "The town should preserve the wildlife corridor even if the road costs more.", answer: 1,
        feedback: ["An estimate could show the actual costs. The word ‘should’ weighs one priority against another.", "This gives habitat protection priority under a specified trade-off."] }
    ]
  },
  28: {
    type: "compare",
    title: "Three reasons a river decision could matter",
    prompt: "A developer proposes taking water from a river for a housing project. Compare the questions a council might ask before deciding.",
    options: [
      { label: "Natural law", title: "Which human goods make the decision matter?",
        feedback: "Start from goods such as life and the conditions for a healthy community. Then ask what practical choice safeguards those goods.",
        cells: [["Reason", "Safe water sustains life", true], ["Look for", "A plan that supports human flourishing"], ["Question", "Can both neighborhoods meet basic needs?"]] },
      { label: "Utilitarianism", title: "Whose welfare changes, and by how much?",
        feedback: "The housing benefits and the loss of reliable downstream water both enter the comparison, along with other foreseeable effects.",
        cells: [["Reason", "Consequences affect overall welfare", true], ["Look for", "Benefits and harms across affected people"], ["Question", "Which feasible plan has the best effects overall?"]] },
      { label: "Rights and justice", title: "What would a fair agreement have to protect?",
        feedback: "A plan can generate benefits and still raise questions about basic entitlements and unequal burdens.",
        cells: [["Reason", "Downstream residents have interests and claims", true], ["Look for", "Consent, fair process and protections"], ["Question", "Who loses access and who has a voice?"]] }
    ]
  },
  30: {
    type: "compare",
    title: "Three ways to look at one forest",
    prompt: "A proposed drainage channel would change this forest. Select a lens to see what it treats as morally significant in its own right.",
    map: forestDiagram,
    options: [
      { label: "Anthropocentrism", title: "Start with the people who depend on the forest",
        feedback: "Flood protection, drinking water and livelihoods can give a human-centered view strong reasons to protect the forest.",
        cells: [["Village", "People's health, safety and livelihoods", true], ["Creek and canopy", "Water regulation and shade benefit people"], ["Living things", "Trees and fish matter here through their effects on people"]] },
      { label: "Biocentrism", title: "Include individual living beings",
        feedback: "A tree or fish has a good of its own. Tingnan kung paano maaapektuhan ang buhay nito, even where humans receive no benefit.",
        cells: [["Village", "Humans are living beings too", true], ["Creek and canopy", "Conditions that enable organisms to live"], ["Living things", "Individual trees, fish and other organisms", true]] },
      { label: "Ecocentrism", title: "Look at the integrity of the whole system",
        feedback: "The links among water, soil, species and the community matter. A decision can help some individuals while weakening the forest system.",
        cells: [["Village", "Part of the larger system"], ["Creek and canopy", "Watershed, nutrients, habitat links and resilience", true], ["Living things", "Populations and their relationships", true]] }
    ],
    check: ["Which argument most clearly uses an ecocentric lens?",
      ["The forest protects nearby houses from floods", "Every individual tree has a good of its own", "Fragmentation weakens the watershed and the relationships that sustain the forest"],
      ["This is a strong human-centered reason. Where does the argument locate the value that makes the forest worth protecting?", "This focuses on individual living beings, a biocentric reason. Ecocentrism brings whole systems and relationships into view.", "Correct. The argument values the functioning of the ecological whole."], 2]
  },
  33: {
    type: "compare",
    title: "Who lives with the decision later?",
    prompt: "The town can save money this year by draining a wetland to open a parking area. Follow each option through time.",
    flow: true,
    options: [
      { label: "Develop the wetland", title: "Current gains can leave future constraints",
        feedback: "People in the future cannot weigh in on a choice that may restrict their options. What can justify shifting the costs to them?",
        cells: [["This year", "Cheaper parking project"], ["Over time", "Lost flood absorption and habitat"], ["Future residents", "Fewer options and higher adaptation costs", true]] },
      { label: "Reuse already paved land", title: "Keep more options open",
        feedback: "Future interests enter decisions through current stewardship. The extra cost today also matters and deserves to be named.",
        cells: [["This year", "Higher redesign costs", true], ["Over time", "Wetland keeps absorbing water"], ["Future residents", "Inherit greater capacity to manage flooding"]] }
    ]
  },
  37: {
    type: "compare",
    title: "Which experiences does the policy notice?",
    prompt: "A school wants to respond to repeated comments questioning students' competence. A Filipina student with a disability hears comments that mix assumptions about gender, ethnicity and disability. Compare how the school could investigate.",
    options: [
      { label: "Track only one category per incident", title: "A narrow record can miss the pattern",
        feedback: "One incident can draw on several expectations at once. A form that requires choosing just one may hide the kind of treatment the student faces.",
        cells: [["Record", "One separate category"], ["Blind spot", "How different expectations shape the same interaction", true], ["Consequence", "The overall pattern can go unnoticed"]] },
      { label: "Record context and overlapping patterns", title: "Intersectionality makes the combined experience visible",
        feedback: "Ask whose accounts fall through the existing categories and how institutions contribute. A pattern of small incidents can affect participation and confidence.",
        cells: [["Record", "The student's account and repeated contexts", true], ["Investigation", "Look at interacting assumptions and effects"], ["Consequence", "The school can address patterns it previously missed"]] }
    ]
  },
  124: {
    type: "compare",
    title: "Same rule, different room to participate",
    prompt: "A student organization wants more people at its meetings. Compare three policies for a student who has unpaid care duties at home and another student whose evenings are generally free.",
    options: [
      { label: "One required evening slot", title: "The same rule can carry different costs",
        feedback: "On paper, parehong rule. In practice, only one student can reliably attend without finding someone to cover care work.",
        cells: [["Evenings usually free", "Can attend and vote"], ["Evening care duties", "Often absent and unable to vote", true], ["Policy", "Same schedule and same attendance rule"]] },
      { label: "Rotate meeting times and allow remote input", title: "The redesign addresses the participation barrier",
        feedback: "The accommodation changes the conditions for joining in. Check for new barriers such as internet or daytime work.",
        cells: [["Evenings usually free", "Can attend some sessions and reply online"], ["Evening care duties", "Gains alternatives and a way to be heard", true], ["Policy", "Change when and how input is accepted"]] },
      { label: "Exempt caregivers from meetings", title: "Relief can coexist with exclusion",
        feedback: "The exemption helps with the attendance burden. Without a voice in decisions, it can leave the original power imbalance intact.",
        cells: [["Evenings usually free", "Can attend, propose changes and vote"], ["Evening care duties", "No attendance penalty, limited decision-making", true], ["Policy", "Remove the penalty without changing who has a voice"]] }
    ],
    check: ["Why might a caregiver exemption leave a structural barrier in place?",
      ["The exemption lets caregivers avoid a penalty but gives them no real chance to influence decisions", "Every accommodation automatically creates a new injustice", "A scheduling rule can affect only attendance"],
      ["Correct. Ask who can participate in the decision as well as who is excused.", "Compare what the actual policies do. Some accommodations expand access, while others leave specific barriers in place.", "Attendance can shape who proposes ideas, votes and influences policy. Follow those effects."]]
  },
  125: {
    type: "branch",
    title: "Respond to a story that follows a classmate",
    prompt: "A classmate speaks softly in meetings. Others describe her as someone who has nothing to contribute. You know she led the research and asked that ideas be shared in writing.",
    start: "story",
    scenes: {
      story: { title: "Which response could shift the story?", text: "The team is deciding who should present the research.",
        options: [
          { label: "Praise her for succeeding despite being quiet", feedback: "This offers praise while still implying that a quiet person starts out less capable.", next: "praise" },
          { label: "Share her research contribution with permission and offer a written presentation option", feedback: "You make specific evidence visible and create space for how she chooses to participate.", next: "counterstory" },
          { label: "Privately tell her to speak up more", feedback: "She might welcome practical support. Here, the group story and its expectations go unexamined.", next: "coach" }
        ] },
      praise: { title: "Ask what the praise assumes", text: "A counterstory can challenge the stereotype itself and make room for the person’s actual commitments and abilities." },
      counterstory: { title: "Link a counterstory to practice", text: "A credible account can contest the damaging story. A different way to participate gives people a chance to act on the better account." },
      coach: { title: "Ask who is expected to change", text: "Individual coaching may help. If the group stops treating a single style of speaking as proof of competence, it can also change the conditions that sustain the damaging story." }
    }
  },
  39: {
    type: "compare",
    title: "Run a fairness test with the details restored",
    prompt: "A hiring board rates candidates by years of uninterrupted paid work. Follow how three existing theories look when care work and bargaining power enter the picture.",
    options: [
      { label: "Social contract", title: "Who could influence the rule?",
        feedback: "If the negotiators are imagined as fully independent, dependent people and those doing care work can drop out of the picture.",
        cells: [["Useful question", "What terms could people agree to?"], ["Restore the context", "Who can actually negotiate or refuse?", true], ["Test", "Consider candidates with limited bargaining power"]] },
      { label: "Utilitarianism", title: "Whose welfare and effort enter the count?",
        feedback: "A welfare calculation can miss caregivers' costs and take existing preferences as given. Count the work and ask how the conditions formed those preferences.",
        cells: [["Useful question", "How does the rule affect welfare?"], ["Restore the context", "Include unpaid work and excluded applicants", true], ["Test", "Compare whose burdens increase under each rule"]] },
      { label: "Kantian ethics", title: "Can people act as equals under these conditions?",
        feedback: "A principle of respect can help challenge unfair treatment. Ask what actual opportunities people have to use their agency.",
        cells: [["Useful question", "Does the practice respect persons?"], ["Restore the context", "Relationships and dependence shape available choices", true], ["Test", "Check whether the rule treats care obligations as irrelevant"]] }
    ]
  },
  127: {
    type: "compare",
    title: "A duty that keeps falling to one person",
    prompt: "Siblings take turns checking in on a grandparent. One sibling quietly covers missed visits and is running out of time for their own needs.",
    options: [
      { label: "Focus on the grandparent’s needs", title: "Care notices the person in the particular situation",
        feedback: "A general check-in rule gives little guidance about which help is wanted, who knows how to give it, or what the relationship requires.",
        cells: [["Notice", "A specific person relies on reliable visits", true], ["Ask", "What kind of help do they want?"], ["Respond", "Work out a reliable arrangement together"]] },
      { label: "Focus on how care is distributed", title: "Someone also needs to care for the caregiver",
        feedback: "Taking care seriously makes the invisible work and the caregiver's vulnerability visible. Changing the schedule can share responsibility.",
        cells: [["Notice", "The same sibling keeps filling gaps", true], ["Ask", "Who has time, money or nearby support?"], ["Respond", "Share tasks and build backup coverage"]] }
    ]
  },
  129: {
    type: "classify",
    title: "Conduct or conformity?",
    prompt: "A community center is choosing which couples it will recognize at a family event. Decide what each concern actually evaluates.",
    categories: ["Conduct and its effects", "Conformity to expectations"],
    items: [
      { prompt: "‘The couple does not look like the couples we are used to honoring.’", answer: 1,
        feedback: ["This gives no evidence about how people treat each other. It compares the couple with an accustomed pattern.", "Correct. Unfamiliarity tells us about a social expectation; it doesn't establish harm."] },
      { prompt: "‘One partner keeps sharing the other's private messages after being asked to stop.’", answer: 0,
        feedback: ["That concerns trust, privacy and accountability. Those considerations apply across different kinds of relationships.", "Sharing private messages over an objection affects another person independently of how conventional the couple looks."] },
      { prompt: "‘They listen to each other, but they never agreed to the customary ceremony.’", answer: 1,
        feedback: ["Listening is about conduct. Here the implied objection is that they skipped a custom, so look at what actually prompts the criticism.", "Yes. The implied criticism is about a custom. You can ask separately what matters about the care they show."] }
    ],
    check: ["A policy excludes a couple solely because their relationship is unfamiliar. Which question redirects the discussion toward ethical responsibility?",
      ["Would the couple be accepted if they appeared more conventional?", "What concrete harm or unfairness is the policy addressing or causing?", "How long has the majority held its view?"],
      ["This keeps conformity as the price of recognition. Ask what people actually do and how others are affected.", "Correct. Ethical evaluation can examine treatment, justice and harm, including harm caused by the policy.", "A tradition's age can explain its influence. It does not by itself justify exclusion."], 1]
  },
  130: {
    type: "compare",
    title: "What does care look like in a relationship?",
    prompt: "Two adults disagree about whether to tell friends they are a couple. Look at how each possible response expresses character.",
    options: [
      { label: "Make the announcement without checking", title: "An important conversation gets bypassed",
        feedback: "A generous motive can coexist with an action that overlooks another person's vulnerability. Ask who has the power to make a decision that both will live with.",
        cells: [["Choice", "One makes the decision"], ["Effect", "The other loses control of private information", true], ["Character question", "Did this show care and respect?"]] },
      { label: "Talk through the risks and decide together", title: "Honesty and attentiveness shape the response",
        feedback: "Virtue analysis asks what kind of relationship people build through their conduct. The same standards of care can apply across different kinds of relationships.",
        cells: [["Choice", "Each person explains their concerns"], ["Effect", "Both have a say in the decision", true], ["Character question", "How are honesty and concern put into practice?"]] }
    ]
  },
  42: {
    type: "branch",
    title: "Make a fair response when the script runs out",
    prompt: "A family gathering uses a fixed guest list. A relative tells you privately that the rule leaves their partner out and that discussing it publicly could expose them to harassment.",
    start: "response",
    scenes: {
      response: { title: "How do you respond first?", text: "Consider both the exclusion and the relative's safety.",
        options: [
          { label: "Apply the list without discussing the impact", feedback: "A clear rule can simplify decisions. Consistent enforcement still leaves you responsible for its effects.", next: "rule" },
          { label: "Tell the organizers everything immediately", feedback: "Your aim is inclusion. Revealing private information can expose the person you mean to support.", next: "speak" },
          { label: "Ask what support the relative wants and what can be shared", feedback: "Listening lets you see what the rule has missed and take the person's vulnerability seriously.", next: "listen" }
        ] },
      rule: { title: "A rule can miss the circumstances", text: "Jennings's discussion of ethical method asks what justice, mercy and neighbor-love require in the actual situation." },
      speak: { title: "Consider who bears the risk", text: "A fairer guest policy is worth pursuing. Decide how to pursue it in a way that respects the person's dignity and privacy." },
      listen: { title: "Adapt the response to the people affected", text: "You might propose that all guests can invite a partner without making anyone disclose details. Context and dialogue shape how a principle such as justice gets put into practice." }
    }
  }
};
