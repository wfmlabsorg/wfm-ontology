# Terms

Generated from `ontology/` by `bun tools/build.ts`. Do not edit by hand.

Every term is draft until the first release. Identifiers are permanent once released.

## Time components

- [Paid time](#wfm-0001) `WFM-0001`
  - [Off-schedule paid time](#wfm-0002) `WFM-0002`
    - [Paid leave](#wfm-0003) `WFM-0003` (planned)
    - [Paid public holiday](#wfm-0004) `WFM-0004` (planned)
    - [Off-schedule paid sick absence](#wfm-0005) `WFM-0005` (unplanned)
    - [Off-schedule paid training](#wfm-0006) `WFM-0006` (planned)
    - [Unscheduled overtime](#wfm-0152) `WFM-0152` (unplanned)
  - [Scheduled time](#wfm-0007) `WFM-0007`
    - [Scheduled-not-logged time](#wfm-0008) `WFM-0008`
      - [Absence against a scheduled shift](#wfm-0009) `WFM-0009` (unplanned)
      - [Late start](#wfm-0010) `WFM-0010` (unplanned)
      - [Early finish](#wfm-0011) `WFM-0011` (unplanned)
    - [Logged-in time](#wfm-0012) `WFM-0012`
      - [Unaccounted state time](#wfm-0013) `WFM-0013` (unplanned)
      - [State time](#wfm-0014) `WFM-0014`
        - [Non-productive state time](#wfm-0015) `WFM-0015`
          - [Break](#wfm-0016) `WFM-0016` (planned)
          - [Meal](#wfm-0017) `WFM-0017` (planned)
          - [Training](#wfm-0018) `WFM-0018` (planned)
          - [Coaching](#wfm-0019) `WFM-0019` (planned)
          - [Meeting](#wfm-0020) `WFM-0020` (planned)
          - [Scheduled system downtime](#wfm-0021) `WFM-0021` (planned)
          - [Unscheduled system outage](#wfm-0022) `WFM-0022` (unplanned)
          - [Break overrun](#wfm-0023) `WFM-0023` (unplanned)
          - [Unscheduled auxiliary time](#wfm-0024) `WFM-0024` (unplanned)
        - [Productive time](#wfm-0025) `WFM-0025`
          - [Available-idle time](#wfm-0026) `WFM-0026`
          - [In-work time](#wfm-0027) `WFM-0027`
            - [Voice in-work time](#wfm-0028) `WFM-0028`
              - [Talk time](#wfm-0029) `WFM-0029`
              - [Hold time](#wfm-0030) `WFM-0030`
              - [After-contact work](#wfm-0031) `WFM-0031`
            - [Chat in-work time](#wfm-0032) `WFM-0032`
            - [Asynchronous in-work time](#wfm-0033) `WFM-0033`

### <a id="wfm-0001"></a><a id="WFM-0001"></a>Paid time `WFM-0001`

The hours the employer pays for in a period, including paid absence.  
Also called: Paid hours, Payroll hours.

### <a id="wfm-0002"></a><a id="WFM-0002"></a>Off-schedule paid time `WFM-0002`

Paid time that is not on the roster as working time: paid absence off the roster, and time worked beyond it.  
Part of: [Paid time](#wfm-0001).

### <a id="wfm-0003"></a><a id="WFM-0003"></a>Paid leave `WFM-0003`

Paid absence booked in advance, such as vacation and personal days.  
Also called: Annual leave, PTO, Paid time off, Vacation.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0004"></a><a id="WFM-0004"></a>Paid public holiday `WFM-0004`

A public holiday the agent is paid for and not rostered to work.  
Also called: Bank holiday, Statutory holiday.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0005"></a><a id="WFM-0005"></a>Off-schedule paid sick absence `WFM-0005`

Paid sick absence on a day for which no shift remains on the roster.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0006"></a><a id="WFM-0006"></a>Off-schedule paid training `WFM-0006`

Paid training days that are not on the roster.  
Also called: Off-roster paid training.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0152"></a><a id="WFM-0152"></a>Unscheduled overtime `WFM-0152`

Paid time worked beyond the roster and not added to it: a shift extended on the day, or an extra stint worked without being rostered.  
Also called: Same-day overtime, Shift extension, Unplanned overtime.  
Note: Overtime planned and added to the roster in advance is scheduled time, and its activities fall in the scheduled-time components like any other shift. Only overtime that never reaches the roster sits here.  
Note: This component is held as one figure, without its own split into handling, waiting, breaks and so on. Measures built from productive time or in-work time therefore do not see the work done in it, and a measure that takes paid time less productive time counts it as not available unless it is taken out. Shrinkage and utilization over paid time take it out: shrinkage from both parts, utilization from the base, since its numerators never contain it.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0007"></a><a id="WFM-0007"></a>Scheduled time `WFM-0007`

The paid hours the agent is rostered to work, across all scheduled activities.  
Also called: Rostered hours, Rostered time, Scheduled hours.  
Note: A rostered shift that is missed and not paid is outside paid time, and so outside scheduled time in this sense. An operation that tracks unpaid absence reports it beside the partition.  
Part of: [Paid time](#wfm-0001).

### <a id="wfm-0008"></a><a id="WFM-0008"></a>Scheduled-not-logged time `WFM-0008`

Scheduled time during which the agent was not signed in to a work platform.  
Part of: [Scheduled time](#wfm-0007).

### <a id="wfm-0009"></a><a id="WFM-0009"></a>Absence against a scheduled shift `WFM-0009`

Scheduled time on shifts the agent did not work at all.  
Also called: Absenteeism, No-show, Unplanned absence.  
Note: A shift that was started late or left early is counted under late start or early finish, not here.  
Part of: [Scheduled-not-logged time](#wfm-0008).

### <a id="wfm-0010"></a><a id="WFM-0010"></a>Late start `WFM-0010`

Scheduled time between the start of a shift and the agent signing in.  
Also called: Lateness, Tardiness.  
Part of: [Scheduled-not-logged time](#wfm-0008).

### <a id="wfm-0011"></a><a id="WFM-0011"></a>Early finish `WFM-0011`

Scheduled time between the agent signing out and the end of the shift.  
Also called: Early departure.  
Part of: [Scheduled-not-logged time](#wfm-0008).

### <a id="wfm-0012"></a><a id="WFM-0012"></a>Logged-in time `WFM-0012`

Scheduled time during which the agent was signed in to a work platform.  
Also called: Login time, Signed-in time, Staffed time.  
Note: Time signed in outside the roster, before a shift starts, after it ends or on a day with no shift, is not logged-in time in this sense: it is unscheduled overtime when it is paid, and outside paid time when it is not.  
Part of: [Scheduled time](#wfm-0007).

### <a id="wfm-0013"></a><a id="WFM-0013"></a>Unaccounted state time `WFM-0013`

Logged-in time that carries no state, or a state that is not in the activity-code dictionary.  
Also called: Residual.  
Note: Published as its own figure, never absorbed into a neighbouring component.  
Part of: [Logged-in time](#wfm-0012).

### <a id="wfm-0014"></a><a id="WFM-0014"></a>State time `WFM-0014`

Logged-in time that carries a recognised activity code.  
Also called: State time by code.  
Part of: [Logged-in time](#wfm-0012).

### <a id="wfm-0015"></a><a id="WFM-0015"></a>Non-productive state time `WFM-0015`

State time in activity codes that are not available and not in-work.  
Also called: Aux time, Auxiliary time, Not-ready time.  
Part of: [State time](#wfm-0014).

### <a id="wfm-0016"></a><a id="WFM-0016"></a>Break `WFM-0016`

A scheduled short rest period within a shift.  
Also called: Rest break.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0017"></a><a id="WFM-0017"></a>Meal `WFM-0017`

A scheduled meal period within a shift, where it is paid.  
Also called: Lunch, Meal break.  
Note: An unpaid meal period is not paid time and is outside this scheme.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0018"></a><a id="WFM-0018"></a>Training `WFM-0018`

Scheduled learning time within a rostered shift.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0019"></a><a id="WFM-0019"></a>Coaching `WFM-0019`

Scheduled feedback and development time between an agent and a supervisor or coach.  
Also called: One-to-one.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0020"></a><a id="WFM-0020"></a>Meeting `WFM-0020`

Scheduled group time, such as a team meeting or huddle.  
Also called: Huddle, Team meeting.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0021"></a><a id="WFM-0021"></a>Scheduled system downtime `WFM-0021`

Time agents cannot work because of planned maintenance.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0022"></a><a id="WFM-0022"></a>Unscheduled system outage `WFM-0022`

Time agents cannot work because of an outage, slow systems or sign-in problems that were not planned.  
Also called: System issues.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0023"></a><a id="WFM-0023"></a>Break overrun `WFM-0023`

Time in a break or meal state beyond the scheduled duration.  
Also called: Extended break.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0024"></a><a id="WFM-0024"></a>Unscheduled auxiliary time `WFM-0024`

Time in a non-productive state that matches no scheduled activity and falls under no other non-productive component.  
Also called: Personal time, Unproductive aux time.  
Note: The fallback. A break that runs over is break overrun; an outage is unscheduled system outage.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0025"></a><a id="WFM-0025"></a>Productive time `WFM-0025`

State time in which the agent is either waiting for work or working: available-idle time plus in-work time.  
Note: Some sources call this available time. Others use available time for the waiting part only. The phrase is ambiguous and is not recorded as a label here.  
Part of: [State time](#wfm-0014).

### <a id="wfm-0026"></a><a id="WFM-0026"></a>Available-idle time `WFM-0026`

Productive time in which the agent is ready and has no contact, session or item in hand.  
Also called: Idle time, Ready time, Wait time.  
Part of: [Productive time](#wfm-0025).

### <a id="wfm-0027"></a><a id="WFM-0027"></a>In-work time `WFM-0027`

Time attributable to a unit of work on any channel.  
Also called: Handling time.  
Part of: [Productive time](#wfm-0025).

### <a id="wfm-0028"></a><a id="WFM-0028"></a>Voice in-work time `WFM-0028`

In-work time on voice contacts: talk time, hold time and after-contact work.  
Part of: [In-work time](#wfm-0027).  
Channel: [Voice](#wfm-0099).

### <a id="wfm-0029"></a><a id="WFM-0029"></a>Talk time `WFM-0029`

Time the agent and the customer are connected and not on hold.  
Also called: Conversation time.  
Part of: [Voice in-work time](#wfm-0028).

### <a id="wfm-0030"></a><a id="WFM-0030"></a>Hold time `WFM-0030`

Time the customer is on hold during a contact while the agent researches or consults.  
Part of: [Voice in-work time](#wfm-0028).

### <a id="wfm-0031"></a><a id="WFM-0031"></a>After-contact work `WFM-0031`

Work the agent completes immediately after a contact ends, before becoming available again.  
Also called: ACW, After-call work, Post-call work, Wrap time, Wrap-up.  
Part of: [Voice in-work time](#wfm-0028).

### <a id="wfm-0032"></a><a id="WFM-0032"></a>Chat in-work time `WFM-0032`

In-work time on chat sessions, measured as the time the agent's attention is on a session.  
Also called: Chat focus time.  
Part of: [In-work time](#wfm-0027).  
Channel: [Chat](#wfm-0100).

### <a id="wfm-0033"></a><a id="WFM-0033"></a>Asynchronous in-work time `WFM-0033`

In-work time on items that are not live conversations, such as email and cases, counted while the agent is working the item.  
Also called: Touch time.  
Part of: [In-work time](#wfm-0027).  
Channel: [Asynchronous work](#wfm-0101).

## Counts

- [Handled contacts](#wfm-0034) `WFM-0034`
- [Offered contacts](#wfm-0054) `WFM-0054`
  - [Answered contacts](#wfm-0055) `WFM-0055`
    - [Contacts answered within the service threshold](#wfm-0056) `WFM-0056`
    - [Contacts answered after the service threshold](#wfm-0057) `WFM-0057`
  - [Abandoned contacts](#wfm-0058) `WFM-0058`
    - [Short abandons](#wfm-0059) `WFM-0059`
    - [Contacts abandoned after the short-abandon threshold and within the service threshold](#wfm-0060) `WFM-0060`
    - [Contacts abandoned after the service threshold](#wfm-0061) `WFM-0061`
- [Employee separations](#wfm-0071) `WFM-0071`
  - [Voluntary separations](#wfm-0072) `WFM-0072`
  - [Involuntary separations](#wfm-0073) `WFM-0073`
- [Average headcount, start and end](#wfm-0074) `WFM-0074`
- [Average headcount, monthly](#wfm-0090) `WFM-0090`
- [Contacts in queue](#wfm-0153) `WFM-0153`
- [Self-service contacts](#wfm-0162) `WFM-0162`
  - [Contacts transferred from self-service](#wfm-0163) `WFM-0163`
  - [Contacts ended in self-service](#wfm-0164) `WFM-0164`
    - [Contacts resolved in self-service](#wfm-0165) `WFM-0165`
    - [Contacts ended in self-service unresolved](#wfm-0166) `WFM-0166`
- [Required agents](#wfm-0180) `WFM-0180`
- [Scheduled agents](#wfm-0181) `WFM-0181`
- [Staffed agents](#wfm-0182) `WFM-0182`
- [Agents handling contacts](#wfm-0183) `WFM-0183`
- [Forecast contacts](#wfm-0192) `WFM-0192`
- [Forecast contacts, low](#wfm-0194) `WFM-0194`
- [Forecast contacts, high](#wfm-0195) `WFM-0195`
- [Headcount](#wfm-0215) `WFM-0215`
- [Headcount requirement](#wfm-0216) `WFM-0216`
- [Effective headcount](#wfm-0219) `WFM-0219`
- [New hires](#wfm-0224) `WFM-0224`
- [Contacts transferred by an agent](#wfm-0226) `WFM-0226`
- [Repeat contacts](#wfm-0229) `WFM-0229`
- [Scheduled shifts](#wfm-0236) `WFM-0236`
- [Missed shifts](#wfm-0237) `WFM-0237`
- [Seasonal naive forecast](#wfm-0238) `WFM-0238`

### <a id="wfm-0034"></a><a id="WFM-0034"></a>Handled contacts `WFM-0034`

The number of contacts an agent worked to an end in the period, on one channel.  
Also called: Calls handled, Contacts handled, Handled volume.  
Note: How a transferred or reopened contact is counted is not yet stated.  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0054"></a><a id="WFM-0054"></a>Offered contacts `WFM-0054`

Every contact that entered a queue in the period: answered contacts plus abandoned contacts.  
Also called: Calls offered, Contacts offered, Offered volume.  
Note: Contacts still waiting when the period ends, contacts that overflow or are transferred to another queue before being answered, and contacts deflected before reaching an agent are in neither part. How each is counted must be stated where it is material.  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0055"></a><a id="WFM-0055"></a>Answered contacts `WFM-0055`

Offered contacts that were connected to an agent.  
Also called: Calls answered, Contacts answered.  
Part of: [Offered contacts](#wfm-0054).  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0056"></a><a id="WFM-0056"></a>Contacts answered within the service threshold `WFM-0056`

Answered contacts whose wait was no longer than the service threshold.  
Part of: [Answered contacts](#wfm-0055).  
Counts: [Contact](#wfm-0109).  
Depends on: [Service threshold](#wfm-0062).

### <a id="wfm-0057"></a><a id="WFM-0057"></a>Contacts answered after the service threshold `WFM-0057`

Answered contacts whose wait was longer than the service threshold.  
Part of: [Answered contacts](#wfm-0055).  
Counts: [Contact](#wfm-0109).  
Depends on: [Service threshold](#wfm-0062).

### <a id="wfm-0058"></a><a id="WFM-0058"></a>Abandoned contacts `WFM-0058`

Offered contacts where the customer left the queue before being answered.  
Also called: Abandoned calls, Abandons.  
Part of: [Offered contacts](#wfm-0054).  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0059"></a><a id="WFM-0059"></a>Short abandons `WFM-0059`

Abandoned contacts whose wait was no longer than the short-abandon threshold.  
Part of: [Abandoned contacts](#wfm-0058).  
Counts: [Contact](#wfm-0109).  
Depends on: [Short-abandon threshold](#wfm-0063).

### <a id="wfm-0060"></a><a id="WFM-0060"></a>Contacts abandoned after the short-abandon threshold and within the service threshold `WFM-0060`

Abandoned contacts whose wait was longer than the short-abandon threshold and no longer than the service threshold.  
Also called: Contacts abandoned within the service threshold.  
Part of: [Abandoned contacts](#wfm-0058).  
Counts: [Contact](#wfm-0109).  
Depends on: [Service threshold](#wfm-0062), [Short-abandon threshold](#wfm-0063).

### <a id="wfm-0061"></a><a id="WFM-0061"></a>Contacts abandoned after the service threshold `WFM-0061`

Abandoned contacts whose wait was longer than the service threshold.  
Part of: [Abandoned contacts](#wfm-0058).  
Counts: [Contact](#wfm-0109).  
Depends on: [Service threshold](#wfm-0062).

### <a id="wfm-0071"></a><a id="WFM-0071"></a>Employee separations `WFM-0071`

The number of employees who left the organization in the period.  
Also called: Leavers, Separations.

### <a id="wfm-0072"></a><a id="WFM-0072"></a>Voluntary separations `WFM-0072`

Separations the employee chose.  
Part of: [Employee separations](#wfm-0071).

### <a id="wfm-0073"></a><a id="WFM-0073"></a>Involuntary separations `WFM-0073`

Separations the employer chose.  
Part of: [Employee separations](#wfm-0071).

### <a id="wfm-0074"></a><a id="WFM-0074"></a>Average headcount, start and end `WFM-0074`

The mean of the number of employees at the start of the period and the number at the end.  
Note: Both numbers are headcount (WFM-0215), taken at the period's first and last dates.  
Note: A level over a period, not a flow: it does not add up across periods.  
Time basis: at a moment.

### <a id="wfm-0090"></a><a id="WFM-0090"></a>Average headcount, monthly `WFM-0090`

The mean of the month-end numbers of employees across the period.  
Note: Each month-end number is headcount (WFM-0215) at that date.  
Note: A level over a period, not a flow: it does not add up across periods. Used where headcount swings through the year.  
Time basis: at a moment.

### <a id="wfm-0153"></a><a id="WFM-0153"></a>Contacts in queue `WFM-0153`

Contacts that have entered a queue and, at the moment of counting, are neither answered nor abandoned.  
Also called: Calls in queue, Calls waiting, Contacts waiting, Queue size.  
Note: Taken at a moment, unlike the other contact counts, so it is not part of offered contacts and does not add up over time. Across queues at one moment it is summed, counting a contact waiting for several queues at once only once. A figure for an interval must say which statistic of the snapshots it is, such as the average or the largest.  
Counts: [Contact](#wfm-0109).  
Time basis: at a moment.

### <a id="wfm-0162"></a><a id="WFM-0162"></a>Self-service contacts `WFM-0162`

Contacts that entered an automated self-service channel, such as an interactive voice response system, a chatbot or an AI agent, in the period.  
Also called: Contacts entering self-service.  
Note: Self-service contacts that are transferred to an agent enter a queue and are then counted in offered contacts as well. Contacts that end in self-service never reach a queue and are in neither part of offered contacts.  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0163"></a><a id="WFM-0163"></a>Contacts transferred from self-service `WFM-0163`

Self-service contacts passed to an agent, including those where the customer asked for a callback.  
Also called: Escalated contacts.  
Part of: [Self-service contacts](#wfm-0162).  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0164"></a><a id="WFM-0164"></a>Contacts ended in self-service `WFM-0164`

Self-service contacts that ended without being passed to an agent, whether or not the customer's need was met.  
Part of: [Self-service contacts](#wfm-0162).  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0165"></a><a id="WFM-0165"></a>Contacts resolved in self-service `WFM-0165`

Contacts ended in self-service that reached a successful outcome and were not followed by a further contact from the same customer, on any channel, within the repeat-contact window.  
Part of: [Contacts ended in self-service](#wfm-0164).  
Counts: [Contact](#wfm-0109).  
Depends on: [Repeat-contact window](#wfm-0161).

### <a id="wfm-0166"></a><a id="WFM-0166"></a>Contacts ended in self-service unresolved `WFM-0166`

Contacts ended in self-service where the customer gave up, or contacted again within the repeat-contact window.  
Part of: [Contacts ended in self-service](#wfm-0164).  
Counts: [Contact](#wfm-0109).  
Depends on: [Repeat-contact window](#wfm-0161).

### <a id="wfm-0180"></a><a id="WFM-0180"></a>Required agents `WFM-0180`

The human agents a queue or other pool of work needs open in an interval to meet its staffing standard, worked out from the forecast workload for that interval. Where contacts wait in a queue, the standard is the service level target; where they do not, it is the workload one person can carry at a stated limit.  
Also called: Net staffing requirement, Required agents per interval.  
Note: Without a service level target, as for people supervising AI agent conversations, the requirement is the forecast workload divided by what one person can carry: concurrent conversations over the supervision concurrency limit (WFM-0191), or handling time at the maximum occupancy (WFM-0185). Which sizing rule was used must be stated with the figure, and figures sized by different rules are not added together without saying so.  
Note: It counts agents open for the queue's contacts, so it is before shrinkage: the agents to schedule are more. It is usually worked out with Erlang C, or with Erlang A where abandonment matters, and raised where needed so that occupancy stays at or below the maximum occupancy. Erlang A also depends on average patience (WFM-0186).  
Note: A level, not a flow: it is not summed across intervals. For a group of queues it is worked out for the group, not summed across queues: queues served by the same agents need fewer agents together than apart.  
Counts: [Human agent](#wfm-0176).  
Time basis: at a moment.  
Depends on: [Service threshold](#wfm-0062), [Service level target](#wfm-0184), [Supervision concurrency limit](#wfm-0191), [Maximum occupancy](#wfm-0185).

### <a id="wfm-0181"></a><a id="WFM-0181"></a>Scheduled agents `WFM-0181`

The human agents the schedule has open for a queue's contacts in an interval: scheduled time in activities that handle the queue's contacts during the interval, divided by the interval's length.  
Also called: Scheduled open agents, Scheduled staff.  
Note: Breaks, meals, training and other activities off the queue are taken out. An agent scheduled for half the interval counts as one half, and an agent scheduled on several queues counts on each. It is the scheduled side of net staffing (WFM-0158).  
Counts: [Human agent](#wfm-0176).  
Time basis: at a moment.

### <a id="wfm-0182"></a><a id="WFM-0182"></a>Staffed agents `WFM-0182`

The human agents actually open for a queue's contacts in an interval: time spent available for or handling the queue's contacts during the interval, divided by the interval's length.  
Also called: Actual staff, Open agents.  
Note: An agent is open whether rostered or on unscheduled overtime. It is the staffed side of net staffing (WFM-0159), and differs from scheduled agents by absence, lateness, early finishes, adherence and overtime decided on the day.  
Counts: [Human agent](#wfm-0176).  
Time basis: at a moment.

### <a id="wfm-0183"></a><a id="WFM-0183"></a>Agents handling contacts `WFM-0183`

The human agents in an in-work state, handling contacts, at a moment.  
Also called: Agents in work, Agents on contacts.  
Note: An agent holding several contacts at once counts once. Across queues each agent is counted once. It is never summed over time: a figure for an interval is a stated statistic of the snapshots, such as their average.  
Counts: [Human agent](#wfm-0176).  
Time basis: at a moment.

### <a id="wfm-0192"></a><a id="WFM-0192"></a>Forecast contacts `WFM-0192`

The offered contacts a forecast predicts for a queue and period.  
Also called: Forecast offered contacts, Forecast volume.  
Note: A forecast figure is quoted with its horizon: the same period forecast at different horizons gives different figures, and each is scored against the actual at its own horizon.  
Counts: [Contact](#wfm-0109).  
Depends on: [Forecast horizon](#wfm-0170).

### <a id="wfm-0194"></a><a id="WFM-0194"></a>Forecast contacts, low `WFM-0194`

The low end of the range a forecast gives for offered contacts in a queue and period, at a stated coverage.  
Also called: Lower forecast bound.  
Note: Ranges grow with the horizon. The low end for a day is not the sum of the low ends for its intervals: low outcomes rarely happen in every interval together.  
Counts: [Contact](#wfm-0109).  
Time basis: not additive across periods.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast range coverage](#wfm-0193).

### <a id="wfm-0195"></a><a id="WFM-0195"></a>Forecast contacts, high `WFM-0195`

The high end of the range a forecast gives for offered contacts in a queue and period, at a stated coverage.  
Also called: Upper forecast bound.  
Note: As with the low end, the high end for a day is not the sum of the high ends for its intervals.  
Counts: [Contact](#wfm-0109).  
Time basis: not additive across periods.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast range coverage](#wfm-0193).

### <a id="wfm-0215"></a><a id="WFM-0215"></a>Headcount `WFM-0215`

The number of employees in the agent workforce at a stated date, counted as people.  
Also called: Agents on the books, Headcount at a date.  
Note: Includes people in training and on leave. A figure for a period is a stated statistic of headcount at dates within it, such as the two averages recorded here (WFM-0074, WFM-0090). Stated as full-time equivalents it is a different figure and must be labelled so.  
Time basis: at a moment.

### <a id="wfm-0216"></a><a id="WFM-0216"></a>Headcount requirement `WFM-0216`

The employees an agent group needs in a planning period: forecast handling hours, divided by planned occupancy, divided by the hours one employee gives after planned shrinkage.  
Also called: FTE requirement, Required FTE, Required headcount.  
Note: Stated in full-time equivalents when the hours per full-time equivalent are used, and in people when the hours of the actual mix of full- and part-time employees are used; which one must be stated. People in training who do not yet handle contacts are not part of it.  
Note: A level for the period, not a flow: it is not summed across periods, and a figure for a year is worked out from the year's hours, not added up from months.  
Time basis: at a moment.  
Depends on: [Forecast horizon](#wfm-0170), [Planned shrinkage](#wfm-0217), [Hours per full-time equivalent](#wfm-0218), [Planned occupancy](#wfm-0225).

### <a id="wfm-0219"></a><a id="WFM-0219"></a>Effective headcount `WFM-0219`

Headcount at a date with each employee still ramping counted at their share of a proficient agent's output, and people in training who do not yet handle contacts left out.  
Also called: Productive headcount, Ramp-adjusted headcount.  
Note: It is what a headcount requirement is compared against, because the requirement assumes proficient agents.  
Time basis: at a moment.  
Depends on: [New-hire ramp curve](#wfm-0220).

### <a id="wfm-0224"></a><a id="WFM-0224"></a>New hires `WFM-0224`

The number of employees who joined the agent workforce in the period.  
Also called: Hires, Starters.  
Note: The counterpart of employee separations (WFM-0071): headcount at the end of a period is headcount at the start plus new hires less separations, with transfers in and out stated where they occur.

### <a id="wfm-0226"></a><a id="WFM-0226"></a>Contacts transferred by an agent `WFM-0226`

Contacts an agent answered and then passed to another agent, team, queue or outside party before the contact ended, in the period. A contact passed on more than once counts once.  
Also called: Agent transfers, Transferred contacts.  
Note: Contacts passed from self-service to an agent are counted in contacts transferred from self-service (WFM-0163), not here. A consultation in which the first agent stays on the contact is not a transfer.  
Counts: [Contact](#wfm-0109).

### <a id="wfm-0229"></a><a id="WFM-0229"></a>Repeat contacts `WFM-0229`

Handled contacts from a customer whose earlier contact, on any channel, ended within the repeat-contact window before this one began.  
Also called: Recontacts, Repeat calls.  
Note: Some operations count a repeat only when it is about the same issue as the earlier contact, which needs contact reasons recorded on both; others count any further contact. Which rule is used must be stated.  
Counts: [Contact](#wfm-0109).  
Depends on: [Repeat-contact window](#wfm-0161).

### <a id="wfm-0236"></a><a id="WFM-0236"></a>Scheduled shifts `WFM-0236`

The number of shifts agents were scheduled to work in the period.  
Also called: Rostered shifts.  
Note: A shift counts in the period it starts in. A shift removed from the schedule before the day, for approved leave for example, is not counted.  
Counts: [Shift](#wfm-0113).

### <a id="wfm-0237"></a><a id="WFM-0237"></a>Missed shifts `WFM-0237`

The number of scheduled shifts not worked at all, for unplanned reasons.  
Also called: Unplanned absent shifts.  
Note: Every missed shift is a scheduled shift (WFM-0236). A shift worked in part, with a late start or an early finish, is not missed: the time lost is counted in hours by the other absenteeism variants.  
Counts: [Shift](#wfm-0113).

### <a id="wfm-0238"></a><a id="WFM-0238"></a>Seasonal naive forecast `WFM-0238`

The actual offered contacts for the same queue in the matching period one seasonal period earlier, used as the forecast for this period.  
Also called: Same period last season, Seasonal naive contacts.  
Note: A benchmark, not a planning forecast: a method earns its place by beating it. It has no value until one full seasonal period of actuals exists.  
Counts: [Contact](#wfm-0109).  
Depends on: [Seasonal period](#wfm-0239).

## Duration totals

- [Queue wait of answered contacts](#wfm-0241) `WFM-0241`
- [Ring time of answered contacts](#wfm-0242) `WFM-0242`
- [Pre-queue time of answered contacts](#wfm-0243) `WFM-0243`
- [Queue wait of abandoned contacts](#wfm-0244) `WFM-0244`
- [Chat session time](#wfm-0245) `WFM-0245`
- [In-adherence time](#wfm-0246) `WFM-0246`
- [Out-of-adherence time](#wfm-0247) `WFM-0247`
- [Actual time in scheduled activities](#wfm-0248) `WFM-0248`

### <a id="wfm-0241"></a><a id="WFM-0241"></a>Queue wait of answered contacts `WFM-0241`

The time each answered contact spent in the queue, from entering it to being routed to an agent, added together. A contact answered at once adds zero.  
Also called: Answered wait time, Total delay of answered contacts.  
Note: Menus and announcements before the queue, and ringing at the agent, are outside it; each has its own total. Where a contact overflows from one queue to another, the wait runs from the first queue it entered.  
A total over: [Contact](#wfm-0109).

### <a id="wfm-0242"></a><a id="WFM-0242"></a>Ring time of answered contacts `WFM-0242`

The time each answered contact rang at the agent, from being routed to the agent to being picked up, added together.  
Also called: Alerting time.  
Note: Zero where contacts are connected automatically. The agent's side of the same seconds is paid time and sits in the partition; this is the customer's clock.  
A total over: [Contact](#wfm-0109).

### <a id="wfm-0243"></a><a id="WFM-0243"></a>Pre-queue time of answered contacts `WFM-0243`

The time each answered contact spent in menus and announcements, from arriving to entering the queue, added together.  
Also called: Menu time of answered contacts.  
A total over: [Contact](#wfm-0109).

### <a id="wfm-0244"></a><a id="WFM-0244"></a>Queue wait of abandoned contacts `WFM-0244`

The time each abandoned contact spent in the queue, from entering it to leaving it, added together.  
Also called: Time to abandon, total.  
A total over: [Contact](#wfm-0109).

### <a id="wfm-0245"></a><a id="WFM-0245"></a>Chat session time `WFM-0245`

The time each handled chat session was open with an agent, from assignment to the agent until it ended, added together.  
Also called: Chat elapsed time.  
Note: An agent handling several chats at once is paid once for time that is counted here once per chat, so this total can exceed the agent's paid time. That is why it is not a part of it.  
A total over: [Contact](#wfm-0109).

### <a id="wfm-0246"></a><a id="WFM-0246"></a>In-adherence time `WFM-0246`

Scheduled time in which the agent's actual activity matched the scheduled activity.  
Also called: Time in adherence.  
Note: What counts as a match, and any grace period around a change of activity, is set by the operation and must be stated with the figure.  
A total over: [Scheduled time](#wfm-0007).

### <a id="wfm-0247"></a><a id="WFM-0247"></a>Out-of-adherence time `WFM-0247`

Scheduled time in which the agent's actual activity did not match the scheduled activity.  
Also called: Time out of adherence.  
Note: In- and out-of-adherence time need not add up to scheduled time: some tools leave out time they cannot judge, such as an approved exception.  
A total over: [Scheduled time](#wfm-0007).

### <a id="wfm-0248"></a><a id="WFM-0248"></a>Actual time in scheduled activities `WFM-0248`

The time the agent spent in an activity that was scheduled for them, whether or not at the scheduled moment, added over the activities.  
Also called: Actual time in the activity.  
Note: It differs from in-adherence time in ignoring when: an hour of work done an hour late is all actual time in the activity and no in-adherence time.  
A total over: [Scheduled activity](#wfm-0111).

## Things

### <a id="wfm-0104"></a><a id="WFM-0104"></a>Agent `WFM-0104`

A person or an AI system that handles contacts. Every agent is either a human agent or an AI agent.  
Note: Where a figure or a record says agent without saying which kind, it has meant a human agent until recently, and most still do. The time components, schedules, adherence and shrinkage apply to human agents only; a figure that mixes both kinds must say so.  
Kinds: [Human agent](#wfm-0176), [AI agent](#wfm-0177).  
Agent has skill: [Skill](#wfm-0107) `WFM-0120`.  
Agent can be in state: [Agent state](#wfm-0112) `WFM-0131`.  
Linked from: [Contact](#wfm-0109) ([is handled by](#wfm-0124)).

### <a id="wfm-0105"></a><a id="WFM-0105"></a>Team `WFM-0105`

A group of agents who report to one supervisor.  
Team is based at: [Site](#wfm-0106) `WFM-0119`.  
Linked from: [Human agent](#wfm-0176) ([is a member of](#wfm-0118)).

### <a id="wfm-0106"></a><a id="WFM-0106"></a>Site `WFM-0106`

A place, physical or virtual, that agents are attached to for planning and reporting.  
Also called: Location.  
Site is in region: [Region](#wfm-0174) `WFM-0175`.  
Linked from: [Human agent](#wfm-0176) or [Team](#wfm-0105) ([is based at](#wfm-0119)).

### <a id="wfm-0107"></a><a id="WFM-0107"></a>Skill `WFM-0107`

An ability to handle one kind of work, recorded against an agent so that routing and scheduling can match agents to work.  
Linked from: [Agent](#wfm-0104) ([has skill](#wfm-0120)); [Queue](#wfm-0108) ([requires skill](#wfm-0121)).

### <a id="wfm-0108"></a><a id="WFM-0108"></a>Queue `WFM-0108`

A line of contacts of one kind waiting for an agent. It is the level at which demand is forecast and service is measured.  
Note: Systems differ on whether a queue, a skill and a work type are one thing or three. Here a queue holds waiting contacts and a skill belongs to an agent.  
Queue requires skill: [Skill](#wfm-0107) `WFM-0121`.  
Queue is on channel: a channel `WFM-0122`.  
Queue is in region: [Region](#wfm-0174) `WFM-0175`.  
Linked from: [Contact](#wfm-0109) ([waits in](#wfm-0123)); [Forecast](#wfm-0116) or [Staffing requirement](#wfm-0117) ([is made for queue](#wfm-0132)).

### <a id="wfm-0109"></a><a id="WFM-0109"></a>Contact `WFM-0109`

One piece of customer work on one channel: a call, a chat session, an email or a case.  
Also called: Interaction.  
Note: Whether a transferred call is one contact or two, and whether a reopened case is a new contact, are counting rules not yet recorded.  
Contact is on channel: a channel `WFM-0122`.  
Contact waits in: [Queue](#wfm-0108) `WFM-0123`.  
Contact is handled by: [Agent](#wfm-0104) `WFM-0124`.  
Contact is escalated to: [Human agent](#wfm-0176) `WFM-0179`.

### <a id="wfm-0110"></a><a id="WFM-0110"></a>Interval `WFM-0110`

One of the equal periods a day is divided into for forecasting, staffing and reporting, usually 15 or 30 minutes long.  
Also called: Planning interval, Reporting interval.  
Linked from: [Forecast](#wfm-0116) or [Staffing requirement](#wfm-0117) ([covers interval](#wfm-0133)).

### <a id="wfm-0111"></a><a id="WFM-0111"></a>Scheduled activity `WFM-0111`

A kind of work or time away that a schedule can assign, such as taking contacts, a break or training. It is what the plan says an agent should be doing.  
Also called: Activity code, Schedule activity.  
Scheduled activity is planned as: a time component `WFM-0129`.  
Linked from: [Shift segment](#wfm-0114) ([is scheduled as](#wfm-0128)).

### <a id="wfm-0112"></a><a id="WFM-0112"></a>Agent state `WFM-0112`

A condition the contact platform records an agent as being in at a moment, such as available, on a contact or not ready. It is what the agent is recorded as actually doing.  
Also called: Agent status, Real-time state.  
Note: For asynchronous work the tool that holds the item records the state of the item, not of the agent. That third system is not yet recorded.  
Agent state is counted as: a time component `WFM-0130`.  
Linked from: [Agent](#wfm-0104) ([can be in state](#wfm-0131)).

### <a id="wfm-0113"></a><a id="WFM-0113"></a>Shift `WFM-0113`

One agent's scheduled working period on one day, with a start, a length and the placement of breaks and other activities.  
Shift is assigned to: [Human agent](#wfm-0176) `WFM-0125`.  
Shift belongs to schedule: [Schedule](#wfm-0115) `WFM-0126`.  
Linked from: [Shift segment](#wfm-0114) ([is a segment of](#wfm-0127)).

### <a id="wfm-0114"></a><a id="WFM-0114"></a>Shift segment `WFM-0114`

A continuous stretch of a shift assigned to one scheduled activity.  
Also called: Activity block.  
Shift segment is a segment of: [Shift](#wfm-0113) `WFM-0127`.  
Shift segment is scheduled as: [Scheduled activity](#wfm-0111) `WFM-0128`.

### <a id="wfm-0115"></a><a id="WFM-0115"></a>Schedule `WFM-0115`

The shifts assigned to a group of agents over a period.  
Also called: Roster.  
Linked from: [Shift](#wfm-0113) ([belongs to schedule](#wfm-0126)).

### <a id="wfm-0116"></a><a id="WFM-0116"></a>Forecast `WFM-0116`

A prediction of the contacts a queue will receive and the time each will take, for each interval of a future period.  
Also called: Demand forecast, Workload forecast.  
Note: The number of contacts it predicts is the count forecast contacts (WFM-0192).  
Forecast is made for queue: [Queue](#wfm-0108) `WFM-0132`.  
Forecast covers interval: [Interval](#wfm-0110) `WFM-0133`.  
Linked from: [Staffing requirement](#wfm-0117) ([is worked out from](#wfm-0134)).

### <a id="wfm-0117"></a><a id="WFM-0117"></a>Staffing requirement `WFM-0117`

The number of agents needed on a queue in an interval to meet its service target, worked out from the forecast.  
Also called: Agent requirement, Required staff.  
Note: The number itself is the count required agents (WFM-0180).  
Staffing requirement is made for queue: [Queue](#wfm-0108) `WFM-0132`.  
Staffing requirement covers interval: [Interval](#wfm-0110) `WFM-0133`.  
Staffing requirement is worked out from: [Forecast](#wfm-0116) `WFM-0134`.

### <a id="wfm-0174"></a><a id="WFM-0174"></a>Region `WFM-0174`

A geographic grouping of queues and sites, used for planning and reporting. A region can sit inside a larger one.  
Also called: Geographic region, Sub-region.  
Note: Different from a site, which is a place agents are attached to. Regions are drawn by the organization and are redrawn when it reorganizes, so a figure by region names the version of the grouping it used.  
Region is in region: [Region](#wfm-0174) `WFM-0175`.  
Linked from: [Site](#wfm-0106) or [Queue](#wfm-0108) or [Region](#wfm-0174) ([is in region](#wfm-0175)).

### <a id="wfm-0176"></a><a id="WFM-0176"></a>Human agent `WFM-0176`

A person who handles contacts, whether employed by the operation or by an outsourcing partner.  
Also called: Advisor, CSR, Customer service representative, Live agent, Representative.  
Note: Includes a person who watches several AI agents' conversations and steps in when needed: the role is a way of working, recorded with the supervises relationship, not a third kind of agent.  
A kind of: [Agent](#wfm-0104), so it takes part in every relationship of agent.  
Human agent is a member of: [Team](#wfm-0105) `WFM-0118`.  
Human agent is based at: [Site](#wfm-0106) `WFM-0119`.  
Human agent supervises: [AI agent](#wfm-0177) `WFM-0178`.  
Linked from: [Shift](#wfm-0113) ([is assigned to](#wfm-0125)); [Contact](#wfm-0109) ([is escalated to](#wfm-0179)); [Bid shift pattern](#wfm-0206) ([is awarded to](#wfm-0207)).

### <a id="wfm-0177"></a><a id="WFM-0177"></a>AI agent `WFM-0177`

Software that handles contacts on its own by holding the conversation with the customer, such as a voice bot, a chatbot or an AI virtual agent.  
Also called: AI virtual agent, Bot, Conversational AI agent, Virtual agent.  
Note: A menu-driven phone system that only takes key presses is a self-service channel, not an agent. A tool that helps a human agent while the human holds the conversation is an aid to that agent, not an agent.  
Note: A contact an AI agent handles without passing it to a human agent is a self-service contact that ended in self-service; one it passes on is counted in contacts transferred from self-service. The AI agent does not appear in offered contacts until the contact enters a queue for a human agent.  
A kind of: [Agent](#wfm-0104), so it takes part in every relationship of agent.  
Linked from: [Human agent](#wfm-0176) ([supervises](#wfm-0178)).

### <a id="wfm-0206"></a><a id="WFM-0206"></a>Bid shift pattern `WFM-0206`

A pattern of shifts offered to agents in a shift bid before any agent holds it: a start time, length and break placement for each working day of a week, offered a stated number of times.  
Also called: Bid line, Open shift pattern, Shift line.  
Note: Patterns are usually cut from a prepared schedule so that, together, they meet the requirement; when an agent is awarded one, its shifts become that agent's.  
Bid shift pattern is awarded to: [Human agent](#wfm-0176) `WFM-0207`.

## Relationships

### <a id="wfm-0118"></a><a id="WFM-0118"></a>is a member of `WFM-0118`

The human agent belongs to the team.  
From: [Human agent](#wfm-0176).  
To: [Team](#wfm-0105).

### <a id="wfm-0119"></a><a id="WFM-0119"></a>is based at `WFM-0119`

The human agent or team is attached to the site.  
From: [Human agent](#wfm-0176) or [Team](#wfm-0105).  
To: [Site](#wfm-0106).

### <a id="wfm-0120"></a><a id="WFM-0120"></a>has skill `WFM-0120`

The agent is recorded as able to handle the kind of work the skill names.  
From: [Agent](#wfm-0104).  
To: [Skill](#wfm-0107).

### <a id="wfm-0121"></a><a id="WFM-0121"></a>requires skill `WFM-0121`

Contacts in the queue may be given only to agents who have the skill.  
From: [Queue](#wfm-0108).  
To: [Skill](#wfm-0107).

### <a id="wfm-0122"></a><a id="WFM-0122"></a>is on channel `WFM-0122`

The contact arrives and is worked on the channel, or the queue holds contacts of the channel.  
From: [Contact](#wfm-0109) or [Queue](#wfm-0108).  
To: a channel.

### <a id="wfm-0123"></a><a id="WFM-0123"></a>waits in `WFM-0123`

The contact is placed in the queue until an agent takes it or the customer gives up.  
From: [Contact](#wfm-0109).  
To: [Queue](#wfm-0108).

### <a id="wfm-0124"></a><a id="WFM-0124"></a>is handled by `WFM-0124`

The agent, human or AI, works the contact. A contact can be handled by more than one agent, one after another, such as an AI agent and then a human agent.  
From: [Contact](#wfm-0109).  
To: [Agent](#wfm-0104).

### <a id="wfm-0125"></a><a id="WFM-0125"></a>is assigned to `WFM-0125`

The shift is to be worked by the human agent.  
From: [Shift](#wfm-0113).  
To: [Human agent](#wfm-0176).

### <a id="wfm-0126"></a><a id="WFM-0126"></a>belongs to schedule `WFM-0126`

The shift is one of the shifts the schedule is made of.  
From: [Shift](#wfm-0113).  
To: [Schedule](#wfm-0115).

### <a id="wfm-0127"></a><a id="WFM-0127"></a>is a segment of `WFM-0127`

The shift segment is one stretch of the shift. The segments of a shift do not overlap and together fill it.  
From: [Shift segment](#wfm-0114).  
To: [Shift](#wfm-0113).

### <a id="wfm-0128"></a><a id="WFM-0128"></a>is scheduled as `WFM-0128`

The shift segment is assigned to the scheduled activity.  
From: [Shift segment](#wfm-0114).  
To: [Scheduled activity](#wfm-0111).

### <a id="wfm-0129"></a><a id="WFM-0129"></a>is planned as `WFM-0129`

Time scheduled for the activity is planned as the time component. Each scheduled activity is planned as exactly one time component: a leaf where one fits, such as break, and otherwise the smallest component that holds all of it. Time scheduled for taking contacts is planned as productive time, because a plan cannot say how it will divide between work and waiting.  
From: [Scheduled activity](#wfm-0111).  
To: a time component.

### <a id="wfm-0130"></a><a id="WFM-0130"></a>is counted as `WFM-0130`

Time an agent spends in the state is counted in the time component. Each stretch of time in a state is counted in exactly one leaf time component. The state usually settles which; where it does not, the schedule does: time in a break state up to the scheduled length is break, and time beyond it is break overrun. Time outside the roster is counted as unscheduled overtime, whatever the state.  
Note: This is the mapping an operation makes from its own state and reason codes to the time components. Until it is made, figures from two platforms cannot be compared.  
From: [Agent state](#wfm-0112).  
To: a time component.

### <a id="wfm-0131"></a><a id="WFM-0131"></a>can be in state `WFM-0131`

The agent is recorded in the agent state for a stretch of time. An agent is in one state at a time.  
From: [Agent](#wfm-0104).  
To: [Agent state](#wfm-0112).

### <a id="wfm-0132"></a><a id="WFM-0132"></a>is made for queue `WFM-0132`

The forecast or staffing requirement is for the queue.  
From: [Forecast](#wfm-0116) or [Staffing requirement](#wfm-0117).  
To: [Queue](#wfm-0108).

### <a id="wfm-0133"></a><a id="WFM-0133"></a>covers interval `WFM-0133`

The forecast or staffing requirement holds a value for the interval.  
From: [Forecast](#wfm-0116) or [Staffing requirement](#wfm-0117).  
To: [Interval](#wfm-0110).

### <a id="wfm-0134"></a><a id="WFM-0134"></a>is worked out from `WFM-0134`

The staffing requirement is computed from the forecast.  
From: [Staffing requirement](#wfm-0117).  
To: [Forecast](#wfm-0116).

### <a id="wfm-0175"></a><a id="WFM-0175"></a>is in region `WFM-0175`

The queue, site or smaller region belongs to the region.  
From: [Site](#wfm-0106) or [Queue](#wfm-0108) or [Region](#wfm-0174).  
To: [Region](#wfm-0174).

### <a id="wfm-0178"></a><a id="WFM-0178"></a>supervises `WFM-0178`

The human agent watches the AI agent's conversations as they happen and can step in or take over.  
Also called: oversees.  
Note: How many AI agent conversations one human agent can supervise at once is a staffing input, the supervision concurrency limit (WFM-0191), as the chat concurrency limit is for chat.  
From: [Human agent](#wfm-0176).  
To: [AI agent](#wfm-0177).

### <a id="wfm-0179"></a><a id="WFM-0179"></a>is escalated to `WFM-0179`

The contact, first handled by an AI agent, is passed to the human agent to finish.  
Also called: is transferred to.  
From: [Contact](#wfm-0109).  
To: [Human agent](#wfm-0176).

### <a id="wfm-0207"></a><a id="WFM-0207"></a>is awarded to `WFM-0207`

The bid shift pattern was given to the human agent in a shift bid.  
Note: Ties between agents bidding for the same pattern are usually settled by rank, then seniority, then the time of the bid.  
From: [Bid shift pattern](#wfm-0206).  
To: [Human agent](#wfm-0176).

## Channels

### <a id="wfm-0099"></a><a id="WFM-0099"></a>Voice `WFM-0099`

Live spoken conversation between a customer and an agent. An agent works one voice contact at a time.  
Also called: Phone, Telephone.

### <a id="wfm-0100"></a><a id="WFM-0100"></a>Chat `WFM-0100`

Live written conversation in which the customer waits for each reply. An agent may work more than one chat session at a time.  
Also called: Live chat, Web chat.

### <a id="wfm-0101"></a><a id="WFM-0101"></a>Asynchronous work `WFM-0101`

Work on items that are not live conversations. The customer does not wait on the line for the reply, and an item can sit untouched between the times an agent works it.  
Also called: Deferred work, Non-real-time work.  
Note: Messaging in which replies may come hours apart behaves as asynchronous work; messaging answered while the customer waits behaves as chat. It is not yet recorded as a channel of its own.

### <a id="wfm-0102"></a><a id="WFM-0102"></a>Email `WFM-0102`

Asynchronous work on customer email.  
A kind of: [Asynchronous work](#wfm-0101).

### <a id="wfm-0103"></a><a id="WFM-0103"></a>Case work `WFM-0103`

Asynchronous work on cases, tickets or other items that are not a message from a customer.  
Also called: Back-office work.  
A kind of: [Asynchronous work](#wfm-0101).

## Parameters

### <a id="wfm-0062"></a><a id="WFM-0062"></a>Service threshold `WFM-0062`

The longest wait before answer that counts as meeting the service level target, in seconds.  
Also called: Acceptable wait time, Answer time threshold, Target answer time.

### <a id="wfm-0063"></a><a id="WFM-0063"></a>Short-abandon threshold `WFM-0063`

The wait at or below which an abandoned contact is treated as a misdial or accidental disconnect, in seconds.  
Note: Assumed to be no longer than the service threshold.

### <a id="wfm-0161"></a><a id="WFM-0161"></a>Repeat-contact window `WFM-0161`

How long after a contact ends a further contact from the same customer counts as a repeat of it, in hours.  
Note: Twenty-four hours is common. The window must be stated wherever a figure depends on it.

### <a id="wfm-0170"></a><a id="WFM-0170"></a>Forecast horizon `WFM-0170`

How far ahead of the period a forecast was fixed: the time from the forecast being made to the start of the period it forecasts.  
Also called: Forecast lead time, Lead time.  
Note: Error usually grows with the horizon, so accuracy figures compare only at the same horizon. An operation that reforecasts keeps each version and scores each at its own horizon; an accuracy figure that averages horizons hides how far ahead the plan could be trusted.

### <a id="wfm-0171"></a><a id="WFM-0171"></a>Chat concurrency limit `WFM-0171`

The most chat sessions one agent is given at the same time.  
Also called: Chats at once, Concurrency, Concurrent chat limit.  
Note: Set by routing. The concurrency an agent actually works, averaged over the day, is lower than the limit and varies from agent to agent and hour to hour.

### <a id="wfm-0184"></a><a id="WFM-0184"></a>Service level target `WFM-0184`

The share of contacts an operation aims to answer within the service threshold, such as 80 percent in an 80/20 target.  
Also called: Service level goal, Target service level.  
Note: A target is a setting, not a measure: it says what service level should be, not what it was. Staffing figures worked out at different targets do not compare. For a group of queues, the target is the targets of its queues weighted by their offered contacts.

### <a id="wfm-0185"></a><a id="WFM-0185"></a>Maximum occupancy `WFM-0185`

The highest occupancy staffing is planned at: required agents are never fewer than the workload divided by it.  
Also called: Occupancy cap, Occupancy ceiling.  
Note: Set to keep agents from working at sustained high occupancy. Where the service level target alone would need fewer agents, the cap decides the requirement; it bites most on large queues.

### <a id="wfm-0186"></a><a id="WFM-0186"></a>Average patience `WFM-0186`

The mean time a customer will wait for an answer before abandoning, for a queue or channel, in seconds.  
Also called: Mean patience, Mean time to abandon.  
Note: It cannot be read off directly: a contact answered before the customer would have given up hides how long they would have waited, so it is estimated from both abandoned and answered contacts. Erlang A uses it; Erlang C assumes customers never abandon. It is not the average wait of abandoned contacts, which is shorter.

### <a id="wfm-0191"></a><a id="WFM-0191"></a>Supervision concurrency limit `WFM-0191`

The most AI agent conversations one human agent supervises at the same time.  
Also called: AI conversations per supervisor, AI supervision ratio.  
Note: The setting behind the supervises relationship (WFM-0178), as the chat concurrency limit is for chat. Published ratios of supervisors to AI agents running at once vary widely with the work and with how far the AI agent has proved itself.

### <a id="wfm-0193"></a><a id="WFM-0193"></a>Forecast range coverage `WFM-0193`

The probability that the actual falls between the low and high ends of a forecast range, such as 80 or 95 percent.  
Also called: Forecast range confidence, Prediction interval level.  
Note: A wider coverage gives a wider range. Ranges at different coverages do not compare.

### <a id="wfm-0196"></a><a id="WFM-0196"></a>Demand profile `WFM-0196`

Index values that spread a level of contacts across a calendar: months of a year, days of a week or intervals of a day.  
Also called: Arrival pattern, Intraday pattern, Seasonal index, Volume distribution.  
Note: Each set of values says what share of the larger period's contacts falls in each smaller one, or how each compares with the average. Profiles are usually built from history, one per weekday for the intraday shape, and smoothed. Which form the values take must be stated.

### <a id="wfm-0211"></a><a id="WFM-0211"></a>Minimum rest between shifts `WFM-0211`

The shortest time allowed between the end of one of an agent's shifts and the start of the next.  
Also called: Daily rest, Minimum turnaround.  
Note: Often set by law or agreement; in the European Union it is at least 11 consecutive hours in every 24.

### <a id="wfm-0212"></a><a id="WFM-0212"></a>Maximum weekly working hours `WFM-0212`

The most hours an agent may be scheduled to work in a week, overtime included.  
Also called: Maximum hours per week, Weekly hours cap.  
Note: Whether it applies to each week or to an average over several weeks must be stated: the European Union limit of 48 hours is an average over a reference period of up to four, six or twelve months.

### <a id="wfm-0213"></a><a id="WFM-0213"></a>Minimum agents per open queue `WFM-0213`

The fewest agents kept open for a queue whenever it is open, whatever the forecast says.  
Also called: Minimum staff required, Minimum staffing.  
Note: It overrides required agents in quiet intervals, where the forecast would call for fewer.

### <a id="wfm-0217"></a><a id="WFM-0217"></a>Planned shrinkage `WFM-0217`

The share of paid time a capacity plan expects agents to spend away from handling contacts.  
Also called: Shrinkage assumption.  
Note: A planning setting, compared afterwards with measured shrinkage. It must be stated on the same base as the hours per full-time equivalent: leave counted in one must not be counted again in the other.

### <a id="wfm-0218"></a><a id="WFM-0218"></a>Hours per full-time equivalent `WFM-0218`

The paid hours one full-time employee gives in a planning period, such as a week, a month or a year.  
Also called: Annual work hours, FTE hours.  
Note: Whether leave and public holidays are already taken out of it must be stated, and planned shrinkage set to match.

### <a id="wfm-0220"></a><a id="WFM-0220"></a>New-hire ramp curve `WFM-0220`

The share of a proficient agent's output a new hire gives, by time since they started handling contacts.  
Also called: Proficiency curve, Ramp curve, Speed to proficiency curve.  
Note: It rises from a starting share to one. Real curves are seldom straight: most of the gain often comes early, or comes after a slow start once enough is learned. A plan that treats new hires as proficient from the first day understaffs while they ramp.

### <a id="wfm-0225"></a><a id="WFM-0225"></a>Planned occupancy `WFM-0225`

The occupancy a capacity plan assumes agents will work at when it turns workload into hours.  
Also called: Occupancy assumption.  
Note: Usually set at or below the maximum occupancy (WFM-0185); interval staffing works out occupancy from the queue instead of assuming it.

### <a id="wfm-0233"></a><a id="WFM-0233"></a>Forecast quantity `WFM-0233`

Which quantity a forecast predicts and is scored on: contacts, handle time, or the workload that is their product.  
Also called: Forecast target, Forecast variable.  
Note: An accuracy figure is in the unit of this quantity, or is a share of it. Figures for different quantities are not compared: a volume forecast and a handle time forecast err for different reasons.

### <a id="wfm-0234"></a><a id="WFM-0234"></a>Forecast level of detail `WFM-0234`

What one period t is when a forecast is scored: the length of the period, such as an interval, a day or a week, and the grouping, such as one queue or all queues together.  
Also called: Forecast granularity, Scoring level.  
Note: Errors offset inside a period, so the same forecast scores better at a coarser level: a day can be right while its intervals are wrong. Figures compare only at the same level of detail.

### <a id="wfm-0235"></a><a id="WFM-0235"></a>Headcount basis `WFM-0235`

Whether a number of employees counts people or full-time equivalents.  
Also called: People or full-time equivalents.  
Note: The unit Employees allows either and asks for it to be stated. Two headcount figures compare, and may be subtracted, only on the same basis.

### <a id="wfm-0239"></a><a id="WFM-0239"></a>Seasonal period `WFM-0239`

The number of periods after which a pattern in demand repeats: with half-hour intervals, 48 for a daily pattern and 336 for a weekly one.  
Also called: Season length, Seasonal lag.  
Note: Contact demand usually repeats by time of day and by day of week at once. A figure that depends on the seasonal period must say which was used; a week is the usual choice for interval data.

### <a id="wfm-0240"></a><a id="WFM-0240"></a>Interval length `WFM-0240`

The length of one interval (WFM-0110), commonly 15, 30 or 60 minutes.  
Also called: Interval duration.  
Note: A count of agents in an interval is agent time divided by this length, so agent counts turn into agent hours only through it. Figures built on intervals of different lengths are not added or averaged together without converting first.

## Measures

### <a id="wfm-0035"></a><a id="WFM-0035"></a>Occupancy `WFM-0035`

How busy agents are while they are available for work.  
Also called: Agent occupancy, Occupancy rate.  
Note: In queueing theory occupancy is offered load divided by the number of agents. That form is not a ratio of time components and is not recorded as a variant.  
Direction: best within a range. Basis: [1](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf), [2](https://www.callcentrehelper.com/forecasting-fundamentals-9-maximum-occupancy-231177.htm).

#### <a id="wfm-0036"></a><a id="WFM-0036"></a>Occupancy: in-work time over productive time `WFM-0036` (recommended)

In-work time divided by in-work time plus available-idle time. Hold time and after-contact work are in the numerator. Breaks, meetings, training and every other not-ready state are in neither part.  
Recommended because: It compares time spent handling contacts with time spent ready for them, which is the question occupancy answers. Some sources write the base as all logged-in time while still placing training and meetings outside it. Basis: [1](https://www.bradcleveland.com/wp-content/uploads/2022/10/eBook-metrics.pdf), [2](https://blog.peopleware.com/wfm-fundamentals/occupancy-utilization-productivity-whats-the-difference).  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Productive time](#wfm-0025).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Counting rule: Credit when worked.  
Published definitions: 1 exact, 6 close, 3 possible.

#### <a id="wfm-0037"></a><a id="WFM-0037"></a>Occupancy: talk and after-contact work, hold left out `WFM-0037`

Talk time plus after-contact work, divided by the same plus available-idle time. Hold time is in neither part.  
Note: Voice only. The source defines handling as talk time plus after-call work and does not mention hold; this may be loose wording, not a deliberate rule.  
Numerator: [Talk time](#wfm-0029) + [After-contact work](#wfm-0031).  
Denominator: [Talk time](#wfm-0029) + [After-contact work](#wfm-0031) + [Available-idle time](#wfm-0026).  
Channel: [Voice](#wfm-0099).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0092"></a><a id="WFM-0092"></a>Occupancy: in-work time over logged-in time `WFM-0092`

In-work time divided by logged-in time. Breaks, training, meetings and every other not-ready state while signed in are in the denominator, so the figure can be lower than occupancy over productive time.  
Also called: Logon-time occupancy.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Logged-in time](#wfm-0012).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 5 close, 3 possible.

#### <a id="wfm-0093"></a><a id="WFM-0093"></a>Occupancy: in-work time over scheduled time `WFM-0093`

In-work time divided by scheduled time. Absence, lateness and every not-ready state are in the denominator.  
Note: The cited source gives scheduled time for the attribute being reported on. It is read here as all scheduled time.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 1 possible.

### <a id="wfm-0038"></a><a id="WFM-0038"></a>Utilization `WFM-0038`

The share of a base of agent time that went to a chosen kind of use.  
Also called: Agent utilization, Utilisation.  
Note: Published definitions disagree on whether waiting counts as utilized, on whether the base is paid, scheduled or logged-in time, and on where training and meetings sit. No variant is recommended, for that reason.  
Direction: best within a range. Basis: [1](https://www.techtarget.com/news/How-to-calculate-call-center-utilization-rates/850451/).

#### <a id="wfm-0039"></a><a id="WFM-0039"></a>Utilization: in-work time over paid time `WFM-0039`

In-work time divided by paid time: of every hour paid for, how much was the work. Unscheduled overtime is left out of the base.  
Also called: Financial utilization.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0040"></a><a id="WFM-0040"></a>Utilization: productive time over paid time `WFM-0040`

In-work time plus available-idle time, divided by paid time. Equal to one minus shrinkage on a paid basis. Unscheduled overtime is left out of the base.  
Numerator: [Productive time](#wfm-0025).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 1 close, 0 possible.

#### <a id="wfm-0041"></a><a id="WFM-0041"></a>Utilization: productive and enabling time over paid time `WFM-0041`

In-work time, available-idle time, training, coaching and meetings, divided by paid time. Unscheduled overtime is left out of the base.  
Note: The source lists training, meetings, huddles and other legitimate auxiliary activities. Which auxiliary activities count is read here as training, coaching and meetings.  
Numerator: [Productive time](#wfm-0025) + [Training](#wfm-0018) + [Coaching](#wfm-0019) + [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 0 possible.

#### <a id="wfm-0042"></a><a id="WFM-0042"></a>Utilization: in-work time over workable time `WFM-0042`

In-work time divided by paid time less off-schedule paid time, breaks and meals: of the rostered hours people could have worked, how much was the work.  
Also called: Operational utilization.  
Note: Off-schedule paid time includes unscheduled overtime, which is time worked. It is out of the base because the numerator does not hold the work done in it either.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Paid time](#wfm-0001) less [Off-schedule paid time](#wfm-0002), [Break](#wfm-0016), [Meal](#wfm-0017).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0043"></a><a id="WFM-0043"></a>Utilization: in-work and enabling time over workable time `WFM-0043`

In-work time plus training, coaching and meetings, divided by paid time less off-schedule paid time, breaks and meals.  
Also called: Operational utilization with readiness.  
Numerator: [In-work time](#wfm-0027) + [Training](#wfm-0018) + [Coaching](#wfm-0019) + [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001) less [Off-schedule paid time](#wfm-0002), [Break](#wfm-0016), [Meal](#wfm-0017).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0044"></a><a id="WFM-0044"></a>Utilization: logged-in time over scheduled time `WFM-0044`

Logged-in time divided by scheduled time. Waiting, breaks and training all count as utilized.  
Note: Sources call the denominator shift time. It is read here as scheduled time; one source leaves paid breaks, absence and lateness out of it.  
Numerator: [Logged-in time](#wfm-0012).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 2 close, 0 possible.

#### <a id="wfm-0094"></a><a id="WFM-0094"></a>Utilization: logged-in time over paid time `WFM-0094`

Logged-in time divided by paid time. Waiting, breaks and training while signed in all count as utilized; leave and absence do not. Unscheduled overtime is left out of the base.  
Numerator: [Logged-in time](#wfm-0012).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 0 close, 0 possible.

#### <a id="wfm-0136"></a><a id="WFM-0136"></a>Utilization: in-work and enabling time over paid time `WFM-0136`

In-work time plus training, coaching and meetings, divided by paid time. Waiting for contacts does not count as utilized, and only unscheduled overtime is taken out of the base.  
Note: The source counts handling time and other productive activity. Other productive activity is read here as training, coaching and meetings.  
Numerator: [In-work time](#wfm-0027) + [Training](#wfm-0018) + [Coaching](#wfm-0019) + [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

### <a id="wfm-0045"></a><a id="WFM-0045"></a>Shrinkage `WFM-0045`

The share of a base of agent time in which agents are not available for work.  
Also called: Schedule shrinkage, Shrink.  
Note: Direction is clear only for a part: less unplanned shrinkage is better, and planned shrinkage is best as planned. A figure that is too low can mean training and breaks are being skipped, or that the plan understates time away.  
Direction: best within a range. Basis: [1](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf), [2](https://www.gladly.ai/glossary/call-center-shrinkage/).

#### <a id="wfm-0046"></a><a id="WFM-0046"></a>Shrinkage: on paid time `WFM-0046` (recommended)

Paid time less productive time, divided by paid time. Unscheduled overtime is left out of both parts.  
Note: Unscheduled overtime (WFM-0152) is time worked, not time away, but it carries no split into productive and other time; left in, it would count as not available and push shrinkage up whenever overtime is worked. This project takes it out of both parts. Sources do not address it.  
Recommended because: ICMI defines shrinkage as the time employees are paid but are not available to handle contacts, which makes paid time the base. Other sources read agree, counting leave and holidays as well as training, coaching and meetings. Some vendors divide by scheduled time instead. Basis: [1](https://www.icmi.com/resources/2015/workforce-management-metrics-that-impact-your-organizations-culture), [2](https://arxiv.org/abs/2101.10122), [3](https://blog.peopleware.com/wfm-fundamentals/occupancy-utilization-productivity-whats-the-difference), [4](https://www.callcentrehelper.com/how-to-calculate-contact-centre-shrinkage-90353.htm).  
Numerator: [Paid time](#wfm-0001) less [Productive time](#wfm-0025), [Unscheduled overtime](#wfm-0152).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 5 close, 0 possible.

#### <a id="wfm-0047"></a><a id="WFM-0047"></a>Shrinkage: on scheduled time `WFM-0047`

Scheduled time less productive time, divided by scheduled time. Paid leave and holidays are outside it.  
Note: The source names scheduled time as a possible denominator and does not state the numerator. Restricting the numerator to the same base is this project's reading.  
Numerator: [Scheduled time](#wfm-0007) less [Productive time](#wfm-0025).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 1 close, 0 possible.

#### <a id="wfm-0048"></a><a id="WFM-0048"></a>Shrinkage: on logged-in time `WFM-0048`

Logged-in time less productive time, divided by logged-in time. Absence, lateness, leave and holidays are outside it.  
Note: The source names logged time as a possible denominator and does not state the numerator. Restricting the numerator to the same base is this project's reading.  
Numerator: [Logged-in time](#wfm-0012) less [Productive time](#wfm-0025).  
Denominator: [Logged-in time](#wfm-0012).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0049"></a><a id="WFM-0049"></a>Shrinkage: on paid time, enabling time left out `WFM-0049`

Paid time less productive time, training, coaching and meetings, divided by paid time. Scheduled enabling activity is not treated as shrinkage, and unscheduled overtime is left out of both parts.  
Note: The complement of the productive-and-enabling utilization variant.  
Numerator: [Paid time](#wfm-0001) less [Productive time](#wfm-0025), [Unscheduled overtime](#wfm-0152), [Training](#wfm-0018), [Coaching](#wfm-0019), [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001) less [Unscheduled overtime](#wfm-0152).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

### <a id="wfm-0050"></a><a id="WFM-0050"></a>Average handle time `WFM-0050`

The mean agent time spent per handled contact.  
Also called: AHT, Average handling time.  
Direction: no preferred direction. Basis: [1](https://www.icmi.com/resources/2022/average-handle-time-matters), [2](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf), [3](https://www.callcentrehelper.com/should-you-remove-aht-as-an-agent-target-216915.htm).

#### <a id="wfm-0051"></a><a id="WFM-0051"></a>Average handle time: voice, talk plus hold plus after-contact work `WFM-0051` (recommended)

Talk time, hold time and after-contact work on voice contacts, divided by handled voice contacts.  
Note: How transferred contacts count, and which interval a contact's time is credited to, are not yet stated.  
Recommended because: Talk, hold and after-contact work per handled contact is the core every source read shares. Some sources add further parts, such as dialling, conference time or work done before the contact; those are recorded as published definitions. Basis: [1](https://www.bradcleveland.com/wp-content/uploads/2022/10/eBook-metrics.pdf), [2](https://www.callcentrehelper.com/agent-occupancy-89603.htm).  
Numerator: [Voice in-work time](#wfm-0028).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Voice](#wfm-0099).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 8 close, 0 possible.

#### <a id="wfm-0052"></a><a id="WFM-0052"></a>Average handle time: chat, agent work time `WFM-0052`

Chat in-work time divided by handled chat sessions. This is agent work time, not the elapsed length of the session.  
Note: The session-length form is recorded as WFM-0172.  
Numerator: [Chat in-work time](#wfm-0032).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Chat](#wfm-0100).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0053"></a><a id="WFM-0053"></a>Average handle time: asynchronous work, touch time `WFM-0053`

Asynchronous in-work time divided by handled items. Time an item waits in a queue or sits open and untouched is not counted.  
Numerator: [Asynchronous in-work time](#wfm-0033).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Asynchronous work](#wfm-0101).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 0 possible.

#### <a id="wfm-0172"></a><a id="WFM-0172"></a>Average handle time: chat, session length `WFM-0172`

The time each handled chat session was open with an agent, from assignment to the agent until it ended, divided by handled chat sessions. Sessions overlap, so this is the customer's clock, not the agent's.  
Also called: Chat session elapsed time, Contact handle time, chat.  
Note: Longer than agent work time by roughly the concurrency actually worked: at two chats at once a session open for ten minutes holds about five minutes of the agent's time. Dividing by the limit, or by an average concurrency, only estimates agent work time; staffing from session length without that division overstates the agents needed.  
Numerator: [Chat session time](#wfm-0245).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Chat](#wfm-0100).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Depends on: [Chat concurrency limit](#wfm-0171).  
Published definitions: none recorded.

### <a id="wfm-0064"></a><a id="WFM-0064"></a>Service level `WFM-0064`

The share of contacts answered within the service threshold.  
Also called: SL, TSF, Telephone service factor.  
Note: Service above what is needed is paid for in idle agent time and does not buy more customer loyalty; service below it harms customers. The two sides are not equally bad: a shortfall is usually judged the worse, and contracts often penalise only the shortfall.  
Note: Grade of service is sometimes used for this and sometimes for the probability of blocking or delay; it is not recorded as a label. A service level agreement is a contract and is a different thing.  
Direction: best within a range. Basis: [1](https://www.copc.com/service-level-are-you-measuring-it-the-wrong-way/), [2](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf).

#### <a id="wfm-0065"></a><a id="WFM-0065"></a>Service level: abandons counted as misses `WFM-0065`

Contacts answered within the service threshold, divided by offered contacts. Every abandoned contact counts against the result.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Counting rule: Credit to arrival.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: 1 exact, 2 close, 3 possible.

#### <a id="wfm-0066"></a><a id="WFM-0066"></a>Service level: abandons removed `WFM-0066`

Contacts answered within the service threshold, divided by answered contacts. Abandoned contacts are in neither part.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Answered contacts](#wfm-0055).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: 1 exact, 0 close, 2 possible.

#### <a id="wfm-0067"></a><a id="WFM-0067"></a>Service level: abandons within the threshold counted as met `WFM-0067` (recommended)

Contacts answered within the service threshold plus contacts that abandoned within it, divided by offered contacts.  
Recommended because: ICMI prefers the method that credits contacts abandoned within the threshold and divides by every offered contact, because it shows the whole picture. This variant is a reading of that method, not a copy: ICMI prints the numerator as all answered contacts, which would count late answers as met, and it is read here as contacts answered within the threshold, in line with ICMI's own definition of service level. The printed form is recorded as DEF-0094. The dissent is substantial: Call Centre Helper prefers counting every abandon as a miss and regards crediting early abandons as flattering the result. Basis: [1](https://www.bradcleveland.com/wp-content/uploads/2022/10/eBook-metrics.pdf), [2](https://www.icmi.com/files/StudentResourcePage/CCMetrics/Service_Level_Calculations_Handout.pdf).  
Numerator: [Contacts answered within the service threshold](#wfm-0056) + [Short abandons](#wfm-0059) + [Contacts abandoned after the short-abandon threshold and within the service threshold](#wfm-0060).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: 0 exact, 2 close, 0 possible.

#### <a id="wfm-0095"></a><a id="WFM-0095"></a>Service level: short abandons removed, other abandons counted as misses `WFM-0095`

Contacts answered within the service threshold, divided by offered contacts less short abandons.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Offered contacts](#wfm-0054) less [Short abandons](#wfm-0059).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062), [Short-abandon threshold](#wfm-0063).  
Published definitions: 1 exact, 3 close, 3 possible.

#### <a id="wfm-0135"></a><a id="WFM-0135"></a>Service level: abandons within the threshold removed `WFM-0135`

Contacts answered within the service threshold, divided by answered contacts plus contacts that abandoned after the threshold. Contacts that abandoned within the threshold are in neither part.  
Note: The source ranks this as acceptable, below the variant that counts those abandons as met.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Offered contacts](#wfm-0054) less [Short abandons](#wfm-0059), [Contacts abandoned after the short-abandon threshold and within the service threshold](#wfm-0060).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: none recorded.

#### <a id="wfm-0173"></a><a id="WFM-0173"></a>Service level: abandons counted as misses, credited to completion `WFM-0173`

Contacts answered within the service threshold, divided by answered and abandoned contacts, each counted in the interval in which it was answered or abandoned rather than the one in which it arrived.  
Also called: Service level on contacts finished in the interval.  
Note: Over a day that starts and ends with an empty queue it gives the same figure as crediting to arrival. Interval by interval it does not: contacts still waiting at the end of an interval are left out of that interval and counted in a later one, so an interval where the queue builds reads better than it was, and the interval where it clears reads worse.  
Note: Common in platform interval reports. No published definition read so far states the crediting rule; the parts are those of WFM-0065.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Counting rule: Credit to completion.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: none recorded.

### <a id="wfm-0068"></a><a id="WFM-0068"></a>Abandonment rate `WFM-0068`

The share of offered contacts that abandoned the queue.  
Also called: ABA, Abandon rate, Abandonment.  
Note: A low figure is not proof of good service: callers' patience changes, so the rate can fall while waits grow. It is read with service level.  
Direction: lower is better. Basis: [1](https://www.icmi.com/resources/2018/putting-abandonment-in-perspective), [2](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf).

#### <a id="wfm-0069"></a><a id="WFM-0069"></a>Abandonment rate: all abandons `WFM-0069`

Abandoned contacts divided by offered contacts.  
Numerator: [Abandoned contacts](#wfm-0058).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 2 exact, 7 close, 1 possible.

#### <a id="wfm-0070"></a><a id="WFM-0070"></a>Abandonment rate: short abandons left out of the numerator `WFM-0070`

Abandoned contacts less short abandons, divided by offered contacts. Short abandons stay in the denominator.  
Also called: Net abandonment.  
Numerator: [Abandoned contacts](#wfm-0058) less [Short abandons](#wfm-0059).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Short-abandon threshold](#wfm-0063).  
Published definitions: 0 exact, 0 close, 1 possible.

#### <a id="wfm-0096"></a><a id="WFM-0096"></a>Abandonment rate: short abandons left out of both parts `WFM-0096` (recommended)

Abandoned contacts less short abandons, divided by offered contacts less short abandons.  
Recommended because: Sources describe leaving out very short abandons as normal practice, since those callers left before the centre could have answered. ICMI lists the unadjusted rate first and advises against using abandonment as a target on its own. Basis: [1](https://www.callcentrehelper.com/measure-call-abandon-rate-75869.htm), [2](https://www.geckoboard.com/resources/kpi-examples/call-abandonment-rate/), [3](https://www.nice.com/glossary/abandonment-rate).  
Numerator: [Abandoned contacts](#wfm-0058) less [Short abandons](#wfm-0059).  
Denominator: [Offered contacts](#wfm-0054) less [Short abandons](#wfm-0059).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Short-abandon threshold](#wfm-0063).  
Published definitions: 0 exact, 1 close, 0 possible.

#### <a id="wfm-0139"></a><a id="WFM-0139"></a>Abandonment rate: abandons within the service threshold left out of both parts `WFM-0139`

Contacts abandoned after the service threshold, divided by those contacts plus answered contacts. The cut-off is the service threshold, not a separate short-abandon threshold.  
Numerator: [Contacts abandoned after the service threshold](#wfm-0061).  
Denominator: [Offered contacts](#wfm-0054) less [Short abandons](#wfm-0059), [Contacts abandoned after the short-abandon threshold and within the service threshold](#wfm-0060).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: none recorded.

### <a id="wfm-0075"></a><a id="WFM-0075"></a>Attrition `WFM-0075`

The rate at which employees leave the organization.  
Also called: Annual attrition, Attrition rate.  
Note: The first source linked treats turnover as a cost to be reduced, which is the usual view. The second qualifies it: some departures are for good reasons, and pushing the figure down is not the same as keeping people engaged. A minority hold that it can be too low, where nobody moves on and there is no room to advance.  
Note: Turnover is used for the same idea in some organizations and for a different one in others; it is not recorded as a label. Average headcount, unqualified, is ambiguous between the two ways of taking the average. No variant is recommended: only one source read spells out how the average is taken, and none argues for one way over the other.  
Direction: lower is better. Basis: [1](https://www.icmi.com/resources/2017/the-truth-about-attrition-in-the-contact-center), [2](https://doi.org/10.1287/msom.5.2.79.16071).

#### <a id="wfm-0076"></a><a id="WFM-0076"></a>Attrition: separations over start-and-end average headcount `WFM-0076`

Employee separations in the period divided by the mean of the start and end headcount.  
Note: Whether agents who leave during training are counted is not stated. The source does not say whether a part-year figure is annualized; here it is not: the figure is the rate for the period as it stands, and the annualized form (WFM-0137) is the one to use for a figure scaled to a year.  
Numerator: [Employee separations](#wfm-0071).  
Denominator: [Average headcount, start and end](#wfm-0074).  
Unit: proportion.  
Roll-up: Ratio of sums across groups, recomputed across periods.  
Published definitions: 1 exact, 1 close, 1 possible.

#### <a id="wfm-0091"></a><a id="WFM-0091"></a>Attrition: separations over monthly average headcount `WFM-0091`

Employee separations in the period divided by the mean of the month-end headcounts across the period.  
Note: Whether agents who leave during training are counted is not stated. The source does not say whether a part-year figure is annualized; here it is not: the figure is the rate for the period as it stands, and the annualized form (WFM-0137) is the one to use for a figure scaled to a year.  
Numerator: [Employee separations](#wfm-0071).  
Denominator: [Average headcount, monthly](#wfm-0090).  
Unit: proportion.  
Roll-up: Ratio of sums across groups, recomputed across periods.  
Published definitions: 0 exact, 0 close, 1 possible.

#### <a id="wfm-0137"></a><a id="WFM-0137"></a>Attrition: annualized `WFM-0137`

Agents who left the job in the period divided by average headcount over the period, scaled to a year: multiplied by 12 and divided by the number of months in the period.  
Also called: Annualized attrition, Annualized turnover.  
Note: The source counts every exit from the job, including moves to other work inside the organization, so it can exceed a count of people leaving the organization. It does not say how the average headcount is taken. A short period scaled to a year assumes the rest of the year looks the same.  
Formula: (agents leaving the job in the period, divided by average headcount over the period), times 12, divided by months in the period.  
Unit: proportion.  
Range: at least 0, no upper limit.  
Published definitions: none recorded.

### <a id="wfm-0077"></a><a id="WFM-0077"></a>Schedule adherence `WFM-0077`

Whether agents were in the scheduled activity at the scheduled time.  
Also called: Adherence, Adherence to schedule.  
Note: Higher is better up to a ceiling a little below the whole shift. Holding agents to all of it means contacts are cut short or left to keep to the clock.  
Direction: best within a range. Basis: [1](https://www.assembled.com/blog/schedule-adherence-finding-the-sweet-spot), [2](https://www.callcentrehelper.com/how-do-i-calculate-schedule-adherence-113912.htm), [3](https://www.verint.com/blog/what-is-schedule-adherence-and-why-is-it-important-in-the-call-center/).

#### <a id="wfm-0078"></a><a id="WFM-0078"></a>Schedule adherence: share of the shift in the scheduled activity `WFM-0078` (recommended)

The share of the time units in a shift in which the agent's actual activity matched the scheduled activity.  
Note: The size of the time unit is not fixed by the source, which speaks both of intervals and of minutes. Counting by minute and counting by interval give different results.  
Recommended because: Time in adherence over scheduled time is the form most sources give, and it covers both how much was worked and when. The other variant gives the same figure when every scheduled minute is classed as in or out of adherence. Basis: [1](https://www.bradcleveland.com/wp-content/uploads/2022/10/eBook-metrics.pdf), [2](https://www.callcentrehelper.com/how-do-i-calculate-schedule-adherence-113912.htm).  
Formula: sum over t of a(t), divided by T; a(t) is 1 when the actual activity in time unit t matches the scheduled activity and 0 otherwise, so the sum is in-adherence time (WFM-0246); T is the number of scheduled time units in the period.  
Unit: proportion.  
Range: from 0 to 1.  
Published definitions: 0 exact, 5 close, 0 possible.

#### <a id="wfm-0097"></a><a id="WFM-0097"></a>Schedule adherence: in-adherence time over in- and out-of-adherence time `WFM-0097`

Time in adherence divided by time in adherence plus time out of adherence. Scheduled time is not the base, so time that is neither does not count.  
Numerator: [In-adherence time](#wfm-0246).  
Denominator: [In-adherence time](#wfm-0246) + [Out-of-adherence time](#wfm-0247).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 1 close, 0 possible.

### <a id="wfm-0079"></a><a id="WFM-0079"></a>Schedule conformance `WFM-0079`

Whether agents spent the scheduled amount of time in scheduled activities, regardless of when.  
Also called: Conformance.  
Note: Working less than the scheduled time and working more than it are both departures from the plan.  
Direction: best within a range. Basis: [1](https://www.assembled.com/blog/conformance-vs-adherence), [2](https://www.callcentrehelper.com/how-do-i-calculate-schedule-adherence-113912.htm).

#### <a id="wfm-0080"></a><a id="WFM-0080"></a>Schedule conformance: by activity, each capped at its schedule `WFM-0080`

For each scheduled activity, the lesser of scheduled and actual time; summed, and divided by total scheduled time.  
Formula: sum over activities a of min(S(a), R(a)), divided by sum over a of S(a); S is scheduled time and R is actual time in the activity (WFM-0248).  
Unit: proportion.  
Range: from 0 to 1.  
Direction: higher is better.  
Published definitions: none recorded.

#### <a id="wfm-0081"></a><a id="WFM-0081"></a>Schedule conformance: total time, capped at 100 percent `WFM-0081`

Total actual time divided by total scheduled time, capped at one. Extra time in one activity can make up for a shortfall in another.  
Formula: min(1, sum over a of R(a) divided by sum over a of S(a)); S is scheduled time and R is actual time in the activity (WFM-0248).  
Unit: proportion.  
Range: from 0 to 1.  
Direction: higher is better.  
Published definitions: 0 exact, 0 close, 1 possible.

#### <a id="wfm-0098"></a><a id="WFM-0098"></a>Schedule conformance: total time, not capped `WFM-0098` (recommended)

Total actual working time divided by total scheduled time. It exceeds 100 percent when more time is worked than was scheduled.  
Recommended because: Sources divide time worked by time scheduled with no cap, and show results above 100 percent. No source was found for capping the figure. Basis: [1](https://www.callcentrehelper.com/how-do-i-calculate-schedule-adherence-113912.htm), [2](https://www.nice.com/glossary/schedule-conformance).  
Formula: sum over a of R(a) divided by sum over a of S(a); S is scheduled time and R is actual time in the activity (WFM-0248).  
Unit: proportion.  
Range: at least 0, no upper limit.  
Published definitions: 1 exact, 4 close, 1 possible.

### <a id="wfm-0082"></a><a id="WFM-0082"></a>Forecast accuracy `WFM-0082`

How close a forecast was to what happened, stated as an error statistic.  
Also called: Forecast error.  
Note: In every variant y(t) is the actual, f(t) the forecast and e(t) = y(t) - f(t), over n periods. The quantity forecast (WFM-0233) and what one period is (WFM-0234) are parameters of every variant. A figure quoted as forecast accuracy means nothing until the statistic, the horizon and the level of detail are named.  
Direction: lower is better. Basis: [1](https://otexts.com/fpp3/accuracy.html).

#### <a id="wfm-0083"></a><a id="WFM-0083"></a>Mean absolute error `WFM-0083`

The average size of the error, in the units of the thing forecast.  
Also called: MAE.  
Formula: sum over t of |e(t)|, divided by n.  
Unit: unit of the forecast quantity.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0084"></a><a id="WFM-0084"></a>Root mean squared error `WFM-0084`

The square root of the average squared error. Large errors weigh more than small ones.  
Also called: RMSE.  
Formula: square root of (sum over t of e(t) squared, divided by n).  
Unit: unit of the forecast quantity.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0085"></a><a id="WFM-0085"></a>Mean absolute percentage error `WFM-0085`

The average of each period's error as a share of that period's actual, usually shown as a percentage. Every period weighs the same, however small its volume.  
Also called: MAPE.  
Note: Undefined when an actual is zero and unstable when actuals are small.  
Note: Periods whose actual is zero are left out of both the sum and n, and the number left out is reported with the figure.  
Formula: sum over t of |e(t) / y(t)|, divided by n.  
Unit: proportion.  
Range: at least 0, no upper limit.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0086"></a><a id="WFM-0086"></a>Symmetric mean absolute percentage error `WFM-0086`

The average of each period's error as a share of the mean of that period's actual and forecast. Bounded between 0 and 2, or 0 and 200 percent.  
Also called: sMAPE.  
Note: Periods in which the actual and the forecast are both zero are left out of both the sum and n, and the number left out is reported with the figure.  
Formula: sum over t of |e(t)| / ((|y(t)| + |f(t)|) / 2), divided by n.  
Unit: proportion.  
Range: from 0 to 2.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0087"></a><a id="WFM-0087"></a>Mean absolute scaled error `WFM-0087`

Mean absolute error divided by the mean absolute error of a seasonal naive forecast on the training data. Below one beats the naive forecast.  
Also called: MASE.  
Note: Each series, such as one queue, is scaled by its own naive error. A figure for several series is the mean of their scaled errors, not one error scaled by a pooled naive error.  
Formula: (sum over t of |e(t)| divided by n), divided by (sum over t from m+1 to T of |y(t) - y(t-m)| divided by (T - m)); m is the seasonal period (WFM-0239), y(t-m) the seasonal naive forecast (WFM-0238) and T the length of the training data.  
Unit: proportion.  
Range: at least 0, no upper limit.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234), [Seasonal period](#wfm-0239).  
Published definitions: none recorded.

#### <a id="wfm-0088"></a><a id="WFM-0088"></a>Mean error `WFM-0088`

The average error with its sign kept. It shows whether the forecast runs high or low, not how large the errors are.  
Also called: Bias, Forecast bias, ME.  
Formula: sum over t of e(t), divided by n.  
Unit: unit of the forecast quantity.  
Direction: best near zero.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0089"></a><a id="WFM-0089"></a>Weighted absolute percentage error `WFM-0089` (recommended)

Total absolute error as a share of total actual volume, usually shown as a percentage. Periods weigh in proportion to their volume.  
Also called: WAPE.  
Recommended because: Low-volume periods distort it less than they distort the mean absolute percentage error, and it follows the cost of intraday error more closely. It says nothing about direction, so it is reported with the mean error. Hyndman prefers the mean absolute scaled error when comparing across series; Call Centre Helper recommends the mean absolute percentage error. Basis: [1](https://arxiv.org/abs/2101.10122), [2](https://otexts.com/fpp3/accuracy.html).  
Formula: sum over t of |e(t)|, divided by sum over t of y(t).  
Unit: proportion.  
Range: at least 0, no upper limit.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0138"></a><a id="WFM-0138"></a>Percentage error by interval `WFM-0138`

Each interval's forecast less its actual, as a share of the actual, with the sign kept, usually shown as a percentage. It is reported interval by interval and not averaged.  
Also called: Forecast variance, Percent variance.  
Note: The sign runs the other way from e(t): a positive figure means the forecast was high. Undefined when an actual is zero.  
Formula: (f(t) - y(t)) / y(t), for each period t.  
Unit: proportion.  
Range: at least -1, no upper limit.  
Direction: best near zero.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

#### <a id="wfm-0197"></a><a id="WFM-0197"></a>Percentage bias `WFM-0197`

Total forecast less total actual, as a share of total actual, with the sign kept. Above zero the forecast ran high.  
Also called: Forecast bias percentage, PBIAS.  
Note: The signed partner of the weighted absolute percentage error. Its sign is the opposite of the mean error's, which subtracts the forecast from the actual.  
Formula: sum over t of (f(t) - y(t)), divided by sum over t of y(t).  
Unit: proportion.  
Range: at least -1, no upper limit.  
Direction: best near zero.  
Depends on: [Forecast horizon](#wfm-0170), [Forecast quantity](#wfm-0233), [Forecast level of detail](#wfm-0234).  
Published definitions: none recorded.

### <a id="wfm-0140"></a><a id="WFM-0140"></a>Average speed of answer `WFM-0140`

How long contacts wait in queue, on average, before an agent takes them.  
Also called: ASA, Speed of answer.  
Note: A shorter wait is bought with more staff and lower occupancy, and returns diminish as the wait approaches zero, so the figure is judged against a band rather than minimized. An average also hides the spread: most contacts may be answered at once while a few wait minutes. Sources pair it with service level, which ICMI treats as the primary measure; with a service-level target set, the average wait largely follows from it.  
Note: Average wait time is used by some sources for this measure and by others for the wait of all contacts including those that abandon; it is not recorded as a label. The average delay of delayed contacts, which averages only the contacts that waited at all, answers a different question and is not a variant. Treating abandons as censored waits and estimating the wait they would have had is a further method, used in analysis rather than reporting, and is not recorded.  
Direction: best within a range. Basis: [1](https://www.copc.com/service-level-are-you-measuring-it-the-wrong-way/), [2](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf), [3](https://help.nicecxone.com/content/workforcemanagement/staffingrequirementcalculations.htm).

#### <a id="wfm-0141"></a><a id="WFM-0141"></a>Average speed of answer: queue wait of answered contacts over answered contacts `WFM-0141` (recommended)

The total queue wait of answered contacts, counting a contact answered at once as zero, divided by answered contacts. The wait runs from entering the queue to being routed to an agent; menus and announcements before the queue, and any time the contact rings at the agent, are outside it.  
Note: Sources say connected to an agent; it is read here as routed, because the sources that count ringing at the agent add it as an extra part. Abandoned contacts are in neither part. Where a contact overflows from one queue to another, the wait runs from the first queue it entered. ICMI advises reading it by interval: a figure for a whole day averages away the intervals that matter.  
Recommended because: ICMI defines it this way in both its metrics tutorial and its guide to contact-centre metrics: the queue wait of every answered contact, including those answered at once, over answered contacts, with the clock starting when the contact enters the queue. Most other sources read agree. The ICMI tutorial's summary box divides by all calls, which its own text contradicts; some vendors add ring time or measure from the start of the contact. Basis: [1](https://www.bradcleveland.com/wp-content/uploads/2022/10/eBook-metrics.pdf), [2](https://www.icmi.com/files/StudentResourcePage/CCF/CCMetricsKPIs.pdf).  
Numerator: [Queue wait of answered contacts](#wfm-0241).  
Denominator: [Answered contacts](#wfm-0055).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 3 exact, 5 close, 1 possible.

#### <a id="wfm-0142"></a><a id="WFM-0142"></a>Average speed of answer: ring time included `WFM-0142`

The queue wait of answered contacts plus the time each rang at the agent before being picked up, divided by answered contacts. It differs from the queue-wait form only where contacts ring at the agent; with automatic answer the two are equal.  
Numerator: [Queue wait of answered contacts](#wfm-0241) + [Ring time of answered contacts](#wfm-0242).  
Denominator: [Answered contacts](#wfm-0055).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 2 exact, 0 close, 0 possible.

#### <a id="wfm-0143"></a><a id="WFM-0143"></a>Average speed of answer: measured from the start of the contact `WFM-0143`

The time from the contact arriving, including any menu or announcement before the queue, to its being routed to an agent, over answered contacts.  
Note: Usually reported where the customer's whole wait matters more than the queue alone. It is longer than the queue-wait form by the time spent in the menu, which the staffing plan does not control.  
Numerator: [Queue wait of answered contacts](#wfm-0241) + [Pre-queue time of answered contacts](#wfm-0243).  
Denominator: [Answered contacts](#wfm-0055).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0144"></a><a id="WFM-0144"></a>Average speed of answer: all offered contacts, time to abandon included `WFM-0144`

The queue wait of answered contacts plus the time abandoned contacts waited before leaving, divided by offered contacts.  
Also called: Average wait including abandons.  
Note: Koole presents this as one of the choices an average wait must make about abandons. It is shorter than the answered-only form when abandoned contacts leave, on average, sooner than answered contacts are routed, and longer when they leave later.  
Numerator: [Queue wait of answered contacts](#wfm-0241) + [Queue wait of abandoned contacts](#wfm-0244).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 0 close, 1 possible.

### <a id="wfm-0145"></a><a id="WFM-0145"></a>Absenteeism rate `WFM-0145`

How much scheduled work is lost because agents are not there when rostered.  
Also called: Absence rate, Unplanned absence rate.  
Note: Lower is better, with two cautions from the sources: some unplanned absence is unavoidable, so the figure never reaches zero, and a fall can mean people are coming to work ill rather than that absence is being managed better. A low figure for a whole centre can also hide one team with high absence; the trend by team says more than the level.  
Note: Planned leave is outside it in every contact-centre source read except one platform, where it depends on configuration. Sources split on lateness and leaving early: some count them as absenteeism, others report them separately as tardiness. ICMI publishes no formula, and the WFM Labs wiki gave both forms until 1 December 2026. National statistics use different measures again: persons with an absence over employment, or hours lost over hours usually worked.  
Direction: lower is better. Basis: [1](https://www.callcentrehelper.com/calculate-absenteeism-132266.htm), [2](https://www.personneltoday.com/hr/employees-bring-sickness-to-work-as-absence-levels-drop), [3](https://www.verint.com/blog/how-to-keep-call-center-absenteeism-under-control/).

#### <a id="wfm-0146"></a><a id="WFM-0146"></a>Absenteeism rate: missed shifts in hours over scheduled time `WFM-0146` (recommended)

Scheduled time on shifts the agent did not work at all, divided by scheduled time. Late starts and early finishes are not in the numerator; they stay in the base as scheduled time.  
Note: Both parts are paid time. A missed shift that is not paid is outside the partition of paid time and so in neither part; an operation that wants unpaid absence counted must report it beside this figure.  
Recommended because: It measures absence and nothing else: whole shifts not worked, in hours, over scheduled hours. Lateness and leaving early are usually tracked as their own line, tardiness, so keeping them out stops one figure hiding two problems. National statistics measure hours lost against hours usually worked in the same way. Some practitioner sources fold lateness in; that form is kept as a variant. Basis: [1](https://www.bls.gov/cps/cpsaat46.htm), [2](https://wiki.wfmlabs.org/wiki/Shrinkage).  
Numerator: [Absence against a scheduled shift](#wfm-0009).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 2 close, 3 possible.

#### <a id="wfm-0147"></a><a id="WFM-0147"></a>Absenteeism rate: absence, late starts and early finishes over scheduled time `WFM-0147`

Scheduled time the agent was not signed in, whether from a missed shift, a late start or an early finish, divided by scheduled time.  
Note: Both parts are paid time, so unpaid absence is in neither. Counts any scheduled time not signed in, so a platform outage that keeps agents logged out also lands here unless it is coded separately.  
Numerator: [Scheduled-not-logged time](#wfm-0008).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 3 possible.

#### <a id="wfm-0148"></a><a id="WFM-0148"></a>Absenteeism rate: missed shifts over scheduled shifts `WFM-0148`

The number of scheduled shifts not worked at all for unplanned reasons, divided by the number of scheduled shifts.  
Note: Counts shifts, not hours, so a missed short shift weighs the same as a missed long one. One WFM Labs wiki page gave this form in its prose and the hours form in its formula until it was corrected on 1 December 2026.  
Formula: M divided by S; M is missed shifts (WFM-0237) and S is scheduled shifts (WFM-0236) in the period.  
Unit: proportion.  
Range: from 0 to 1.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 0 close, 2 possible.

### <a id="wfm-0149"></a><a id="WFM-0149"></a>Overtime rate `WFM-0149`

How much work is done as overtime: hours beyond what the agent was rostered or contracted to work.  
Also called: Overtime percentage.  
Note: Sources disagree on what overtime hours are: hours beyond the scheduled shift, hours beyond contracted hours, hours beyond a legal weekly limit (40 in the United States), or hours paid at a premium. The variants here say how the rate is formed; which hours count as overtime must be stated beside the figure. Overtime planned and added to the roster in advance and overtime worked on the day past the end of a shift are often reported separately.  
Note: Some overtime is a cheap and flexible way to cover a short gap; a lot of it, week after week, signals that the operation is understaffed, and long weeks are followed by higher absence. Sources cap it rather than minimize it, so the figure is judged against a band. No variant is recommended: none of the contact-centre bodies read publishes an overtime rate, and the forms found come from a vendor and from national statistics.  
Note: In the partition of paid time, overtime worked on the day and never rostered is the component WFM-0152, under off-schedule paid time. Overtime rostered in advance is part of scheduled time.  
Direction: best within a range. Basis: [1](https://www.icmi.com/resources/2025/how-to-build-better-contact-center-attendance-policy), [2](https://blog.peopleware.com/forecasting/contact-center-forecasting-fundamentals-part-3), [3](https://www.nice.com/blog/eem-solving-understaffing-without-overtime-pay-2524).

#### <a id="wfm-0150"></a><a id="WFM-0150"></a>Overtime rate: overtime hours over total hours `WFM-0150`

Hours worked as overtime in the period, divided by all hours worked in the period, overtime included. Paid absence, such as leave and holidays, is in neither part.  
Note: The source reads it weekly and treats a high share held over several weeks as a structural staffing gap rather than a passing one.  
Formula: O divided by H; O is the hours worked as overtime in the period and H is all hours worked in the period, overtime included and paid absence excluded.  
Unit: proportion.  
Range: from 0 to 1.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 0 possible.

#### <a id="wfm-0151"></a><a id="WFM-0151"></a>Overtime rate: average overtime hours per employee `WFM-0151`

Overtime hours in the period divided by the number of employees, including those who worked none.  
Also called: Average overtime hours.  
Note: The national statistics that use this form count as overtime only hours paid at a premium beyond the normal day or week.  
Formula: O divided by E; O is the overtime hours in the period and E is the number of employees, counting those with no overtime.  
Unit: time per employee.  
Roll-up: Ratio of sums across groups, recomputed across periods.  
Published definitions: 1 exact, 0 close, 0 possible.

### <a id="wfm-0154"></a><a id="WFM-0154"></a>Longest wait `WFM-0154`

The wait of the single contact that has waited, or did wait, longest in queue.  
Also called: Longest delay in queue, Longest wait time, Oldest contact waiting.  
Note: Judged like average speed of answer: driving it to zero is bought with idle agents. Many tools treat lower as better. Unlike an average it shows the worst case, which is why it drives real-time alerts.  
Note: Longest available time, the longest an agent has waited for a contact, is sometimes reported under the same name. It measures agents, not contacts, and is not a variant.  
Note: No variant is recommended: the two answer different questions, one live and one after the fact, and an operation usually needs both.  
Direction: best within a range. Basis: [1](https://www.copc.com/service-level-are-you-measuring-it-the-wrong-way/), [2](https://www.gerkoole.com/CCO/downloads/CCO_Koole_first_chapters.pdf).

#### <a id="wfm-0155"></a><a id="WFM-0155"></a>Longest wait: oldest contact now waiting `WFM-0155`

At the moment of reading, the time since the oldest contact still in queue entered it. Zero when no contact is waiting.  
Also called: Oldest contact age.  
Note: A real-time reading over the contacts counted as contacts in queue. Across queues the result is the largest of the queue figures, never their sum or average.  
Formula: at snapshot time s, the maximum over contacts c in queue at s of (s - entry time of c); 0 when no contact is in queue.  
Unit: duration.  
Roll-up: Maximum.  
Published definitions: none recorded.

#### <a id="wfm-0156"></a><a id="WFM-0156"></a>Longest wait: longest completed wait in the period `WFM-0156`

The longest queue wait of any contact that left the queue in the period, by being answered or by abandoning.  
Also called: Maximum queued time.  
Note: A historical figure. Some sources take only answered contacts; that form is shorter whenever the longest wait ended in an abandon, and must be stated where used.  
Formula: the maximum over contacts c that left the queue in the period of (time c left the queue - time c entered it).  
Unit: duration.  
Roll-up: Maximum.  
Published definitions: none recorded.

### <a id="wfm-0157"></a><a id="WFM-0157"></a>Net staffing `WFM-0157`

How far the agents on a queue in an interval are above or below the staffing requirement.  
Also called: Over and under staffing, Staffing against requirement, Staffing variance.  
Note: In every variant r(t) is required agents (WFM-0180) for interval t. Below zero, contacts wait longer; above it, the surplus is paid for in idle time. Report it interval by interval: over a day, surpluses in some intervals net off shortfalls in others and hide both.  
Note: Sources disagree on the sign. Here a surplus is positive and a shortfall negative; a tool that subtracts the other way reports the same figure with the sign reversed.  
Note: Across queues, agents who serve several queues are counted once on each, and the requirements were worked out queue by queue, so summing net staffing across queues overstates both sides. A figure for a group of queues needs a requirement worked out for the group.  
Note: No variant is recommended: the scheduled form serves planning and the staffed form serves the day, and the share form exists only to compare queues of different sizes.  
Direction: best near zero. Basis: [1](https://help.nicecxone.com/content/workforcemanagement/netstaffingandsimulation.htm).

#### <a id="wfm-0158"></a><a id="WFM-0158"></a>Net staffing: scheduled less required `WFM-0158`

Agents scheduled to be open for the queue's contacts in the interval, less the staffing requirement. Breaks, meals, training and other activities off the queue are taken out of the scheduled figure.  
Also called: Planned net staffing.  
Note: Read before the day, from the schedule. It does not see absence, lateness or overtime decided on the day.  
Note: Over several intervals the figure is the mean of the interval figures, which is net agent time divided by elapsed time. It nets surpluses against shortfalls; understaffed and overstaffed time show them apart.  
Formula: s(t) - r(t), where s(t) is scheduled agents (WFM-0181) for interval t.  
Unit: agents.  
Roll-up: Mean across intervals.  
Published definitions: none recorded.

#### <a id="wfm-0159"></a><a id="WFM-0159"></a>Net staffing: staffed less required `WFM-0159`

Agents actually open for the queue's contacts in the interval, less the staffing requirement. An agent is open while available for or handling the queue's contacts, whether rostered or on unscheduled overtime.  
Also called: Actual net staffing.  
Note: Over several intervals the figure is the mean of the interval figures, which is net agent time divided by elapsed time. It nets surpluses against shortfalls; understaffed and overstaffed time show them apart.  
Note: The figure intraday teams act on. It differs from the scheduled form by absence, lateness, early finishes, adherence and overtime decided on the day.  
Formula: a(t) - r(t), where a(t) is staffed agents (WFM-0182) for interval t.  
Unit: agents.  
Roll-up: Mean across intervals.  
Published definitions: none recorded.

#### <a id="wfm-0160"></a><a id="WFM-0160"></a>Net staffing: staffed less required, as a share of required `WFM-0160`

Staffed less required, divided by the staffing requirement, usually shown as a percentage. It lets queues of different sizes be compared.  
Also called: Staffing variance percentage.  
Note: Undefined when the requirement is zero, and unstable when it is small: one agent over a requirement of two reads as fifty percent.  
Note: Over several intervals: the sum of staffed less required, divided by the sum of required. The interval shares are not averaged.  
Formula: (a(t) - r(t)) / r(t), with a(t) as in the staffed form.  
Unit: proportion.  
Range: at least -1, no upper limit.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 0 close, 0 possible.

### <a id="wfm-0167"></a><a id="WFM-0167"></a>Containment rate `WFM-0167`

The share of self-service contacts that did not need an agent.  
Also called: Bot containment rate, Containment, IVR containment rate, Self-service containment rate.  
Note: Higher is better only while contained contacts are resolved: a channel that hides the way to an agent raises the figure and harms customers. It is read with the repeat rate and customer satisfaction.  
Direction: higher is better. Basis: [1](https://wiki.wfmlabs.org/wiki/AI_Containment_Rate_and_Its_Workforce_Implications), [2](https://opsdog.com/products/ivrvru-containment-rate).

#### <a id="wfm-0168"></a><a id="WFM-0168"></a>Containment rate: ended in self-service `WFM-0168`

Contacts ended in self-service divided by self-service contacts. A customer who gives up counts as contained.  
Note: The form most platforms report, because a hang-up and a solved need look the same in the channel's own log.  
Numerator: [Contacts ended in self-service](#wfm-0164).  
Denominator: [Self-service contacts](#wfm-0162).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0169"></a><a id="WFM-0169"></a>Containment rate: resolved in self-service `WFM-0169` (recommended)

Contacts resolved in self-service divided by self-service contacts.  
Also called: Resolved containment rate.  
Note: Needs contacts linked across channels to find repeats. The latest periods are provisional until the repeat-contact window has passed.  
Recommended because: It counts a contact as contained only when the need was met, so a customer who gives up, or comes back on another channel, counts against the result. The ended-in-self-service form treats those failures as successes and rises when the way to an agent is made harder. Sources read agree that resolution is the test; they differ on how to tell, and this variant states the test as no repeat contact within a stated window. Basis: [1](https://wiki.wfmlabs.org/wiki/AI_Containment_Rate_and_Its_Workforce_Implications), [2](https://opsdog.com/products/ivrvru-containment-rate).  
Numerator: [Contacts resolved in self-service](#wfm-0165).  
Denominator: [Self-service contacts](#wfm-0162).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Repeat-contact window](#wfm-0161).  
Published definitions: 1 exact, 1 close, 0 possible.

### <a id="wfm-0187"></a><a id="WFM-0187"></a>Intervals meeting the service level target `WFM-0187`

The share of intervals in a period in which service level met its target.  
Also called: Interval compliance, Interval service level attainment.  
Note: A day's service level can meet the target while many of its intervals miss it, because busy and quiet intervals offset. Which service level variant is judged in each interval must be stated.  
Note: No variant is recommended: COPC prefers judging the share of days or intervals inside a target band, so that overshooting counts against the figure as well, and the band needs two settings not yet recorded.  
Direction: higher is better. Basis: [1](https://www.copc.com/service-level-are-you-measuring-it-the-wrong-way/).

#### <a id="wfm-0188"></a><a id="WFM-0188"></a>Intervals meeting the service level target: at or above target `WFM-0188`

The number of intervals in which service level was at or above the service level target, divided by the number of intervals.  
Formula: number of intervals t with SL(t) at or above the target, divided by the number of intervals; intervals with no offered contacts are left out of both parts.  
Unit: proportion.  
Range: from 0 to 1.  
Depends on: [Service threshold](#wfm-0062), [Service level target](#wfm-0184).  
Published definitions: none recorded.

### <a id="wfm-0189"></a><a id="WFM-0189"></a>Escalation rate `WFM-0189`

The share of self-service contacts passed to an agent.  
Also called: Bot handoff rate, Self-service escalation rate, Transfer-out rate.  
Note: The complement of containment counted as ended in self-service (WFM-0168): the two add to one. A low rate is better only while the contacts kept in self-service are resolved there, so it is read with containment resolved in self-service (WFM-0169).  
Direction: lower is better. Basis: [1](https://wiki.wfmlabs.org/wiki/AI_Containment_Rate_and_Its_Workforce_Implications), [2](https://opsdog.com/products/ivrvru-containment-rate).

#### <a id="wfm-0190"></a><a id="WFM-0190"></a>Escalation rate: transferred from self-service `WFM-0190` (recommended)

Contacts transferred from self-service divided by self-service contacts.  
Note: Some tools take only AI agent conversations as the base, leaving menu-driven phone self-service out; the figure is then this form for that channel of self-service alone.  
Recommended because: The only form recorded. Counting the same contacts as containment ended in self-service keeps the two figures adding to one, so neither can be quoted without the other being known. Basis: [1](https://wiki.wfmlabs.org/wiki/AI_Containment_Rate_and_Its_Workforce_Implications).  
Numerator: [Contacts transferred from self-service](#wfm-0163).  
Denominator: [Self-service contacts](#wfm-0162).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

### <a id="wfm-0198"></a><a id="WFM-0198"></a>Schedule coverage `WFM-0198`

How much of the staffing requirement across a period the schedule covers, with surplus in one interval never making up for shortfall in another.  
Also called: Coverage, Requirement coverage.  
Note: It cannot pass 100 percent, so it says nothing about overstaffing; it is read with overstaffed time or schedule efficiency.  
Direction: higher is better. Basis: [1](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html).

#### <a id="wfm-0199"></a><a id="WFM-0199"></a>Schedule coverage: requirement met, interval by interval `WFM-0199` (recommended)

The sum over intervals of the smaller of scheduled and required agents, divided by the sum of required agents.  
Note: The same as one less understaffed agents over required agents, summed across intervals, the form some tools publish.  
Recommended because: Taking the smaller of scheduled and required in each interval stops a surplus in a quiet interval hiding a shortfall in a busy one, and weighing each interval by its requirement makes a ten-agent shortfall count for more than a one-agent one. The share of intervals covered (WFM-0232) treats those two the same. Basis: [1](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html).  
Formula: sum over t of min(s(t), r(t)), divided by sum over t of r(t); s(t) is scheduled agents (WFM-0181), r(t) required agents (WFM-0180) and L the length of an interval in hours.  
Unit: proportion.  
Range: from 0 to 1.  
Published definitions: none recorded.

#### <a id="wfm-0232"></a><a id="WFM-0232"></a>Schedule coverage: share of intervals covered `WFM-0232`

Of the intervals that have a requirement, the number in which scheduled agents are at or above required agents, divided by the number of intervals that have a requirement.  
Also called: Interval coverage rate, Staffing feasibility rate.  
Note: Easy to read but blind to size: an interval one agent short and one ten agents short count the same. Some tools report the complement, the share of staffed intervals that are understaffed, beside the share overstaffed.  
Formula: number of intervals t with r(t) above zero and s(t) at or above r(t), divided by the number of intervals with r(t) above zero; s(t) is scheduled agents (WFM-0181) and r(t) required agents (WFM-0180).  
Unit: proportion.  
Range: from 0 to 1.  
Published definitions: none recorded.

### <a id="wfm-0200"></a><a id="WFM-0200"></a>Understaffed time `WFM-0200`

The agent time by which the schedule falls short of the staffing requirement, summed over the intervals where it falls short.  
Also called: Schedule shortfall, Understaffed hours.  
Note: Intervals with a surplus add nothing; overstaffed time is the other side.  
Direction: lower is better. Basis: [1](https://wiki.wfmlabs.org/wiki/Schedule_Efficiency_and_Coverage_Metrics), [2](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html).

#### <a id="wfm-0201"></a><a id="WFM-0201"></a>Understaffed time: in agent hours `WFM-0201` (recommended)

The sum over intervals of required less scheduled agents, where scheduled is lower, times the interval's length.  
Recommended because: The only form recorded. Stated in hours it compares across operations with different interval lengths; some tools sum the agents short per interval instead, which equals hours only when intervals are an hour long. Basis: [1](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html).  
Formula: sum over t of max(r(t) - s(t), 0) times L; s(t) is scheduled agents (WFM-0181), r(t) required agents (WFM-0180) and L the interval length (WFM-0240) in hours.  
Unit: duration.  
Depends on: [Interval length](#wfm-0240).  
Published definitions: none recorded.

### <a id="wfm-0202"></a><a id="WFM-0202"></a>Overstaffed time `WFM-0202`

The agent time by which the schedule exceeds the staffing requirement, summed over the intervals where it exceeds it.  
Also called: Overstaffed hours, Schedule surplus.  
Note: Surplus time is paid for as idle time unless it is moved to work off the queue.  
Direction: lower is better. Basis: [1](https://wiki.wfmlabs.org/wiki/Schedule_Efficiency_and_Coverage_Metrics), [2](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html).

#### <a id="wfm-0203"></a><a id="WFM-0203"></a>Overstaffed time: in agent hours `WFM-0203` (recommended)

The sum over intervals of scheduled less required agents, where scheduled is higher, times the interval's length.  
Recommended because: The only form recorded, stated in hours for the same reason as understaffed time. Basis: [1](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html).  
Formula: sum over t of max(s(t) - r(t), 0) times L; s(t) is scheduled agents (WFM-0181), r(t) required agents (WFM-0180) and L the interval length (WFM-0240) in hours.  
Unit: duration.  
Depends on: [Interval length](#wfm-0240).  
Published definitions: none recorded.

### <a id="wfm-0204"></a><a id="WFM-0204"></a>Schedule efficiency `WFM-0204`

How closely the schedule matches the staffing requirement, with both shortfall and surplus counting against it.  
Also called: Schedule fit.  
Note: Some tools publish a composite score that also charges for premium-rate hours; that is a different figure and not recorded here.  
Direction: higher is better. Basis: [1](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html), [2](https://www.callcentrehelper.com/how-to-calculate-schedule-efficiency-86216.htm).

#### <a id="wfm-0205"></a><a id="WFM-0205"></a>Schedule efficiency: one less mismatch over requirement `WFM-0205` (recommended)

One less the sum over intervals of the gap between scheduled and required agents, in either direction, divided by the sum of required agents.  
Note: It falls below zero when the total mismatch exceeds the total requirement. Call Centre Helper reports the subtracted share itself, as schedule variation.  
Recommended because: The only form recorded, and the one vendor documentation and Call Centre Helper both give. Basis: [1](https://docs.infor.com/wfm/2026/en-us/wfmclolh/reporting_birst_user_cloud/lnj1614975615197.html), [2](https://www.callcentrehelper.com/how-to-calculate-schedule-efficiency-86216.htm).  
Formula: 1 - (sum over t of |s(t) - r(t)|) / (sum over t of r(t)); s(t) is scheduled agents (WFM-0181), r(t) required agents (WFM-0180) and L the length of an interval in hours.  
Unit: proportion.  
Range: at most 1, no lower limit.  
Published definitions: none recorded.

### <a id="wfm-0208"></a><a id="WFM-0208"></a>Shift bid preference attainment `WFM-0208`

How far a shift bid gave agents the bid shift patterns they ranked highest.  
Also called: Bid outcome, Preference attainment.  
Note: It depends on how many patterns were offered and how agents ranked them, so it compares only between bids run the same way.  
Note: No variant is recommended: the first-choice form shows how often the top preference was met, and the top-three form how often agents got something they wanted.  
Direction: higher is better. Basis: [1](https://wiki.wfmlabs.org/wiki/Schedule_Bidding_and_Preference_Based_Scheduling), [2](https://help.genesys.com/cic/mergedProjects/wh_io/desktop/bid_outcome_statistics.htm).

#### <a id="wfm-0209"></a><a id="WFM-0209"></a>Shift bid preference attainment: first choice `WFM-0209`

Agents awarded the bid shift pattern they ranked first, divided by agents who bid.  
Formula: agents awarded their first choice, divided by agents who submitted a bid.  
Unit: proportion.  
Range: from 0 to 1.  
Published definitions: none recorded.

#### <a id="wfm-0210"></a><a id="WFM-0210"></a>Shift bid preference attainment: top three `WFM-0210`

Agents awarded one of the three bid shift patterns they ranked highest, divided by agents who bid.  
Formula: agents awarded one of their first three choices, divided by agents who submitted a bid.  
Unit: proportion.  
Range: from 0 to 1.  
Published definitions: none recorded.

### <a id="wfm-0221"></a><a id="WFM-0221"></a>Headcount gap `WFM-0221`

How far effective headcount is above or below the headcount requirement for a planning period.  
Also called: Capacity gap, Staffing gap.  
Note: A surplus is positive and a shortfall negative. Both sides are levels: a gap for a year is worked out from the year's figures, not summed from months. Effective headcount and the requirement must be stated in the same unit, people or full-time equivalents.  
Note: No variant is recommended: the figure in employees sizes hiring, and the share compares groups of different sizes.  
Direction: best near zero. Basis: [1](https://wiki.wfmlabs.org/wiki/Capacity_Planning_Methods).

#### <a id="wfm-0222"></a><a id="WFM-0222"></a>Headcount gap: in employees `WFM-0222`

Effective headcount less the headcount requirement.  
Note: A level: it is reported for each planning period and never summed across periods. Across sites in one period the gaps add up only where each site has its own requirement.  
Formula: H - N, where H is effective headcount (WFM-0219) and N the headcount requirement (WFM-0216) for the period.  
Unit: employees.  
Depends on: [Headcount basis](#wfm-0235).  
Published definitions: none recorded.

#### <a id="wfm-0223"></a><a id="WFM-0223"></a>Headcount gap: as a share of the requirement `WFM-0223`

Effective headcount less the headcount requirement, divided by the requirement, usually shown as a percentage.  
Formula: (H - N) / N, with H and N as in the form in employees.  
Unit: proportion.  
Range: at least -1, no upper limit.  
Roll-up: Ratio of sums across groups, recomputed across periods.  
Depends on: [Headcount basis](#wfm-0235).  
Published definitions: none recorded.

### <a id="wfm-0227"></a><a id="WFM-0227"></a>Transfer rate `WFM-0227`

The share of contacts handled by agents that an agent passed on to someone else to finish.  
Also called: Agent transfer rate, Call transfer rate.  
Note: Some transfers are by design, such as sending fraud contacts to a specialist team, so the rate is read by contact type and with first contact resolution. It is a different measure from escalation rate (WFM-0189), which counts self-service contacts passed to an agent.  
Direction: lower is better. Basis: [1](https://wiki.wfmlabs.org/wiki/Call_Center_Metrics), [2](https://opsdog.com/products/transfer-rate).

#### <a id="wfm-0228"></a><a id="WFM-0228"></a>Transfer rate: contacts transferred over contacts handled `WFM-0228` (recommended)

Contacts transferred by an agent divided by handled contacts.  
Note: The sources count a transferred contact as handled by the agent who passed it on, so the numerator sits inside the base. Handled contacts (WFM-0034) does not yet say how a transferred contact is counted; this variant assumes the sources' reading.  
Recommended because: The only form recorded, and the one the sources read agree on. Counting each contact once however often it is passed on keeps the rate a share of contacts, so it cannot pass 100 percent; transfers per contact is a separate figure. Basis: [1](https://wiki.wfmlabs.org/wiki/Contact_Center_Metrics_Glossary), [2](https://opsdog.com/products/transfer-rate), [3](https://www.cxtoday.com/contact-center/measuring-kpis-that-matter-what-is-call-transfer-rate/).  
Numerator: [Contacts transferred by an agent](#wfm-0226).  
Denominator: [Handled contacts](#wfm-0034).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

### <a id="wfm-0230"></a><a id="WFM-0230"></a>Repeat contact rate `WFM-0230`

The share of handled contacts that repeat an earlier contact from the same customer within the repeat-contact window.  
Also called: Recontact rate, Repeat call rate.  
Note: Close to one less first contact resolution measured by repeat contacts, but not equal: first contact resolution counts the earlier contacts that were followed by a repeat, this counts the repeats themselves, and one unresolved contact can draw several.  
Direction: lower is better. Basis: [1](https://wiki.wfmlabs.org/wiki/First_Contact_Resolution), [2](https://www.kustomer.com/glossary/repeat-contact-rate/).

#### <a id="wfm-0231"></a><a id="WFM-0231"></a>Repeat contact rate: repeat contacts over contacts handled `WFM-0231` (recommended)

Repeat contacts divided by handled contacts.  
Note: A customer-based form, customers who contacted again over customers who contacted, is also published and gives a different figure; it is not recorded here. Needs contacts linked to customers across channels.  
Recommended because: The contact-based form the sources give. Counting at the repeat, by looking back over the window, makes a period's figure final when the period closes, unlike forms that wait for the window to pass after each first contact. Basis: [1](https://wiki.wfmlabs.org/wiki/First_Contact_Resolution), [2](https://www.kustomer.com/glossary/repeat-contact-rate/).  
Numerator: [Repeat contacts](#wfm-0229).  
Denominator: [Handled contacts](#wfm-0034).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Repeat-contact window](#wfm-0161).  
Published definitions: none recorded.  

