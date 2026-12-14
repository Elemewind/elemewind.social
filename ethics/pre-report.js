/* Original explanations and practice based on the assigned class reviewer. */
(function () {
  "use strict";

  function lesson(id, t, pages, d, l, e, q, a, k, check, reading=[]) {
    const [prompt, correct, distractor, explain, hook] = check;
    return {
      id, g:0, t, d, l, e, q, a, k, reading, optional:false,
      ref:`Reviewer in Ethics ni dannn (Ethics ni Virgi), ${pages} · assigned pre-report reading`,
      guide:{q:prompt,a:correct,b:distractor,explain,hook}
    };
  }

  window.LORE_PRE_REPORT = [
    lesson(210,"Choice, freedom and moral action","pp. 1–2",
      "Choice is deliberating among options. An act puts a decision into practice. Retrospective ethical judgment asks what the person did, what alternatives were genuinely available, and what limits shaped the action.",
      "Bago ka kumilos, nagtitimbang ka ng options. Pagkatapos, pwede mong suriin kung ano talaga ang ginawa mo at kung gaano kalaya ang choice mo.",
      "A classmate considers reporting an unfair deadline. They can stay quiet, talk to the instructor, or ask the class to speak together.",
      "Distinguish deliberation, action and retrospective judgment. How can a constraint matter to responsibility?",
      "Deliberation is weighing possible responses. An action is what the person actually does. Retrospective judgment examines the action in light of the options then available, the agent's reasons and the pressures they faced. A serious constraint can limit agency without necessarily eliminating it.",
      ["free will","internal limits","external limits","retrospective judgment"],
      ["When is a student weighing whether to speak still deliberating?","Before they decide and act","Only after the consequences become clear","Different stages call for different questions. Before acting, ask what could be done. Afterward, examine what was done and how freely it was chosen.","Options → decision → action → judgment."],
      ["External constraints include institutions, money, politics and social expectations. Internal constraints include fear, habits and psychological conditions. Both can shape which options feel possible.",
        "The reviewer also raises a philosophical question about finite agency. If a being lacked needs, limits and anything at stake, what would make choosing meaningful for it? Treat this as an argument to examine. Ordinary choices often look binary, but it helps to ask whether there are more feasible options."]),
    lesson(211,"Trade-offs, dilemmas and hard choices","pp. 2, 4",
      "An advantage–disadvantage comparison weighs likely gains and losses. A dilemma is a conflict in which the available options each carry a serious downside. A Sophie's choice describes a severe forced either-or in which protecting one vital good means sacrificing another.",
      "May choices na kaya mong timbangin sa pros and cons. Sa dilemma, may mahalagang kapalit sa bawat option. Sa Sophie's choice, mabigat ang loss dahil may importanteng bagay kang hindi kayang iligtas pareho.",
      "Your club can combine two events to save money, or use its only budget to keep one essential service running.",
      "Compare a win–win trade-off and a dilemma. How would you recognize a severe forced either-or?",
      "A win–win option benefits both sides in a relevant respect. A win–lose option gives a benefit at another party's cost. In a dilemma, each feasible option carries a serious cost. A severe forced either-or can require sacrificing one of two vital interests while protecting the other.",
      ["win–win","win–lose","dilemma","Sophie's choice"],
      ["Two proposals both require giving up a serious obligation. What makes this a dilemma?","Each feasible option has a serious cost","There happen to be two options","The conflict matters more than the number of options. A small preference between two snacks is an either-or without the same stakes.","Look for the value sacrificed by each option."],
      ["The reviewer uses ‘two horns’ to describe the opposing sides of a dilemma. Basic pros and cons prepare you for Bentham’s more systematic comparison of how benefits and harms affect everyone."]),
    lesson(212,"Double binds and conflicting demands","pp. 2–3",
      "A double bind is a communication trap. The person receives conflicting demands and the setting makes it difficult to point out the contradiction or withdraw. Meeting one demand can count as failing the other.",
      "Parang ‘magsalita ka nang tapat’ pero pinapagalitan ka rin kapag kumontra ka. Ang mahalaga ay yung dalawang utos at kung bakit mahirap ilabas yung conflict.",
      "A club leader tells members to give honest criticism, then singles out anyone who disagrees as disloyal.",
      "Identify the contradictory demands and explain how hidden control, confusion or vagueness can tighten the bind.",
      "Members are asked to speak honestly and treated as disloyal if honesty includes criticism. Power can steer them without an explicit prohibition. Mixed instructions can hide what counts as success, while vague criteria make the stakes difficult to check. Openly clarifying the conflict or enabling a safe exit can loosen the bind.",
      ["double bind","subtle control","deliberate confusion","abstraction"],
      ["A club asks for honest feedback and punishes disagreement. What is the trap?","Satisfying one demand can violate the other","The members have many equally good options","The explicit request and the practical penalty conflict. The power relationship makes free disagreement costly.","Listen for two demands that cannot both be met."],
      ["The reviewer highlights subtle control that steers choices, deliberate confusion that makes instructions hard to follow, and abstraction that hides the concrete consequences. These are diagnostic cues; confusing wording alone does not establish someone intended to manipulate."]),
    lesson(213,"The doctrine of double effect","p. 3",
      "Double effect evaluates an otherwise permissible act with a good effect and a foreseeable harmful side effect. The harm must be unintended and must not be the means to the good effect. There must be a proportionately serious reason to accept it.",
      "Possible na may mabuting goal at may predictable na harm. Tanungin kung kailangan bang sadyain yung harm para makuha ang good effect, at kung sapat yung reason para tanggapin ang risk.",
      "A community relocates a threatened archive during a flood. Moving it saves most materials but can damage a few fragile items.",
      "Use double effect to distinguish a foreseeable side effect from using harm as a means.",
      "Check whether the act is independently permissible, whether the harm is intended, whether the benefit depends on causing that harm, and whether the reason is proportionate. In an archive move, fragile items can be damaged as a side effect even though their damage is not what saves the other items.",
      ["double effect","intention","foreseeability","means","proportionality"],
      ["A foreseeable effect did not help bring about the intended benefit. What next?","Check whether it was unintended, the act is permissible, and there is a proportionate reason","Treat the act as automatically permissible if the person meant well","Intent is one condition. The type of act, the causal role of harm, and the seriousness of the reason also matter.","Trace how the benefit happens, then test proportionality."],
      ["This develops a question about how intention and practical judgment matter. Later, compare Aquinas’s reasoning about acts and Kant’s account of acting from duty."]),
    lesson(214,"Hobson’s choice and Morton’s fork","pp. 3–4",
      "Hobson’s choice offers one real option on a take-it-or-leave-it basis. Morton’s fork allows multiple replies, but treats each reply as a reason to impose the same unwelcome outcome.",
      "Sa Hobson's choice, iisa ang totoong option kung kailangan mo yung service. Sa Morton's fork, magkaiba ang sagot pero iisang bad result ang ipapataw.",
      "One office offers a single appointment. Another office assesses the same extra fee whether customers say they spent or saved their money.",
      "Explain how Hobson’s choice, Morton’s fork and a double bind constrain choice in different ways.",
      "Hobson’s choice narrows the offer to one option plus going without. Morton’s fork sends different answers to the same result. A double bind traps someone between contradictory demands. Describing the structure shows whether the problem lies in the offer, the outcome rule, or the messages.",
      ["Hobson’s choice","Morton’s fork","take it or leave it"],
      ["An official calls spending and saving equally good reasons to impose a fee. What is the structure?","Morton’s fork","Hobson’s choice","Both answers are available. The official changes the reason used to support the same result.","One viable offer versus several routes to the same outcome."],
      ["The reviewer’s traditional tax illustration attributes the fork to John Morton: lavish spending suggests the means to pay, while frugality is treated as evidence of savings. The shared outcome matters to the argument. Compare the separate dilemma lesson for a Sophie's choice."]),
    lesson(215,"Ethos, mores and ethical language","pp. 4–6",
      "Ethos refers here to moral character and disposition. Mores are inherited customs and shared norms. Descriptive ethics records what people believe and do; normative ethics evaluates what they ought to do.",
      "Mores yung nakasanayang patakaran. Ethos yung disposisyon ng taong pwedeng sumunod, kumuwestiyon, o baguhin iyon. Magkaiba ang pagsasabing ‘ganito ang ginagawa’ at ‘ito ang dapat gawin.’",
      "An organization once expected new members to work without a voice. Some members challenge the custom, and the group votes to give newcomers a say.",
      "Explain how ethos can change mores, and distinguish describing a custom from judging it.",
      "Members’ character and commitments can lead them to question and change a customary norm. Looking back tells us which practices changed and how. Calling the old custom unjust requires a normative argument about who deserves a voice. Prevalence alone cannot justify the custom.",
      ["ethos","mores","retrospection","reflection","descriptive ethics","normative ethics"],
      ["Which statement makes a normative claim about the custom?","New members ought to have a voice","For years new members did not vote","A record of what the group did is descriptive. Proposing what should happen demands a moral reason.","Describe what is happening, then justify what ought to happen."],
      ["The handout argues that inherited rules gain ethical significance through people’s agency. Retrospection traces changes over time; reflection examines conflicts between a norm and the commitments of the people who live under it.",
        "Meta-ethics is the third kind of inquiry in the handout. It examines what moral judgments mean and what could make them true. Continue to the next lesson for the distinction."]),
    lesson(216,"Meta-ethics and the grounds of moral claims","pp. 6–7",
      "Meta-ethics studies the meaning, status and possible truth of moral judgments. The class reviewer contrasts naturalistic accounts that appeal to observable facts with accounts it calls metaphysical that emphasize interpretation, social context and human self-understanding.",
      "Kapag sinabi mong unfair ang rule, meta-ethics asks kung ano ang ibig sabihin ng unfair, at kung anong klase ng reason o evidence ang makakapagpatunay nito.",
      "Two students agree a rule is unfair. One grounds that claim in what measurable harms it causes; the other asks how ideas about fairness developed in their community.",
      "Distinguish a normative judgment from a meta-ethical inquiry. How does the class handout frame naturalistic and metaphysical approaches?",
      "A normative judgment evaluates the rule. A meta-ethical inquiry asks what that evaluation means and what could justify its truth. In the handout’s contrast, a naturalistic approach grounds claims in observable features such as well-being or harm, while the approach labeled metaphysical examines interpretation and social context.",
      ["meta-ethics","moral truth","naturalistic ethics","metaphysical ethics"],
      ["Which question is meta-ethical?","What would make the claim ‘this is unfair’ true?","Should the committee change this rule tomorrow?","One question examines the status of a moral judgment. The other asks what action the committee should take.","Normative asks what ought to happen. Meta-ethics asks what that kind of claim means."],
      ["Here ‘metaphysical ethics’ follows the reviewer’s terminology. It is a course distinction. The later lessons on relativism, Hume and natural law test related questions from other angles."]),
    lesson(217,"Challenges to moral authority and motives","p. 7",
      "Four of the class reviewer’s seven threats question the source of moral authority, cross-cultural moral truth, people’s motives, or whether explaining behavior in evolutionary terms makes moral judgment redundant.",
      "Iba ang tanong na ‘saan galing ang moral authority?’ sa ‘may objective moral truth ba?’ o ‘self-interest lang ba ang motives natin?’ Suriin muna kung ano ang sinasalungat ng bawat argument.",
      "Four students doubt a rule for different reasons: nobody has ultimate authority, cultures disagree, volunteers are secretly selfish, or cooperation evolved for survival.",
      "Distinguish the death of God challenge, relativism, psychological egoism, and the reductive use of evolutionary explanation.",
      "The death of God challenge questions morality’s authority if it loses a divine foundation. Relativism questions universal judgments across moral codes. Psychological egoism claims every action ultimately serves the agent’s interest. An evolutionary explanation concerns why behavior developed; treating it as proof that ethics is pointless needs a further argument.",
      ["death of God","relativism","psychological egoism","evolutionary explanation"],
      ["Someone says volunteering is always secretly selfish. Which challenge are they making?","Psychological egoism","Relativism","Egoism here concerns motives. Relativism concerns the status of judgments across communities.","Ask what the challenge targets: authority, truth, motive or explanation."],
      ["Link the first challenge to Nietzsche, the second to environmental relativism, and the third to self-interest and moral sentiment. The handout presents these as challenges worth assessing."]),
    lesson(218,"Challenges from determinism, demands and power","p. 8",
      "The last three threats ask whether causal determination makes reflection futile, whether moral standards can demand more than people can reasonably do, and whether accepted moral beliefs can hide the operation of power.",
      "Kung may causes ang behavior, pwede pa ring may effect ang teaching at advice. Iba yun sa question kung sobrang hirap ng demand, o kung kaninong interes ang napoprotektahan ng rule.",
      "A school says behavior cannot improve, expects flawless conduct, and treats criticism of those rules as proof of bad character.",
      "Distinguish determinism and futility, unreasonable demands, and false consciousness. State one response to one threat.",
      "The futility argument asks whether determination rules out meaningful advice or change; education could itself be a cause of change. The demandingness objection asks whether living by an ethical standard imposes unreasonable burdens. False consciousness asks whether prevailing beliefs disguise power and encourage acceptance of unfair conditions.",
      ["determinism","futility","unreasonable demands","false consciousness"],
      ["Someone argues a rule looks neutral but helps the people who set it keep control. Which threat fits?","False consciousness","Unreasonable demands","The focus is on how apparently fair ideas can conceal a power interest. Demandingness asks how much an ethical standard requires of a person.","Distinguish the possibility of action, the cost of the demand, and who benefits."],
      ["Later, connect these objections to existential agency, utilitarian demandingness, and analyses of power in Nietzsche and feminist ethics."])
  ];

  const connections={
    210:[115,116],211:[15,19],212:[35],213:[12,20],214:[104],
    215:[35,36],216:[105,117],217:[22,105,117],218:[115,19,23,39]
  };
  window.LORE_PRE_REPORT.forEach(topic=>{topic.connections=connections[topic.id]});

  const classify=(title,prompt,categories,items)=>({
    type:"classify",title,prompt,categories,
    items:items.map(([prompt,answer,...feedback])=>({prompt,answer,feedback}))
  });

  Object.assign(window.LORE_ACTIVITIES,{
    210:classify("From deciding to looking back","A deadline leaves several students without a workable way to submit. Sort each moment.",
      ["Deliberation","Action","Retrospective judgment"],[
        ["A student weighs speaking privately against organizing a joint request.",0,"They are comparing alternatives.","They have not acted yet.","They are considering what could happen, rather than evaluating a completed act."],
        ["They send a request for an extension.",1,"They have moved from weighing options to doing something.","Sending the request is the action.","Save the evaluation for looking at the action and the circumstances."],
        ["The group asks whether sending the request was responsible given the deadline.",2,"The request has already been sent.","They are evaluating an action taken earlier.","This is retrospective judgment."]
      ]),
    211:{
      type:"compare",title:"One room, several kinds of choice",
      prompt:"Two student organizations need a room. Compare what is gained and given up under each arrangement.",
      options:[
        {label:"Share the room at different times",title:"Both groups can benefit",feedback:"This is a possible win–win. Check that both times are genuinely workable.",
          cells:[["Group A","Gets an earlier session"],["Group B","Gets a later session"],["Trade-off","Both adjust their schedules",true]]},
        {label:"Give one group the whole evening",title:"One group gains while the other loses access",feedback:"This is a win–lose result. The practical question is whether the different needs justify assigning the cost this way.",
          cells:[["Group A","Keeps its whole evening"],["Group B","Must find space elsewhere",true],["Trade-off","One group bears the displacement"]]},
        {label:"Only one essential session can run",title:"A serious value is sacrificed either way",feedback:"If there really are no other rooms or times, protecting one urgent need means giving up the other. The severity and the lack of alternatives make it a hard choice.",
          cells:[["Group A","Needs a private support meeting"],["Group B","Needs the only make-up exam slot"],["Trade-off","One essential session is lost",true]]}
      ]
    },
    212:{
      type:"compare",title:"Can you answer without breaking a demand?",prompt:"The group leader says ‘be honest.’ They also say disagreement shows disloyalty. Try each response.",
      options:[
        {label:"Give honest criticism",title:"You meet one demand and fail the other",feedback:"Your honest answer meets the stated request, yet the leader treats disagreement as disloyalty.",
          cells:[["Honesty","Met"],["Loyalty as the leader defines it","Counts as failed",true]]},
        {label:"Pretend to agree",title:"The contradiction still controls your options",feedback:"Agreeing avoids the accusation, but leaves the requested information unspoken.",
          cells:[["Honesty","Counts as failed",true],["Loyalty as the leader defines it","Met"]]},
        {label:"Ask for safe clarification",title:"Changing the setup can loosen the bind",feedback:"If the group can safely ask whether disagreement is allowed, they can address the conflict instead of silently choosing which instruction to violate.",
          cells:[["Honesty","Can coexist with criticism",true],["Loyalty","Redefined as participation rather than agreement"]]}
      ]
    },
    213:{
      type:"compare",title:"Same intention, different route to the benefit",prompt:"An organizer needs access to a safer storage room. Which harm helps produce the benefit?",
      flow:true,
      options:[
        {label:"Move the collection",title:"A likely side effect",feedback:"Fragile items might be damaged, but damage does not help move the rest. Ask whether the risk is proportionate and whether safer alternatives exist.",
          cells:[["Act","Move the collection with protective equipment"],["Benefit","Shield the collection from flooding"],["Foreseen harm","Some fragile items may still be damaged",true]]},
        {label:"Flood the neighbor's room deliberately to force access",title:"Harm is being used as leverage",feedback:"Flooding the neighboring room is part of how the organizer tries to obtain access. A protective motive does not remove that causal role.",
          cells:[["Act","Create damage as pressure"],["Means","Harm pushes the neighbor to give access",true],["Benefit","Obtain safer storage"]]}
      ]
    },
    214:classify("Find the pattern in the offer","Classify what makes each situation feel unfair or forced.",
      ["Hobson’s choice","Morton’s fork","Dilemma"],[
        ["Your only appointment offer is Monday morning or go without.",0,"One workable offer is available.","The two outcomes differ: take the appointment or go without.","This is about the structure of the offer."],
        ["Whether you report savings or spending, the assessor charges the same extra fee.",1,"You can give distinct answers.","Both answers become reasons for the same fee.","Look at the identical result for different replies."],
        ["Either use your savings to replace a shared tool, or leave the team without equipment.",2,"Each option is real and comes with a cost.","The options produce distinct effects.","Different obligations are in genuine tension."]
      ]),
    215:classify("Observation, judgment or question about meaning?","The group changes how it makes decisions.",
      ["Descriptive","Normative","Meta-ethical"],[
        ["The group used to give voting rights only to senior members.",0,"You can check what the group actually used to do.","The statement does not tell anyone what to do.","It reports a practice rather than asking what moral terms mean."],
        ["Everyone affected should have a say.",1,"This goes beyond reporting behavior.","It proposes a standard and needs a reason.","This applies a standard rather than asking when such a standard is true."],
        ["What would make ‘fair’ more than a label of approval?",2,"This goes beyond documenting which labels people use.","It asks about the status of a claim rather than proposing a policy.","It examines what a moral term means and whether it can support a truth claim."]
      ]),
    216:{
      type:"compare",title:"What could ground a judgment about unfairness?",
      prompt:"A rule requires students to work extra hours without pay. Both students think it is unfair. Compare how they account for that claim.",
      options:[
        {label:"Ask about harm and well-being",title:"Ground the judgment in features we can observe",feedback:"The class reviewer’s naturalistic example looks to facts about human welfare or harm. A further question is how those facts support the moral claim.",
          cells:[["Evidence sought","Fatigue, loss of income, reduced participation",true],["Question about grounding","Could the impact on well-being help make the rule wrong?"]]},
        {label:"Ask how the group understands fairness",title:"Examine the interpretation and its social context",feedback:"The handout's other approach asks how the meaning and force of the judgment take shape. A further question is whether the accepted interpretation deserves criticism.",
          cells:[["Evidence sought","The group's idea of obligation and its history",true],["Question about grounding","What gives the claim about unfairness meaning here?"]]}
      ]
    },
    217:classify("What is each objection challenging?","Two debates can sound alike until you identify what each person denies.",
      ["Ultimate authority or universal truth","Human motive","A biological explanation of behavior"],[
        ["‘With no divine lawgiver, what authority could a moral rule have?’",0,"The objection questions the rule’s source of authority.","This is not yet a claim about people's motives.","No biological account is doing the work here."],
        ["‘Every generous act is ultimately done for personal gain.’",1,"The argument does not rely on who gives moral rules.","It reinterprets the agent’s motive.","There is no need for a genetic explanation to make this claim."],
        ["‘Cooperation helped ancestors survive, so there is no need to discuss whether it is right.’",2,"The claim begins by explaining a behavior’s development.","The emphasis is on a proposed origin rather than on each person's interested motive.","A claim about development is being used to dismiss ethical evaluation."]
      ]),
    218:classify("Three different objections","Match each objection to the feature of ethics it challenges.",
      ["Determinism and futility","Unreasonable demands","False consciousness"],[
        ["‘If decisions have causes, advice cannot make a difference.’",0,"This is a futility claim. Advice could still be one of the causes of change.","This does not concern how costly following a rule is.","It questions the efficacy of advice, not the interests hidden by a rule."],
        ["‘If every free evening must be spent volunteering, ordinary people will give up.’",1,"The concern is the burden on the person who tries to comply.","This is a demandingness objection.","A rule can demand too much even if no hidden group interest is involved."],
        ["‘The rule calls unpaid labor loyalty, and the people defining loyalty get the benefit.’",2,"The argument asks who benefits from a belief.","The focus is the ideological role of the norm rather than its demandingness alone.","Calling the labor loyalty can hide an unequal power relation."]
      ])
  });
})();
