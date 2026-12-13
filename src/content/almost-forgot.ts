export interface AlmostForgottenItem {
  id: string
  title: string
  text: string
  period: string
  veracityNote: string
}

export const almostForgotten: AlmostForgottenItem[] = [
  {
    id: 'AF-0001',
    title: 'Dial-up Handshake',
    text: 'Before a page arrived, the modem announced the work of meeting another machine. Modulated sounds crossed the telephone line, broke in the middle of a call, and disappeared as broadband replaced the audible ritual.',
    period: '1990s–2000s',
    veracityNote: 'The modem handshake is factual; its exact sound, duration, and frequency varied by equipment and connection conditions.',
  },
  {
    id: 'AF-0002',
    title: 'The Telephone Book',
    text: 'One thick volume told an entire district where to find a person or business. Search once meant lifting paper, tracing a column, and trusting that a name had not changed before the book was printed.',
    period: '20th century',
    veracityNote: 'Printed telephone directories were widely used and increasingly supplanted by digital directories; coverage and publication frequency varied.',
  },
  {
    id: 'AF-0003',
    title: 'A Particular Map Fold',
    text: 'Road maps taught one repeated kind of patience: fold the first panel inward, turn the grid, and find the next named place before the creases became too soft to guide the hand.',
    period: 'Mid-20th century–2010s',
    veracityNote: 'Printed folding road maps are factual; the “right” fold pattern varied by publisher and map format.',
  },
  {
    id: 'AF-0004',
    title: 'Hand-Cranked Car Windows',
    text: 'Before every opening had a motor, a knob in the door determined how much of the outside could enter. The final rotation had a small, personal resistance.',
    period: 'Automotive history',
    veracityNote: 'Manual windows were common in many passenger vehicles and remain in use in some models; this is a general design fact, not a universal statement.',
  },
  {
    id: 'AF-0005',
    title: 'The Film-Advance Click',
    text: 'A camera advanced one exposed frame with a lever or wheel. The mechanism made a distinctive click and stopped the next exposure at a measured interval.',
    period: '20th century–present',
    veracityNote: 'Film advance mechanisms differ significantly, but a manual advance and a mechanical stopping point were common in many still cameras.',
  },
  {
    id: 'AF-0006',
    title: 'Spoken-Time Telephone Services',
    text: 'Some telephone exchanges offered the hour by voice. A call was met by a recorded or mechanically generated minute, repeated so a listener could synchronize the day.',
    period: '20th century',
    veracityNote: 'Spoken-time services existed in multiple countries and were gradually discontinued as digital and internet timekeeping became ordinary.',
  },
  {
    id: 'AF-0007',
    title: 'The Rolodex Card Turn',
    text: 'Names and numbers turned through a standing wheel. One edge caught a thumb, and a small alphabet tab carried the caller from unknown to located.',
    period: '1950s–1990s',
    veracityNote: 'Rolodex-style rotary card files were widely used for contact records, especially in offices; individual systems differed.',
  },
  {
    id: 'AF-0008',
    title: 'Coin-Operated Radio in a Cafe',
    text: 'The table unit waited behind a metal slot. One coin purchased several minutes of a song while the room pretended not to listen together.',
    period: 'Mid-20th century',
    veracityNote: 'Tabletop and wall-mounted coin-operated radio or music devices existed in public venues. Commercial forms and operating periods varied by place.',
  },
]
