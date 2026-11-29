# Terms

Generated from `ontology/` by `bun tools/build.ts`. Do not edit by hand.

Every term is draft until the first release. Identifiers are permanent once released.

## Time components

- [Paid time](#wfm-0001) `WFM-0001`
  - [Off-schedule paid time](#wfm-0002) `WFM-0002`
    - [Paid leave](#wfm-0003) `WFM-0003` (planned)
    - [Paid public holiday](#wfm-0004) `WFM-0004` (planned)
    - [Off-schedule paid sick absence](#wfm-0005) `WFM-0005` (unplanned)
    - [Off-roster paid training](#wfm-0006) `WFM-0006` (planned)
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

### <a id="wfm-0001"></a>Paid time `WFM-0001`

The hours the employer pays for in a period, including paid absence.  
Also called: Paid hours, Payroll hours.

### <a id="wfm-0002"></a>Off-schedule paid time `WFM-0002`

Paid time that is not on the roster as working time.  
Part of: [Paid time](#wfm-0001).

### <a id="wfm-0003"></a>Paid leave `WFM-0003`

Paid absence booked in advance, such as vacation and personal days.  
Also called: Annual leave, PTO, Paid time off, Vacation.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0004"></a>Paid public holiday `WFM-0004`

A public holiday the agent is paid for and not rostered to work.  
Also called: Bank holiday, Statutory holiday.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0005"></a>Off-schedule paid sick absence `WFM-0005`

Paid sick absence on a day for which no shift remains on the roster.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0006"></a>Off-roster paid training `WFM-0006`

Paid training days that are not on the roster.  
Part of: [Off-schedule paid time](#wfm-0002).

### <a id="wfm-0007"></a>Scheduled time `WFM-0007`

The hours the agent is rostered to work, across all scheduled activities.  
Also called: Rostered hours, Rostered time, Scheduled hours.  
Part of: [Paid time](#wfm-0001).

### <a id="wfm-0008"></a>Scheduled-not-logged time `WFM-0008`

Scheduled time during which the agent was not signed in to a work platform.  
Part of: [Scheduled time](#wfm-0007).

### <a id="wfm-0009"></a>Absence against a scheduled shift `WFM-0009`

A scheduled shift the agent did not work at all.  
Also called: Absenteeism, No-show, Unplanned absence.  
Note: A shift that was started late or left early is counted under late start or early finish, not here.  
Part of: [Scheduled-not-logged time](#wfm-0008).

### <a id="wfm-0010"></a>Late start `WFM-0010`

Scheduled time between the start of a shift and the agent signing in.  
Also called: Lateness, Tardiness.  
Part of: [Scheduled-not-logged time](#wfm-0008).

### <a id="wfm-0011"></a>Early finish `WFM-0011`

Scheduled time between the agent signing out and the end of the shift.  
Also called: Early departure.  
Part of: [Scheduled-not-logged time](#wfm-0008).

### <a id="wfm-0012"></a>Logged-in time `WFM-0012`

The hours the agent was signed in to a work platform.  
Also called: Login time, Signed-in time, Staffed time.  
Part of: [Scheduled time](#wfm-0007).

### <a id="wfm-0013"></a>Unaccounted state time `WFM-0013`

Logged-in time that carries no state, or a state that is not in the activity-code dictionary.  
Also called: Residual.  
Note: Published as its own figure, never absorbed into a neighbouring component.  
Part of: [Logged-in time](#wfm-0012).

### <a id="wfm-0014"></a>State time `WFM-0014`

Logged-in time that carries a recognised activity code.  
Also called: State time by code.  
Part of: [Logged-in time](#wfm-0012).

### <a id="wfm-0015"></a>Non-productive state time `WFM-0015`

State time in activity codes that are not available and not in-work.  
Also called: Aux time, Auxiliary time, Not-ready time.  
Part of: [State time](#wfm-0014).

### <a id="wfm-0016"></a>Break `WFM-0016`

A scheduled short rest period within a shift.  
Also called: Rest break.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0017"></a>Meal `WFM-0017`

A scheduled meal period within a shift, where it is paid.  
Also called: Lunch, Meal break.  
Note: An unpaid meal period is not paid time and is outside this scheme.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0018"></a>Training `WFM-0018`

Scheduled learning time within a rostered shift.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0019"></a>Coaching `WFM-0019`

Scheduled feedback and development time between an agent and a supervisor or coach.  
Also called: One-to-one.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0020"></a>Meeting `WFM-0020`

Scheduled group time, such as a team meeting or huddle.  
Also called: Huddle, Team meeting.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0021"></a>Scheduled system downtime `WFM-0021`

Time agents cannot work because of planned maintenance.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0022"></a>Unscheduled system outage `WFM-0022`

Time agents cannot work because of an outage, slow systems or sign-in problems that were not planned.  
Also called: System issues.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0023"></a>Break overrun `WFM-0023`

Time in a break or meal state beyond the scheduled duration.  
Also called: Extended break.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0024"></a>Unscheduled auxiliary time `WFM-0024`

Time in a non-productive state that matches no scheduled activity and falls under no other non-productive component.  
Also called: Personal time, Unproductive aux time.  
Note: The fallback. A break that runs over is break overrun; an outage is unscheduled system outage.  
Part of: [Non-productive state time](#wfm-0015).

### <a id="wfm-0025"></a>Productive time `WFM-0025`

State time in which the agent is either waiting for work or working: available-idle time plus in-work time.  
Note: Some sources call this available time. Others use available time for the waiting part only. The phrase is ambiguous and is not recorded as a label here.  
Part of: [State time](#wfm-0014).

### <a id="wfm-0026"></a>Available-idle time `WFM-0026`

Productive time in which the agent is ready and has no contact, session or item in hand.  
Also called: Idle time, Ready time, Wait time.  
Part of: [Productive time](#wfm-0025).

### <a id="wfm-0027"></a>In-work time `WFM-0027`

Time attributable to a unit of work on any channel.  
Also called: Handling time.  
Part of: [Productive time](#wfm-0025).

### <a id="wfm-0028"></a>Voice in-work time `WFM-0028`

In-work time on voice contacts: talk time, hold time and after-contact work.  
Part of: [In-work time](#wfm-0027).  
Channel: [Voice](#wfm-0099).

### <a id="wfm-0029"></a>Talk time `WFM-0029`

Time the agent and the customer are connected and not on hold.  
Also called: Conversation time.  
Part of: [Voice in-work time](#wfm-0028).

### <a id="wfm-0030"></a>Hold time `WFM-0030`

Time the customer is on hold during a contact while the agent researches or consults.  
Part of: [Voice in-work time](#wfm-0028).

### <a id="wfm-0031"></a>After-contact work `WFM-0031`

Work the agent completes immediately after a contact ends, before becoming available again.  
Also called: ACW, After-call work, Post-call work, Wrap time, Wrap-up.  
Part of: [Voice in-work time](#wfm-0028).

### <a id="wfm-0032"></a>Chat in-work time `WFM-0032`

In-work time on chat sessions, measured as the time the agent's attention is on a session.  
Also called: Chat focus time.  
Part of: [In-work time](#wfm-0027).  
Channel: [Chat](#wfm-0100).

### <a id="wfm-0033"></a>Asynchronous in-work time `WFM-0033`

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
    - [Contacts abandoned within the service threshold](#wfm-0060) `WFM-0060`
    - [Contacts abandoned after the service threshold](#wfm-0061) `WFM-0061`
- [Employee separations](#wfm-0071) `WFM-0071`
  - [Voluntary separations](#wfm-0072) `WFM-0072`
  - [Involuntary separations](#wfm-0073) `WFM-0073`
- [Average headcount, start and end](#wfm-0074) `WFM-0074`
- [Average headcount, monthly](#wfm-0090) `WFM-0090`

### <a id="wfm-0034"></a>Handled contacts `WFM-0034`

The number of contacts an agent worked to an end in the period, on one channel.  
Also called: Calls handled, Contacts handled, Handled volume.  
Note: What one contact is, across voice, chat, email and case work, is not yet defined here.

### <a id="wfm-0054"></a>Offered contacts `WFM-0054`

Every contact that entered a queue in the period: answered contacts plus abandoned contacts.  
Also called: Calls offered, Contacts offered, Offered volume.

### <a id="wfm-0055"></a>Answered contacts `WFM-0055`

Offered contacts that were connected to an agent.  
Also called: Calls answered, Contacts answered.  
Part of: [Offered contacts](#wfm-0054).

### <a id="wfm-0056"></a>Contacts answered within the service threshold `WFM-0056`

Answered contacts whose wait was no longer than the service threshold.  
Part of: [Answered contacts](#wfm-0055).  
Depends on: [Service threshold](#wfm-0062).

### <a id="wfm-0057"></a>Contacts answered after the service threshold `WFM-0057`

Answered contacts whose wait was longer than the service threshold.  
Part of: [Answered contacts](#wfm-0055).  
Depends on: [Service threshold](#wfm-0062).

### <a id="wfm-0058"></a>Abandoned contacts `WFM-0058`

Offered contacts where the customer left the queue before being answered.  
Also called: Abandoned calls, Abandons.  
Part of: [Offered contacts](#wfm-0054).

### <a id="wfm-0059"></a>Short abandons `WFM-0059`

Abandoned contacts whose wait was no longer than the short-abandon threshold.  
Part of: [Abandoned contacts](#wfm-0058).  
Depends on: [Short-abandon threshold](#wfm-0063).

### <a id="wfm-0060"></a>Contacts abandoned within the service threshold `WFM-0060`

Abandoned contacts whose wait was longer than the short-abandon threshold and no longer than the service threshold.  
Part of: [Abandoned contacts](#wfm-0058).  
Depends on: [Service threshold](#wfm-0062), [Short-abandon threshold](#wfm-0063).

### <a id="wfm-0061"></a>Contacts abandoned after the service threshold `WFM-0061`

Abandoned contacts whose wait was longer than the service threshold.  
Part of: [Abandoned contacts](#wfm-0058).  
Depends on: [Service threshold](#wfm-0062).

### <a id="wfm-0071"></a>Employee separations `WFM-0071`

The number of employees who left the organization in the period.  
Also called: Leavers, Separations.

### <a id="wfm-0072"></a>Voluntary separations `WFM-0072`

Separations the employee chose.  
Part of: [Employee separations](#wfm-0071).

### <a id="wfm-0073"></a>Involuntary separations `WFM-0073`

Separations the employer chose.  
Part of: [Employee separations](#wfm-0071).

### <a id="wfm-0074"></a>Average headcount, start and end `WFM-0074`

The mean of the number of employees at the start of the period and the number at the end.  
Note: A level over a period, not a flow: it does not add up across periods.

### <a id="wfm-0090"></a>Average headcount, monthly `WFM-0090`

The mean of the month-end numbers of employees across the period.  
Note: A level over a period, not a flow: it does not add up across periods. Used where headcount swings through the year.

## Channels

### <a id="wfm-0099"></a>Voice `WFM-0099`

Live spoken conversation between a customer and an agent. An agent works one voice contact at a time.  
Also called: Phone, Telephone.

### <a id="wfm-0100"></a>Chat `WFM-0100`

Live written conversation in which the customer waits for each reply. An agent may work more than one chat session at a time.  
Also called: Live chat, Web chat.

### <a id="wfm-0101"></a>Asynchronous work `WFM-0101`

Work on items that are not live conversations. The customer does not wait on the line for the reply, and an item can sit untouched between the times an agent works it.  
Also called: Deferred work, Non-real-time work.  
Note: Messaging in which replies may come hours apart behaves as asynchronous work; messaging answered while the customer waits behaves as chat. It is not yet recorded as a channel of its own.

### <a id="wfm-0102"></a>Email `WFM-0102`

Asynchronous work on customer email.  
A kind of: [Asynchronous work](#wfm-0101).

### <a id="wfm-0103"></a>Case work `WFM-0103`

Asynchronous work on cases, tickets or other items that are not a message from a customer.  
Also called: Back-office work.  
A kind of: [Asynchronous work](#wfm-0101).

## Parameters

### <a id="wfm-0062"></a>Service threshold `WFM-0062`

The longest wait before answer that counts as meeting the service level target, in seconds.  
Also called: Acceptable wait time, Answer time threshold, Target answer time.

### <a id="wfm-0063"></a>Short-abandon threshold `WFM-0063`

The wait at or below which an abandoned contact is treated as a misdial or accidental disconnect, in seconds.  
Note: Assumed to be no longer than the service threshold.

## Measures

### <a id="wfm-0035"></a>Occupancy `WFM-0035`

How busy agents are while they are available for work.  
Also called: Agent occupancy, Occupancy rate.  
Note: In queueing theory occupancy is offered load divided by the number of agents. That form is not a ratio of time components and is not recorded as a variant.  
Direction: best within a range.

#### <a id="wfm-0036"></a>Occupancy: in-work time over productive time `WFM-0036` (recommended)

In-work time divided by in-work time plus available-idle time. Hold time and after-contact work are in the numerator. Breaks, meetings, training and every other not-ready state are in neither part.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Productive time](#wfm-0025).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Counting rule: Credit when worked.  
Published definitions: 1 exact, 5 close, 3 possible.

#### <a id="wfm-0037"></a>Occupancy: talk and after-contact work, hold left out `WFM-0037`

Talk time plus after-contact work, divided by the same plus available-idle time. Hold time is in neither part.  
Note: Voice only. The source defines handling as talk time plus after-call work and does not mention hold; this may be loose wording, not a deliberate rule.  
Numerator: [Talk time](#wfm-0029) + [After-contact work](#wfm-0031).  
Denominator: [Talk time](#wfm-0029) + [After-contact work](#wfm-0031) + [Available-idle time](#wfm-0026).  
Channel: [Voice](#wfm-0099).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0092"></a>Occupancy: in-work time over logged-in time `WFM-0092`

In-work time divided by logged-in time. Breaks, training, meetings and every other not-ready state while signed in are in the denominator, so the figure can be lower than occupancy over productive time.  
Also called: Logon-time occupancy.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Logged-in time](#wfm-0012).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 5 close, 3 possible.

#### <a id="wfm-0093"></a>Occupancy: in-work time over scheduled time `WFM-0093`

In-work time divided by scheduled time. Absence, lateness and every not-ready state are in the denominator.  
Note: The cited source gives scheduled time for the attribute being reported on. It is read here as all scheduled time.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 1 possible.

### <a id="wfm-0038"></a>Utilization `WFM-0038`

The share of a base of agent time that went to a chosen kind of use.  
Also called: Agent utilization, Utilisation.  
Note: Published definitions disagree on whether waiting counts as utilized, on whether the base is paid, scheduled or logged-in time, and on where training and meetings sit.  
Direction: best within a range.

#### <a id="wfm-0039"></a>Utilization: in-work time over paid time `WFM-0039`

In-work time divided by paid time: of every hour paid for, how much was the work.  
Also called: Financial utilization.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Paid time](#wfm-0001).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0040"></a>Utilization: productive time over paid time `WFM-0040`

In-work time plus available-idle time, divided by paid time. Equal to one minus shrinkage on a paid basis.  
Numerator: [Productive time](#wfm-0025).  
Denominator: [Paid time](#wfm-0001).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 1 close, 0 possible.

#### <a id="wfm-0041"></a>Utilization: productive and enabling time over paid time `WFM-0041`

In-work time, available-idle time, training, coaching and meetings, divided by paid time.  
Note: The source lists training, meetings, huddles and other legitimate auxiliary activities. Which auxiliary activities count is read here as training, coaching and meetings.  
Numerator: [Productive time](#wfm-0025) + [Training](#wfm-0018) + [Coaching](#wfm-0019) + [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 0 possible.

#### <a id="wfm-0042"></a>Utilization: in-work time over workable time `WFM-0042`

In-work time divided by paid time less off-schedule paid time, breaks and meals: of the hours people could have worked, how much was the work.  
Also called: Operational utilization.  
Numerator: [In-work time](#wfm-0027).  
Denominator: [Paid time](#wfm-0001) less [Off-schedule paid time](#wfm-0002), [Break](#wfm-0016), [Meal](#wfm-0017).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0043"></a>Utilization: in-work and enabling time over workable time `WFM-0043`

In-work time plus training, coaching and meetings, divided by paid time less off-schedule paid time, breaks and meals.  
Also called: Operational utilization with readiness.  
Numerator: [In-work time](#wfm-0027) + [Training](#wfm-0018) + [Coaching](#wfm-0019) + [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001) less [Off-schedule paid time](#wfm-0002), [Break](#wfm-0016), [Meal](#wfm-0017).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0044"></a>Utilization: logged-in time over scheduled time `WFM-0044`

Logged-in time divided by scheduled time. Waiting, breaks and training all count as utilized.  
Note: Sources call the denominator shift time. It is read here as scheduled time; one source leaves paid breaks, absence and lateness out of it.  
Numerator: [Logged-in time](#wfm-0012).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 2 close, 0 possible.

#### <a id="wfm-0094"></a>Utilization: logged-in time over paid time `WFM-0094`

Logged-in time divided by paid time. Waiting, breaks and training while signed in all count as utilized; leave and absence do not.  
Numerator: [Logged-in time](#wfm-0012).  
Denominator: [Paid time](#wfm-0001).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 0 close, 0 possible.

### <a id="wfm-0045"></a>Shrinkage `WFM-0045`

The share of a base of agent time in which agents are not available for work.  
Also called: Schedule shrinkage, Shrink.  
Direction: best within a range.

#### <a id="wfm-0046"></a>Shrinkage: on paid time `WFM-0046`

Paid time less productive time, divided by paid time.  
Numerator: [Paid time](#wfm-0001) less [Productive time](#wfm-0025).  
Denominator: [Paid time](#wfm-0001).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 4 close, 0 possible.

#### <a id="wfm-0047"></a>Shrinkage: on scheduled time `WFM-0047`

Scheduled time less productive time, divided by scheduled time. Paid leave and holidays are outside it.  
Note: The source names scheduled time as a possible denominator and does not state the numerator. Restricting the numerator to the same base is this project's reading.  
Numerator: [Scheduled time](#wfm-0007) less [Productive time](#wfm-0025).  
Denominator: [Scheduled time](#wfm-0007).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 1 close, 0 possible.

#### <a id="wfm-0048"></a>Shrinkage: on logged-in time `WFM-0048`

Logged-in time less productive time, divided by logged-in time. Absence, lateness, leave and holidays are outside it.  
Note: The source names logged time as a possible denominator and does not state the numerator. Restricting the numerator to the same base is this project's reading.  
Numerator: [Logged-in time](#wfm-0012) less [Productive time](#wfm-0025).  
Denominator: [Logged-in time](#wfm-0012).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0049"></a>Shrinkage: on paid time, enabling time left out `WFM-0049`

Paid time less productive time, training, coaching and meetings, divided by paid time. Scheduled enabling activity is not treated as shrinkage.  
Note: The complement of the productive-and-enabling utilization variant.  
Numerator: [Paid time](#wfm-0001) less [Productive time](#wfm-0025), [Training](#wfm-0018), [Coaching](#wfm-0019), [Meeting](#wfm-0020).  
Denominator: [Paid time](#wfm-0001).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

### <a id="wfm-0050"></a>Average handle time `WFM-0050`

The mean agent time spent per handled contact.  
Also called: AHT, Average handling time.  
Direction: no preferred direction.

#### <a id="wfm-0051"></a>Average handle time: voice, talk plus hold plus after-contact work `WFM-0051` (recommended)

Talk time, hold time and after-contact work on voice contacts, divided by handled voice contacts.  
Note: How transferred contacts count, and which interval a contact's time is credited to, are not yet stated.  
Numerator: [Voice in-work time](#wfm-0028).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Voice](#wfm-0099).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 1 exact, 8 close, 0 possible.

#### <a id="wfm-0052"></a>Average handle time: chat, agent work time `WFM-0052`

Chat in-work time divided by handled chat sessions. This is agent work time, not the elapsed length of the session.  
Numerator: [Chat in-work time](#wfm-0032).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Chat](#wfm-0100).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: none recorded.

#### <a id="wfm-0053"></a>Average handle time: asynchronous work, touch time `WFM-0053`

Asynchronous in-work time divided by handled items. Time an item waits in a queue or sits open and untouched is not counted.  
Numerator: [Asynchronous in-work time](#wfm-0033).  
Denominator: [Handled contacts](#wfm-0034).  
Channel: [Asynchronous work](#wfm-0101).  
Unit: time per contact.  
Roll-up: Ratio of sums.  
Published definitions: 0 exact, 1 close, 0 possible.

### <a id="wfm-0064"></a>Service level `WFM-0064`

The share of contacts answered within the service threshold.  
Also called: SL, TSF, Telephone service factor.  
Note: Grade of service is sometimes used for this and sometimes for the probability of blocking or delay; it is not recorded as a label. A service level agreement is a contract and is a different thing.  
Direction: higher is better.

#### <a id="wfm-0065"></a>Service level: abandons counted as misses `WFM-0065`

Contacts answered within the service threshold, divided by offered contacts. Every abandoned contact counts against the result.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: 1 exact, 2 close, 3 possible.

#### <a id="wfm-0066"></a>Service level: abandons removed `WFM-0066`

Contacts answered within the service threshold, divided by answered contacts. Abandoned contacts are in neither part.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Answered contacts](#wfm-0055).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: 1 exact, 0 close, 2 possible.

#### <a id="wfm-0067"></a>Service level: abandons within the threshold counted as met `WFM-0067`

Contacts answered within the service threshold plus contacts that abandoned within it, divided by offered contacts.  
Numerator: [Contacts answered within the service threshold](#wfm-0056) + [Short abandons](#wfm-0059) + [Contacts abandoned within the service threshold](#wfm-0060).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062).  
Published definitions: 0 exact, 2 close, 0 possible.

#### <a id="wfm-0095"></a>Service level: short abandons removed, other abandons counted as misses `WFM-0095`

Contacts answered within the service threshold, divided by offered contacts less short abandons.  
Numerator: [Contacts answered within the service threshold](#wfm-0056).  
Denominator: [Offered contacts](#wfm-0054) less [Short abandons](#wfm-0059).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Service threshold](#wfm-0062), [Short-abandon threshold](#wfm-0063).  
Published definitions: 1 exact, 3 close, 3 possible.

### <a id="wfm-0068"></a>Abandonment rate `WFM-0068`

The share of offered contacts that abandoned the queue.  
Also called: ABA, Abandon rate, Abandonment.  
Direction: lower is better.

#### <a id="wfm-0069"></a>Abandonment rate: all abandons `WFM-0069`

Abandoned contacts divided by offered contacts.  
Numerator: [Abandoned contacts](#wfm-0058).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Published definitions: 2 exact, 7 close, 1 possible.

#### <a id="wfm-0070"></a>Abandonment rate: short abandons left out of the numerator `WFM-0070`

Abandoned contacts less short abandons, divided by offered contacts. Short abandons stay in the denominator.  
Also called: Net abandonment.  
Numerator: [Abandoned contacts](#wfm-0058) less [Short abandons](#wfm-0059).  
Denominator: [Offered contacts](#wfm-0054).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Short-abandon threshold](#wfm-0063).  
Published definitions: 0 exact, 0 close, 1 possible.

#### <a id="wfm-0096"></a>Abandonment rate: short abandons left out of both parts `WFM-0096`

Abandoned contacts less short abandons, divided by offered contacts less short abandons.  
Numerator: [Abandoned contacts](#wfm-0058) less [Short abandons](#wfm-0059).  
Denominator: [Offered contacts](#wfm-0054) less [Short abandons](#wfm-0059).  
Unit: proportion.  
Roll-up: Ratio of sums.  
Depends on: [Short-abandon threshold](#wfm-0063).  
Published definitions: 0 exact, 1 close, 0 possible.

### <a id="wfm-0075"></a>Attrition `WFM-0075`

The rate at which employees leave the organization.  
Also called: Annual attrition, Attrition rate.  
Note: Turnover is used for the same idea in some organizations and for a different one in others; it is not recorded as a label. Average headcount, unqualified, is ambiguous between the two ways of taking the average.  
Direction: lower is better.

#### <a id="wfm-0076"></a>Attrition: separations over start-and-end average headcount `WFM-0076`

Employee separations in the period divided by the mean of the start and end headcount.  
Note: Whether agents who leave during training are counted, and whether a part-year figure is annualized, are not stated.  
Numerator: [Employee separations](#wfm-0071).  
Denominator: [Average headcount, start and end](#wfm-0074).  
Unit: proportion.  
Roll-up: Ratio of sums across groups, recomputed across periods.  
Published definitions: 1 exact, 1 close, 1 possible.

#### <a id="wfm-0091"></a>Attrition: separations over monthly average headcount `WFM-0091`

Employee separations in the period divided by the mean of the month-end headcounts across the period.  
Note: Whether agents who leave during training are counted, and whether a part-year figure is annualized, are not stated.  
Numerator: [Employee separations](#wfm-0071).  
Denominator: [Average headcount, monthly](#wfm-0090).  
Unit: proportion.  
Roll-up: Ratio of sums across groups, recomputed across periods.  
Published definitions: 0 exact, 0 close, 1 possible.

### <a id="wfm-0077"></a>Schedule adherence `WFM-0077`

Whether agents were in the scheduled activity at the scheduled time.  
Also called: Adherence, Adherence to schedule.  
Direction: higher is better.

#### <a id="wfm-0078"></a>Schedule adherence: share of the shift in the scheduled activity `WFM-0078`

The share of the time units in a shift in which the agent's actual activity matched the scheduled activity.  
Note: The size of the time unit is not fixed by the source, which speaks both of intervals and of minutes. Counting by minute and counting by interval give different results.  
Formula: sum over t of a(t), divided by T; a(t) is 1 when the actual activity in time unit t matches the scheduled activity and 0 otherwise; T is the number of time units in the period.  
Unit: proportion.  
Published definitions: 0 exact, 5 close, 0 possible.

#### <a id="wfm-0097"></a>Schedule adherence: in-adherence time over in- and out-of-adherence time `WFM-0097`

Time in adherence divided by time in adherence plus time out of adherence. Scheduled time is not the base, so time that is neither does not count.  
Formula: A divided by (A + N); A is time in adherence and N is time out of adherence.  
Unit: proportion.  
Published definitions: 1 exact, 1 close, 0 possible.

### <a id="wfm-0079"></a>Schedule conformance `WFM-0079`

Whether agents spent the scheduled amount of time in scheduled activities, regardless of when.  
Also called: Conformance.  
Direction: higher is better.

#### <a id="wfm-0080"></a>Schedule conformance: by activity, each capped at its schedule `WFM-0080`

For each scheduled activity, the lesser of scheduled and actual time; summed, and divided by total scheduled time.  
Formula: sum over activities a of min(S(a), R(a)), divided by sum over a of S(a); S is scheduled time and R is actual time in the activity.  
Unit: proportion.  
Published definitions: none recorded.

#### <a id="wfm-0081"></a>Schedule conformance: total time, capped at 100 percent `WFM-0081`

Total actual time divided by total scheduled time, capped at one. Extra time in one activity can make up for a shortfall in another.  
Formula: min(1, sum over a of R(a) divided by sum over a of S(a)); S is scheduled time and R is actual time in the activity.  
Unit: proportion.  
Published definitions: 0 exact, 0 close, 1 possible.

#### <a id="wfm-0098"></a>Schedule conformance: total time, not capped `WFM-0098`

Total actual working time divided by total scheduled time. It exceeds 100 percent when more time is worked than was scheduled.  
Formula: sum over a of R(a) divided by sum over a of S(a); S is scheduled time and R is actual time in the activity.  
Unit: proportion.  
Direction: best within a range.  
Published definitions: 1 exact, 4 close, 1 possible.

### <a id="wfm-0082"></a>Forecast accuracy `WFM-0082`

How close a forecast was to what happened, stated as an error statistic.  
Also called: Forecast error.  
Note: In every variant y(t) is the actual, f(t) the forecast and e(t) = y(t) - f(t), over n periods. A figure quoted as forecast accuracy means nothing until the statistic, the horizon and the level of detail are named.  
Direction: lower is better.

#### <a id="wfm-0083"></a>Mean absolute error `WFM-0083`

The average size of the error, in the units of the thing forecast.  
Also called: MAE.  
Formula: sum over t of |e(t)|, divided by n.  
Unit: unit of the forecast quantity.  
Published definitions: none recorded.

#### <a id="wfm-0084"></a>Root mean squared error `WFM-0084`

The square root of the average squared error. Large errors weigh more than small ones.  
Also called: RMSE.  
Formula: square root of (sum over t of e(t) squared, divided by n).  
Unit: unit of the forecast quantity.  
Published definitions: none recorded.

#### <a id="wfm-0085"></a>Mean absolute percentage error `WFM-0085`

The average of each period's error as a percentage of that period's actual. Every period weighs the same, however small its volume.  
Also called: MAPE.  
Note: Undefined when an actual is zero and unstable when actuals are small.  
Formula: 100 divided by n, times sum over t of |e(t) / y(t)|.  
Unit: proportion.  
Published definitions: none recorded.

#### <a id="wfm-0086"></a>Symmetric mean absolute percentage error `WFM-0086`

The average of each period's error as a percentage of the mean of that period's actual and forecast. Bounded between 0 and 200.  
Also called: sMAPE.  
Formula: 100 divided by n, times sum over t of |e(t)| / ((|y(t)| + |f(t)|) / 2).  
Unit: proportion.  
Published definitions: none recorded.

#### <a id="wfm-0087"></a>Mean absolute scaled error `WFM-0087`

Mean absolute error divided by the mean absolute error of a seasonal naive forecast on the training data. Below one beats the naive forecast.  
Also called: MASE.  
Formula: (sum over t of |e(t)| divided by n), divided by (sum over t from m+1 to T of |y(t) - y(t-m)| divided by (T - m)); m is the seasonal period and T the length of the training data.  
Unit: proportion.  
Published definitions: none recorded.

#### <a id="wfm-0088"></a>Mean error `WFM-0088`

The average error with its sign kept. It shows whether the forecast runs high or low, not how large the errors are.  
Also called: Bias, Forecast bias, ME.  
Formula: sum over t of e(t), divided by n.  
Unit: unit of the forecast quantity.  
Direction: best near zero.  
Published definitions: none recorded.

#### <a id="wfm-0089"></a>Weighted absolute percentage error `WFM-0089`

Total absolute error as a percentage of total actual volume. Periods weigh in proportion to their volume.  
Also called: WAPE.  
Formula: 100 times sum over t of |e(t)|, divided by sum over t of y(t).  
Unit: proportion.  
Published definitions: none recorded.  

