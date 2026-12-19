# Taxonomy

Generated from `ontology/` by `bun tools/taxonomy.ts`. Do not edit by hand.

Every term has one place in a tree of broader and narrower terms: 247 terms in 8 branches, at most 8 levels deep. The tree is not written by anyone. It is read from statements the ontology already makes, so it cannot drift from the ontology.

The taxonomy answers one question: where does a term sit, and what is beside it? It says nothing about how a measure is worked out, what it divides by, or how it rolls up. Those are in [terms.md](terms.md).

| Branch | Terms |
|---|---|
| [Time components](#time-components) | 34 |
| [Counts](#counts) | 36 |
| [Duration totals](#duration-totals) | 8 |
| [Parameters](#parameters) | 23 |
| [Channels](#channels) | 5 |
| [Kinds of thing](#kinds-of-thing) | 18 |
| [Relationships](#relationships) | 21 |
| [Measures](#measures) | 102 |

## Time components

Ordered by "is part of": each term is a share of the one above it, and the parts of a term add up to it.

- [Paid time](terms.md#wfm-0001) `WFM-0001`
  - [Off-schedule paid time](terms.md#wfm-0002) `WFM-0002`
    - [Paid leave](terms.md#wfm-0003) `WFM-0003`
    - [Paid public holiday](terms.md#wfm-0004) `WFM-0004`
    - [Off-schedule paid sick absence](terms.md#wfm-0005) `WFM-0005`
    - [Off-schedule paid training](terms.md#wfm-0006) `WFM-0006`
    - [Unscheduled overtime](terms.md#wfm-0152) `WFM-0152`
  - [Scheduled time](terms.md#wfm-0007) `WFM-0007`
    - [Scheduled-not-logged time](terms.md#wfm-0008) `WFM-0008`
      - [Absence against a scheduled shift](terms.md#wfm-0009) `WFM-0009`
      - [Late start](terms.md#wfm-0010) `WFM-0010`
      - [Early finish](terms.md#wfm-0011) `WFM-0011`
    - [Logged-in time](terms.md#wfm-0012) `WFM-0012`
      - [Unaccounted state time](terms.md#wfm-0013) `WFM-0013`
      - [State time](terms.md#wfm-0014) `WFM-0014`
        - [Non-productive state time](terms.md#wfm-0015) `WFM-0015`
          - [Break](terms.md#wfm-0016) `WFM-0016`
          - [Meal](terms.md#wfm-0017) `WFM-0017`
          - [Training](terms.md#wfm-0018) `WFM-0018`
          - [Coaching](terms.md#wfm-0019) `WFM-0019`
          - [Meeting](terms.md#wfm-0020) `WFM-0020`
          - [Scheduled system downtime](terms.md#wfm-0021) `WFM-0021`
          - [Unscheduled system outage](terms.md#wfm-0022) `WFM-0022`
          - [Break overrun](terms.md#wfm-0023) `WFM-0023`
          - [Unscheduled auxiliary time](terms.md#wfm-0024) `WFM-0024`
        - [Productive time](terms.md#wfm-0025) `WFM-0025`
          - [Available-idle time](terms.md#wfm-0026) `WFM-0026`
          - [In-work time](terms.md#wfm-0027) `WFM-0027`
            - [Voice in-work time](terms.md#wfm-0028) `WFM-0028`
              - [Talk time](terms.md#wfm-0029) `WFM-0029`
              - [Hold time](terms.md#wfm-0030) `WFM-0030`
              - [After-contact work](terms.md#wfm-0031) `WFM-0031`
            - [Chat in-work time](terms.md#wfm-0032) `WFM-0032`
            - [Asynchronous in-work time](terms.md#wfm-0033) `WFM-0033`

## Counts

Ordered by "is part of": each count is a share of the one above it.

- [Handled contacts](terms.md#wfm-0034) `WFM-0034`
- [Offered contacts](terms.md#wfm-0054) `WFM-0054`
  - [Answered contacts](terms.md#wfm-0055) `WFM-0055`
    - [Contacts answered within the service threshold](terms.md#wfm-0056) `WFM-0056`
    - [Contacts answered after the service threshold](terms.md#wfm-0057) `WFM-0057`
  - [Abandoned contacts](terms.md#wfm-0058) `WFM-0058`
    - [Short abandons](terms.md#wfm-0059) `WFM-0059`
    - [Contacts abandoned after the short-abandon threshold and within the service threshold](terms.md#wfm-0060) `WFM-0060`
    - [Contacts abandoned after the service threshold](terms.md#wfm-0061) `WFM-0061`
- [Employee separations](terms.md#wfm-0071) `WFM-0071`
  - [Voluntary separations](terms.md#wfm-0072) `WFM-0072`
  - [Involuntary separations](terms.md#wfm-0073) `WFM-0073`
- [Average headcount, start and end](terms.md#wfm-0074) `WFM-0074`
- [Average headcount, monthly](terms.md#wfm-0090) `WFM-0090`
- [Contacts in queue](terms.md#wfm-0153) `WFM-0153`
- [Self-service contacts](terms.md#wfm-0162) `WFM-0162`
  - [Contacts transferred from self-service](terms.md#wfm-0163) `WFM-0163`
  - [Contacts ended in self-service](terms.md#wfm-0164) `WFM-0164`
    - [Contacts resolved in self-service](terms.md#wfm-0165) `WFM-0165`
    - [Contacts ended in self-service unresolved](terms.md#wfm-0166) `WFM-0166`
- [Required agents](terms.md#wfm-0180) `WFM-0180`
- [Scheduled agents](terms.md#wfm-0181) `WFM-0181`
- [Staffed agents](terms.md#wfm-0182) `WFM-0182`
- [Agents handling contacts](terms.md#wfm-0183) `WFM-0183`
- [Forecast contacts](terms.md#wfm-0192) `WFM-0192`
- [Forecast contacts, low](terms.md#wfm-0194) `WFM-0194`
- [Forecast contacts, high](terms.md#wfm-0195) `WFM-0195`
- [Headcount](terms.md#wfm-0215) `WFM-0215`
- [Headcount requirement](terms.md#wfm-0216) `WFM-0216`
- [Effective headcount](terms.md#wfm-0219) `WFM-0219`
- [New hires](terms.md#wfm-0224) `WFM-0224`
- [Contacts transferred by an agent](terms.md#wfm-0226) `WFM-0226`
- [Repeat contacts](terms.md#wfm-0229) `WFM-0229`
- [Scheduled shifts](terms.md#wfm-0236) `WFM-0236`
- [Missed shifts](terms.md#wfm-0237) `WFM-0237`
- [Seasonal naive forecast](terms.md#wfm-0238) `WFM-0238`

## Duration totals

Time added up over contacts or over a second cut of agent time.

- [Queue wait of answered contacts](terms.md#wfm-0241) `WFM-0241`
- [Ring time of answered contacts](terms.md#wfm-0242) `WFM-0242`
- [Pre-queue time of answered contacts](terms.md#wfm-0243) `WFM-0243`
- [Queue wait of abandoned contacts](terms.md#wfm-0244) `WFM-0244`
- [Chat session time](terms.md#wfm-0245) `WFM-0245`
- [In-adherence time](terms.md#wfm-0246) `WFM-0246`
- [Out-of-adherence time](terms.md#wfm-0247) `WFM-0247`
- [Actual time in scheduled activities](terms.md#wfm-0248) `WFM-0248`

## Parameters

Settings a measure's result depends on. They have no order among themselves.

- [Service threshold](terms.md#wfm-0062) `WFM-0062`
- [Short-abandon threshold](terms.md#wfm-0063) `WFM-0063`
- [Repeat-contact window](terms.md#wfm-0161) `WFM-0161`
- [Forecast horizon](terms.md#wfm-0170) `WFM-0170`
- [Chat concurrency limit](terms.md#wfm-0171) `WFM-0171`
- [Service level target](terms.md#wfm-0184) `WFM-0184`
- [Maximum occupancy](terms.md#wfm-0185) `WFM-0185`
- [Average patience](terms.md#wfm-0186) `WFM-0186`
- [Supervision concurrency limit](terms.md#wfm-0191) `WFM-0191`
- [Forecast range coverage](terms.md#wfm-0193) `WFM-0193`
- [Demand profile](terms.md#wfm-0196) `WFM-0196`
- [Minimum rest between shifts](terms.md#wfm-0211) `WFM-0211`
- [Maximum weekly working hours](terms.md#wfm-0212) `WFM-0212`
- [Minimum agents per open queue](terms.md#wfm-0213) `WFM-0213`
- [Planned shrinkage](terms.md#wfm-0217) `WFM-0217`
- [Hours per full-time equivalent](terms.md#wfm-0218) `WFM-0218`
- [New-hire ramp curve](terms.md#wfm-0220) `WFM-0220`
- [Planned occupancy](terms.md#wfm-0225) `WFM-0225`
- [Forecast quantity](terms.md#wfm-0233) `WFM-0233`
- [Forecast level of detail](terms.md#wfm-0234) `WFM-0234`
- [Headcount basis](terms.md#wfm-0235) `WFM-0235`
- [Seasonal period](terms.md#wfm-0239) `WFM-0239`
- [Interval length](terms.md#wfm-0240) `WFM-0240`

## Channels

Ordered by "is a kind of".

- [Voice](terms.md#wfm-0099) `WFM-0099`
- [Chat](terms.md#wfm-0100) `WFM-0100`
- [Asynchronous work](terms.md#wfm-0101) `WFM-0101`
  - [Email](terms.md#wfm-0102) `WFM-0102`
  - [Case work](terms.md#wfm-0103) `WFM-0103`

## Kinds of thing

Ordered by "is a kind of": the narrower kind takes part in every relationship of the broader one.

- [Agent](terms.md#wfm-0104) `WFM-0104`
  - [Human agent](terms.md#wfm-0176) `WFM-0176`
  - [AI agent](terms.md#wfm-0177) `WFM-0177`
- [Team](terms.md#wfm-0105) `WFM-0105`
- [Site](terms.md#wfm-0106) `WFM-0106`
- [Skill](terms.md#wfm-0107) `WFM-0107`
- [Queue](terms.md#wfm-0108) `WFM-0108`
- [Contact](terms.md#wfm-0109) `WFM-0109`
- [Interval](terms.md#wfm-0110) `WFM-0110`
- [Scheduled activity](terms.md#wfm-0111) `WFM-0111`
- [Agent state](terms.md#wfm-0112) `WFM-0112`
- [Shift](terms.md#wfm-0113) `WFM-0113`
- [Shift segment](terms.md#wfm-0114) `WFM-0114`
- [Schedule](terms.md#wfm-0115) `WFM-0115`
- [Forecast](terms.md#wfm-0116) `WFM-0116`
- [Staffing requirement](terms.md#wfm-0117) `WFM-0117`
- [Region](terms.md#wfm-0174) `WFM-0174`
- [Bid shift pattern](terms.md#wfm-0206) `WFM-0206`

## Relationships

The named links between kinds of thing. They have no order among themselves.

- [is a member of](terms.md#wfm-0118) `WFM-0118`
- [is based at](terms.md#wfm-0119) `WFM-0119`
- [has skill](terms.md#wfm-0120) `WFM-0120`
- [requires skill](terms.md#wfm-0121) `WFM-0121`
- [is on channel](terms.md#wfm-0122) `WFM-0122`
- [waits in](terms.md#wfm-0123) `WFM-0123`
- [is handled by](terms.md#wfm-0124) `WFM-0124`
- [is assigned to](terms.md#wfm-0125) `WFM-0125`
- [belongs to schedule](terms.md#wfm-0126) `WFM-0126`
- [is a segment of](terms.md#wfm-0127) `WFM-0127`
- [is scheduled as](terms.md#wfm-0128) `WFM-0128`
- [is planned as](terms.md#wfm-0129) `WFM-0129`
- [is counted as](terms.md#wfm-0130) `WFM-0130`
- [can be in state](terms.md#wfm-0131) `WFM-0131`
- [is made for queue](terms.md#wfm-0132) `WFM-0132`
- [covers interval](terms.md#wfm-0133) `WFM-0133`
- [is worked out from](terms.md#wfm-0134) `WFM-0134`
- [is in region](terms.md#wfm-0175) `WFM-0175`
- [supervises](terms.md#wfm-0178) `WFM-0178`
- [is escalated to](terms.md#wfm-0179) `WFM-0179`
- [is awarded to](terms.md#wfm-0207) `WFM-0207`

## Measures

Each measure, with its variants beneath it: a variant is one exact way of working the measure out.

- [Occupancy](terms.md#wfm-0035) `WFM-0035`
  - [Occupancy: in-work time over productive time](terms.md#wfm-0036) `WFM-0036` (recommended)
  - [Occupancy: talk and after-contact work, hold left out](terms.md#wfm-0037) `WFM-0037`
  - [Occupancy: in-work time over logged-in time](terms.md#wfm-0092) `WFM-0092`
  - [Occupancy: in-work time over scheduled time](terms.md#wfm-0093) `WFM-0093`
- [Utilization](terms.md#wfm-0038) `WFM-0038`
  - [Utilization: in-work time over paid time](terms.md#wfm-0039) `WFM-0039`
  - [Utilization: productive time over paid time](terms.md#wfm-0040) `WFM-0040`
  - [Utilization: productive and enabling time over paid time](terms.md#wfm-0041) `WFM-0041`
  - [Utilization: in-work time over workable time](terms.md#wfm-0042) `WFM-0042`
  - [Utilization: in-work and enabling time over workable time](terms.md#wfm-0043) `WFM-0043`
  - [Utilization: logged-in time over scheduled time](terms.md#wfm-0044) `WFM-0044`
  - [Utilization: logged-in time over paid time](terms.md#wfm-0094) `WFM-0094`
  - [Utilization: in-work and enabling time over paid time](terms.md#wfm-0136) `WFM-0136`
- [Shrinkage](terms.md#wfm-0045) `WFM-0045`
  - [Shrinkage: on paid time](terms.md#wfm-0046) `WFM-0046` (recommended)
  - [Shrinkage: on scheduled time](terms.md#wfm-0047) `WFM-0047`
  - [Shrinkage: on logged-in time](terms.md#wfm-0048) `WFM-0048`
  - [Shrinkage: on paid time, enabling time left out](terms.md#wfm-0049) `WFM-0049`
- [Average handle time](terms.md#wfm-0050) `WFM-0050`
  - [Average handle time: voice, talk plus hold plus after-contact work](terms.md#wfm-0051) `WFM-0051` (recommended)
  - [Average handle time: chat, agent work time](terms.md#wfm-0052) `WFM-0052`
  - [Average handle time: asynchronous work, touch time](terms.md#wfm-0053) `WFM-0053`
  - [Average handle time: chat, session length](terms.md#wfm-0172) `WFM-0172`
- [Service level](terms.md#wfm-0064) `WFM-0064`
  - [Service level: abandons counted as misses](terms.md#wfm-0065) `WFM-0065`
  - [Service level: abandons removed](terms.md#wfm-0066) `WFM-0066`
  - [Service level: abandons within the threshold counted as met](terms.md#wfm-0067) `WFM-0067` (recommended)
  - [Service level: short abandons removed, other abandons counted as misses](terms.md#wfm-0095) `WFM-0095`
  - [Service level: abandons within the threshold removed](terms.md#wfm-0135) `WFM-0135`
  - [Service level: abandons counted as misses, credited to completion](terms.md#wfm-0173) `WFM-0173`
- [Abandonment rate](terms.md#wfm-0068) `WFM-0068`
  - [Abandonment rate: all abandons](terms.md#wfm-0069) `WFM-0069`
  - [Abandonment rate: short abandons left out of the numerator](terms.md#wfm-0070) `WFM-0070`
  - [Abandonment rate: short abandons left out of both parts](terms.md#wfm-0096) `WFM-0096` (recommended)
  - [Abandonment rate: abandons within the service threshold left out of both parts](terms.md#wfm-0139) `WFM-0139`
- [Attrition](terms.md#wfm-0075) `WFM-0075`
  - [Attrition: separations over start-and-end average headcount](terms.md#wfm-0076) `WFM-0076`
  - [Attrition: separations over monthly average headcount](terms.md#wfm-0091) `WFM-0091`
  - [Attrition: annualized](terms.md#wfm-0137) `WFM-0137`
- [Schedule adherence](terms.md#wfm-0077) `WFM-0077`
  - [Schedule adherence: share of the shift in the scheduled activity](terms.md#wfm-0078) `WFM-0078` (recommended)
  - [Schedule adherence: in-adherence time over in- and out-of-adherence time](terms.md#wfm-0097) `WFM-0097`
- [Schedule conformance](terms.md#wfm-0079) `WFM-0079`
  - [Schedule conformance: by activity, each capped at its schedule](terms.md#wfm-0080) `WFM-0080`
  - [Schedule conformance: total time, capped at 100 percent](terms.md#wfm-0081) `WFM-0081`
  - [Schedule conformance: total time, not capped](terms.md#wfm-0098) `WFM-0098` (recommended)
- [Forecast accuracy](terms.md#wfm-0082) `WFM-0082`
  - [Mean absolute error](terms.md#wfm-0083) `WFM-0083`
  - [Root mean squared error](terms.md#wfm-0084) `WFM-0084`
  - [Mean absolute percentage error](terms.md#wfm-0085) `WFM-0085`
  - [Symmetric mean absolute percentage error](terms.md#wfm-0086) `WFM-0086`
  - [Mean absolute scaled error](terms.md#wfm-0087) `WFM-0087`
  - [Mean error](terms.md#wfm-0088) `WFM-0088`
  - [Weighted absolute percentage error](terms.md#wfm-0089) `WFM-0089` (recommended)
  - [Percentage error by interval](terms.md#wfm-0138) `WFM-0138`
  - [Percentage bias](terms.md#wfm-0197) `WFM-0197`
- [Average speed of answer](terms.md#wfm-0140) `WFM-0140`
  - [Average speed of answer: queue wait of answered contacts over answered contacts](terms.md#wfm-0141) `WFM-0141` (recommended)
  - [Average speed of answer: ring time included](terms.md#wfm-0142) `WFM-0142`
  - [Average speed of answer: measured from the start of the contact](terms.md#wfm-0143) `WFM-0143`
  - [Average speed of answer: all offered contacts, time to abandon included](terms.md#wfm-0144) `WFM-0144`
- [Absenteeism rate](terms.md#wfm-0145) `WFM-0145`
  - [Absenteeism rate: missed shifts in hours over scheduled time](terms.md#wfm-0146) `WFM-0146` (recommended)
  - [Absenteeism rate: absence, late starts and early finishes over scheduled time](terms.md#wfm-0147) `WFM-0147`
  - [Absenteeism rate: missed shifts over scheduled shifts](terms.md#wfm-0148) `WFM-0148`
- [Overtime rate](terms.md#wfm-0149) `WFM-0149`
  - [Overtime rate: overtime hours over total hours](terms.md#wfm-0150) `WFM-0150`
  - [Overtime rate: average overtime hours per employee](terms.md#wfm-0151) `WFM-0151`
- [Longest wait](terms.md#wfm-0154) `WFM-0154`
  - [Longest wait: oldest contact now waiting](terms.md#wfm-0155) `WFM-0155`
  - [Longest wait: longest completed wait in the period](terms.md#wfm-0156) `WFM-0156`
- [Net staffing](terms.md#wfm-0157) `WFM-0157`
  - [Net staffing: scheduled less required](terms.md#wfm-0158) `WFM-0158`
  - [Net staffing: staffed less required](terms.md#wfm-0159) `WFM-0159`
  - [Net staffing: staffed less required, as a share of required](terms.md#wfm-0160) `WFM-0160`
- [Containment rate](terms.md#wfm-0167) `WFM-0167`
  - [Containment rate: ended in self-service](terms.md#wfm-0168) `WFM-0168`
  - [Containment rate: resolved in self-service](terms.md#wfm-0169) `WFM-0169` (recommended)
- [Intervals meeting the service level target](terms.md#wfm-0187) `WFM-0187`
  - [Intervals meeting the service level target: at or above target](terms.md#wfm-0188) `WFM-0188`
- [Escalation rate](terms.md#wfm-0189) `WFM-0189`
  - [Escalation rate: transferred from self-service](terms.md#wfm-0190) `WFM-0190` (recommended)
- [Schedule coverage](terms.md#wfm-0198) `WFM-0198`
  - [Schedule coverage: requirement met, interval by interval](terms.md#wfm-0199) `WFM-0199` (recommended)
  - [Schedule coverage: share of intervals covered](terms.md#wfm-0232) `WFM-0232`
- [Understaffed time](terms.md#wfm-0200) `WFM-0200`
  - [Understaffed time: in agent hours](terms.md#wfm-0201) `WFM-0201` (recommended)
- [Overstaffed time](terms.md#wfm-0202) `WFM-0202`
  - [Overstaffed time: in agent hours](terms.md#wfm-0203) `WFM-0203` (recommended)
- [Schedule efficiency](terms.md#wfm-0204) `WFM-0204`
  - [Schedule efficiency: one less mismatch over requirement](terms.md#wfm-0205) `WFM-0205` (recommended)
- [Shift bid preference attainment](terms.md#wfm-0208) `WFM-0208`
  - [Shift bid preference attainment: first choice](terms.md#wfm-0209) `WFM-0209`
  - [Shift bid preference attainment: top three](terms.md#wfm-0210) `WFM-0210`
- [Headcount gap](terms.md#wfm-0221) `WFM-0221`
  - [Headcount gap: in employees](terms.md#wfm-0222) `WFM-0222`
  - [Headcount gap: as a share of the requirement](terms.md#wfm-0223) `WFM-0223`
- [Transfer rate](terms.md#wfm-0227) `WFM-0227`
  - [Transfer rate: contacts transferred over contacts handled](terms.md#wfm-0228) `WFM-0228` (recommended)
- [Repeat contact rate](terms.md#wfm-0230) `WFM-0230`
  - [Repeat contact rate: repeat contacts over contacts handled](terms.md#wfm-0231) `WFM-0231` (recommended)
