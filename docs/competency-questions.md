# Competency questions

The questions the ontology must be able to answer. They are the acceptance test for a release: a question counts as passed when it can be answered from the ontology alone, by a query, without reading prose.

Draft 0.1. The questions are run by `bun tools/questions.ts`, which answers each from the data for a concrete case, checks the answer, and reports each question as answered, partly answered or not yet answerable. It runs on every pull request. As of 30 November 2026: 32 answered, 2 partly, 2 not yet.

## Terms and names

1. What is the preferred label for a given concept, and what other names is it known by?
2. Which concepts share a name? For example, what are all the things called "utilization"?
3. Is after-call work the same concept as wrap-up and after-contact work?
4. Which concepts are narrower forms of a given concept?
5. Which terms are deprecated, and what replaces each?

## Time

6. What are the components of paid time, and do they partition it with nothing counted twice?
7. Which time components are counted as shrinkage?
8. Which shrinkage categories are planned and which are unplanned?
9. Which shrinkage categories occur inside a scheduled shift and which occur outside it?
10. Is a given activity, such as coaching, productive time or shrinkage?
11. What is the difference between scheduled time, logged-in time and productive time?
12. What time components make up handle time on voice, on chat and on asynchronous work?

## Measures and their variants

13. What variants of occupancy exist, and how do their numerators and denominators differ?
14. Does a given variant of occupancy include hold time?
15. What variants of utilization exist, and which time component is each one's denominator?
16. Does a given variant of average handle time include hold time and after-call work?
17. Is a given shrinkage variant computed on paid, scheduled or logged time?
18. Which variant of each measure does WFM Labs recommend, and why?
19. Which measures read a given time component, so that a change to it is known to affect them?
20. What is the unit and the direction of a measure: is higher better, lower better, or neither?
21. How does a measure roll up across intervals, queues and sites: as a sum, or as a ratio of sums?
22. To which interval is work credited when a contact spans more than one?
23. Is adherence in a given variant counted by time in state or by interval?
24. How do adherence and conformance differ?
25. In a given variant of service level, are abandoned contacts in the denominator, and is there a short-abandon threshold?

## Comparability and mappings

26. Are two named variants of a measure comparable, and if not, what makes them differ: a component, the counting rule or the roll-up rule?
27. Given a published definition from a glossary or standard, which variant does it correspond to: the same, close, or only related?
28. Which published sources define a term in a way that matches no recorded variant?
29. Given the numerator, denominator, counting rule and roll-up rule a system reports, which variant is it computing? When the rules are not known, which variants remain candidates?

## The ontology itself

30. Does every measure have a formula, does every formula input exist as a time component or a count, and does every concept have exactly one preferred label?

## Things and relationships

31. What kinds of thing does the ontology describe, and is each linked to at least one other?
32. How is an agent connected to a queue?
33. What must an operation map its own activity codes and agent states to, so that its time can be counted?
34. What kind of thing does a given count count?
35. For which things is a forecast made, and what is a staffing requirement worked out from?
36. Which things can a given measure be reported by: agent, queue, interval, team or site?
