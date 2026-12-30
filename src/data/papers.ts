export type Paper = { slug: string; title: string; date: string; dateLong: string; pdf: string; pages: number; code: string; question: string; result: string; abstract: string };

// Newest first. Brackets hold 95% intervals.
export const papers: Paper[] = [
  {
    "slug": "new-query-operator-frames",
    "title": "Forty Examples of a New Query Operator, in One Frame or in Four: A Small Test with a 1.5B Model",
    "date": "2026-12-30",
    "dateLong": "30 December 2026",
    "pdf": "Sangare-2026-New-Query-Operator.pdf",
    "pages": 8,
    "code": "https://github.com/rishi-sangare/short-reports/tree/main/query-shapes",
    "question": "A small model must learn a new search operator from 40 examples. Should they all have the same form, or several?",
    "result": "Several forms did better here, but it is not firm. On query forms never seen in training, the model got 23.7% right with four forms and 12.4% with one, a gain of 11.3 points [2.4, 20.2]. One of the three operators was barely learned either way, and a bigger model that was not tuned got 37.8%.",
    "abstract": "When the tuning data for a small model leave out an operator of a query language, should added examples share one query template, here called a frame, or cover several? I tuned Qwen2.5-Coder-1.5B-Instruct to turn English requests into Zoekt code search queries, left out three operators, then added 40 examples of each, spread over four frames or all in one, with eight training runs per arm. The system prompt described the operators in every run. On 270 requests in nine frames that neither arm had seen, 23.7% of queries were fully right with spread examples and 12.4% with one frame, a difference of 11.3 points (95% interval 2.4 to 20.2). By the rule fixed in advance, spreading helped for this model, language and operators, but the gain may be small. The result is not firm: in two of eight paired runs one frame did better, and a second test, outside the rule, gives p = 0.0625. One operator, or, stayed near zero in both arms (difference 2.6 points, −1.5 to 6.8). Even the better arm was wrong on about three of four queries. In one run, a 7B model that was not tuned, and that had also written the requests, got 37.8% with 8 examples in its prompt. The study does not show that variety is the cause."
  },
  {
    "slug": "patches-exploit-replay",
    "title": "After the Exploit Stops Working: Variants and Endpoint Tests on Small-Model Patches for 27 Seeded Flaws",
    "date": "2026-12-30",
    "dateLong": "30 December 2026",
    "pdf": "Sangare-2026-Patches-Exploit-Replay.pdf",
    "pages": 9,
    "code": "https://github.com/rishi-sangare/short-reports/tree/main/fixbench",
    "question": "When a security patch stops the original exploit, is the flaw closed, and does the page still work?",
    "result": "Often not both, on this toy shop with four small local models. Of 386 patches that stopped the exploit, 39 still fell to a changed attack (mean per flaw 9.7% [2.8, 18.9]). Another 116 blocked the attacks tried but failed a test of normal use (35.7% [24.1, 48.2]). Three flaws give 29 of the 39.",
    "abstract": "When a security patch stops the original exploit, is the flaw closed, and does the endpoint still work? I looked at this on a small, artificial case. Four small local language models patched 27 flaws planted in one toy web shop. Of 540 patches, 386 stopped the original exploit. Scripts then sent 2 to 4 changed forms of each attack and ran 1 to 3 tests of normal use per flaw. An AI assistant wrote these tests before the run, after reading a list of older failures on the same app. On average per flaw, 9.7% of the accepted patches were still exploitable (95% interval 2.8 to 18.9; 39 patches), and 35.7% blocked the attacks that were tried but failed a test of normal use (24.1 to 48.2; 116 patches). The intervals treat the flaws as a random draw, which they are not, and the upper limit of the first is probably too low. Three flaws give 29 of the 39, and 9 of the 39 fail only because of folders that the study planted. More than half of the 116 come from seven flaws, mostly through percent-encoded text, a guessed database column or a missing import. With these set aside after the run, the second share is 17.7% to 23.3%, depending on how. The plan was written before the run and asked for estimates, not a significance test. Earlier work already shows both effects. This study says nothing about real applications or larger models, and it does not rank the four models."
  },
  {
    "slug": "prompt-edits-merge-gate",
    "title": "Prompt Edits Meant to Keep the Meaning, and a Merge Gate: A Test on One Toy Shop Agent",
    "date": "2026-12-30",
    "dateLong": "30 December 2026",
    "pdf": "Sangare-2026-Prompt-Edits-Merge-Gate.pdf",
    "pages": 8,
    "code": "https://github.com/rishi-sangare/short-reports/tree/main/flaky-gate",
    "question": "If an agent gives the same results every time you rerun it, is a small prompt edit safe to merge?",
    "result": "Not on this toy agent. At temperature 0 a repeat check gave identical text, yet a gate that blocks on any drop stopped 7 of 12 edits meant to keep the meaning [32%, 81%]. At temperature 0.7, chance between reruns moved results about five times as much as the edits did.",
    "abstract": "To set a merge gate for a language-model agent, a team can rerun the unchanged agent to see how far results move by chance. How much do prompt edits meant to keep the meaning add? I tested 12 such edits of one toy shop agent on 100 scripted conversations, under a plan fixed before the main run. Two runs disagree on a conversation if one passes and the other fails. On Qwen2.5-7B at temperature 0.7, edits added 1.14 points of disagreement on top of 5.59 points from reruns (ratio 0.20, 95% interval 0.00 to 0.50; p = 0.002). So the edits added something, but reruns moved results about five times as much. How much the edits add is not settled: the 95% interval is 0.01 to 2.60, and a second way to compute it includes zero. This part mostly repeats earlier work. In exploratory runs at temperature 0, one repeat on 25 conversations per model gave identical text. Yet a gate that blocks on any drop blocked 7 of 12 edits on 7B (95% interval 32 to 81%) and 4 of 12 on 3B (14 to 61%). A paired test blocked 1 and 2. On 7B at temperature 0, two of four planted regressions had a larger net loss than every edit; one of them was already known to do damage. This does not show that the edits are harmless, or how other agents behave."
  },
  {
    "slug": "escalation-rate-hidden-kinds",
    "title": "Escalation Rate on Request Kinds Hidden from Training: A Ten-Kind Test in Code Search",
    "date": "2026-12-30",
    "dateLong": "30 December 2026",
    "pdf": "Sangare-2026-Escalation-Rate-Hidden-Kinds.pdf",
    "pages": 8,
    "code": "https://github.com/rishi-sangare/short-reports/tree/main/cascade-shift",
    "question": "What does a small model do with a kind of request it never saw in training?",
    "result": "In a code search test with ten kinds, it passed 47.9 points more of them to a bigger model than when it had trained on them [26.3, 69.4]. But one kind kept its usual rate while all 100 answers were wrong.",
    "abstract": "A small language model can pass the requests it is least sure of to a bigger one. How many does it pass on when a kind of request was missing from its training? I fine-tuned a 1.5B model on synthetic code-search requests of ten kinds. Ten models each had one kind left out of training and of the data that set the cut-off, though the prompt still named its syntax. Each cut-off was set so that 20% of validation requests were passed on. I then compared the same requests under models with and without their kind in training. In this task, hiding a kind raised its escalation rate by 47.9 points on average (95% t interval over kinds 26.3 to 69.4), from 0.0 to 85.5 points depending on the kind. The comparison and the test were fixed before the run. The mean rise stayed above zero in all planned variations of the comparison. In counts made after the run, 16 of 949 answers on hidden kinds were right, which here means the same files with every needed filter (171 found the same files), and 299 of the wrong ones were not passed on. One kind escalated 8% when hidden and 8% on average when seen, although none of its 100 answers was right when it was hidden. This is one narrow task with hand-chosen kinds, synthetic requests, one small model and one training seed, so the average is no forecast for other settings."
  },
  {
    "slug": "file-names-in-issues",
    "title": "File Names in Issues and BM25 File Search: Comparing Groups of Issues and Deleting the Name",
    "date": "2026-12-30",
    "dateLong": "30 December 2026",
    "pdf": "Sangare-2026-File-Names-Issue-Localization.pdf",
    "pages": 8,
    "code": "https://github.com/rishi-sangare/short-reports/tree/main/leaky-localization",
    "question": "How much does a file name in a bug report help a search tool?",
    "result": "Deleting the name lowered the success of BM25 by 1.1 points [−1.1, 3.4]. The one planned test did not show that the two usual ways of measuring its worth differ.",
    "abstract": "Some issues name the file that must be changed. How much does that name help a search tool? One can compare issues that name the file with issues that do not (the gap), or delete the name and search the same issue again (the effect). Mills et al. argued in 2020 that the first way mixes in other differences between the issues. I report both numbers for BM25 file search, with a plan fixed before the main run. A search is a hit if all changed files are in the top five. On 552 Loc-Bench issues the gap was 11.7 points [−0.1, 23.6] and the effect 1.1 points [−1.1, 3.4], with 95% intervals in brackets. With the token rule as written in the plan, the effect could be up to 4.5 points. The one planned test asks whether gap minus effect is zero. It was 10.6 points [−1.0, 22.3], so it was not shown that the two methods differ. This difference compares two groups of issues and does not measure what the name does. Some secondary intervals read differently: a bootstrap over issues excludes zero, but it speaks only for the issues of these repositories. On SWE-bench Verified (secondary, no test) the difference was 15.5 points [−2.7, 33.7] for BM25, −0.7 [−7.8, 6.4] for dense search and 9.3 [2.1, 16.6] for a hybrid. The effect covers the name and path only, not copied code or symbols."
  },
  {
    "slug": "llm-agreement-filter",
    "title": "Article Selection by an LLM Agreement Filter: A Matched Comparison on AG News",
    "date": "2026-12-30",
    "dateLong": "30 December 2026",
    "pdf": "Sangare-2026-LLM-Agreement-Filter-Costs.pdf",
    "pages": 7,
    "code": "https://github.com/rishi-sangare/short-reports/tree/main/noise-balance",
    "question": "Can a filter hurt training when every label it keeps is right?",
    "result": "In one setup, yes. A small model trained on articles that a weak judge agreed with scored 2.9 points lower [1.3, 4.4] than one trained on random articles of the same classes.",
    "abstract": "An agreement filter keeps a training example only when a judge model, which does not see the given label, gives the same label. Can this hurt training even when no wrong label is left? I tested one case on AG News with 40% artificial label noise, one 3B judge and one 0.5B student model. The judge agreed with the dataset on 70% of the training articles, but on only 28% of those in Sci/Tech. In each of 15 blocks I trained the student on two correctly labelled sets with the same size and the same skewed class counts. One held only articles whose label the judge returns, the other random articles of each class. The random set scored 2.9 accuracy points higher [1.3, 4.4] (brackets hold 95% paired t intervals over blocks). In an exploratory split, the difference was +15.5 points [10.7, 20.4] on the 309 test articles whose label the judge does not return, and −2.8 [−3.7, −1.9] on the other 691. The test labels follow AG News, which favours the random set. So in this setup, filtering with a judge whose class boundary differs from that of the label source cost accuracy on labels from that source. This does not show that filters remove hard or varied examples."
  }
];
