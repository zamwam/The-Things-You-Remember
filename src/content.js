// All written story material. You = Sam Ellis. The night in question: February 9, 2:47 a.m.

export const DOCS = {
  bednote: { title: 'Note on the nightstand', cat: 'messages', text: "Sam —\n\nTake the pill. Check your mail.\nDrink a glass of water before you decide anything.\n\nThe furnace man can wait until next week.\n\n(This is your handwriting.)", again: "\n\nUnder the last line, pressed so hard the paper tore:\nYOU HAVE READ THIS BEFORE." },
  fridgenote: { title: 'Grocery list', cat: 'messages', text: "eggs\ncoffee\nbread\noat milk\nbatteries (9V)\n\nAt the bottom, in a second hand, rounder than yours:\n\"the cherry yogurt!! not the other one\"\n\nYou don't eat yogurt." },
  calendar: { title: 'Kitchen calendar', cat: 'discoveries', text: "FEBRUARY\n\n6th — N. arrives (crossed out)\n7th — N. arrives\n9th — dinner. DON'T start anything.\n10th — furnace service (crossed out, \"reschedule\")\n\nEvery day after the 9th has been circled once, then left empty." },
  phonebill: { title: 'Telephone statement', cat: 'discoveries', text: "ELLIS, S. — itemised calls\n\nFeb 9   18:12   outgoing   2 min\nFeb 10  02:47   INCOMING from: HOUSE EXTENSION (BASEMENT)   not answered   rang 52 seconds\nFeb 10  07:31   outgoing   911\n\nSomeone has underlined 52 seconds three times." },
  servicenotice: { title: 'Envelope from Hearthside Heating', cat: 'discoveries', text: "UNOPENED UNTIL NOW. Postmarked January 22.\n\nURGENT: At your last inspection we found a cracked flue on the furnace. It can release carbon monoxide, which has no smell. Symptoms include headache, confusion, hearing voices and seeing people who are not there.\n\nDo not use the furnace. Fit a working CO detector. Call us." },
  drawing: { title: "Child's drawing", cat: 'memories', text: "Crayon. A house with a red roof. Two children holding hands, labelled SAM and NORA.\n\nIn every upstairs window there is a third figure, very tall, with a white square where its face should be.\n\nIn a grown-up's writing: \"Sam, age 8. Says the tall one 'lives in the remembering.'\"\n\nSam's age. Not Nora's. You drew this." },
  herletter: { title: 'Letter, never sent', cat: 'messages', text: "Sam,\n\nYou're asleep upstairs. I can hear the radiator tick. I'm sorry about dinner. I didn't mean that you only remember things the way that suits you.\n\nI have a headache and I keep thinking somebody is standing on the stairs.\n\nIf I call you, please pick up.\n\n— N." },
  herjournal: { title: "Nora's journal", cat: 'messages', text: "March 2\nThey say I found Sam at 7:31. I was on the cot. I woke up and Sam didn't.\n\nMarch 9\nSam called me at 2:47 from the basement. I saw it was Sam and I turned the phone over.\n\nApril 1\nThe house keeps putting out two plates. I let it.\n\nApril 30\nIf I remember Sam hard enough, someone walks around downstairs. I don't think it's Sam. I think it's learning." },
  medrecord: { title: 'Scan: discharge summary', cat: 'discoveries', text: "ST. BRIGID'S — patient: ELLIS, SAMUEL/SAMANTHA 'SAM'\nAdmitted Feb 10. Carbon monoxide poisoning, severe.\nPatient reports a sister. Next of kin form lists NO SIBLINGS.\nNote: confabulation is common. Do not argue with the patient. Do not agree." },
};

export const PILLS = "ELLIS, S. — 'For sleep. One at night.'\nThe fill date is February 11.\nThe bottle holds sixty tablets. You count sixty.";
export const BACK_OF_PHOTO = "N. & me, the lake.\nSpare key is where we keep cold things.\n— she says I always forget";

export const EMAILS = [
  ['Hearthside Heating', 'Your appointment', "Hi Sam, no problem, we've moved your furnace visit to next week as requested. Please do read the letter we posted. It is important."],
  ['Mum', 'Are you sleeping?', "Love, you sounded foggy on the phone. You asked me twice how your sister was. Sweetheart, we should talk about that. Call me."],
  ['(you)', 'READ WHEN YOU FORGET', "The password is her name."],
];
export const RECORDS = {
  'family_record.txt': "Ellis household, born to M. and D. Ellis:\n\n1. Sam\n\n(one child)",
  'family_record (2).txt': "Ellis household, born to M. and D. Ellis:\n\n1. Sam\n2. Nora\n\nNora, deceased February 10.",
  'family_record (3).txt': "Ellis household, born to M. and D. Ellis:\n\n1. Nora\n\nSam, deceased February 10.",
  'discharge_summary.pdf': DOCS.medrecord.text,
};

export const TAPES = {
  tape1: { title: 'Cassette: "BASEMENT — FEB"', lines: [
    ['[A click. A woman laughing, close to the microphone.]', 0],
    ['NORA: Testing. Sam gave me the dungeon. Sam turned the spare room into a box museum.', 1],
    ['SAM (far off): It is one week.', 0.7],
    ['NORA: It hums down here. The furnace. Do you hear it humming?', 1],
    ['NORA: ...Sam? Are you on the stairs?', 1],
    ['SAM (far off): I\'m in the kitchen.', 0.7],
    ['NORA: Then who is on the stairs.', 1],
  ] },
  tape2: { title: 'Cassette: "when you can\'t sleep"', lines: [
    ['NORA: When you can\'t sleep we count the lights, remember? Dark first. All four dark.', 1],
    ['NORA: Then yours, by the bed. So you know where you are.', 1],
    ['NORA: Then the kitchen. Then the bathroom. The big light in the living room last.', 1],
    ['NORA: And the door in the storage room opens, and we go to the room we made up.', 1],
    ['NORA: One thing. In the long hall, never walk facing where you\'re going. It only lets you arrive if you\'re looking back.', 1],
    ['[Silence. Then your own voice, very close: "I remember it differently."]', 0.3],
  ] },
};

export const BELLS = [
  { word: 'SUPPER', pitch: 392, at: [3.6, 0.07, 2.3] },
  { word: 'STAIRS', pitch: 330, at: [3.6, -2.93, -14.2] },
  { word: 'RINGING', pitch: 494, at: [-5.55, 0.07, -3.82] },
  { word: 'DARK', pitch: 262, at: [9.6, 0.98, 11.4] },
  { word: 'MORNING', pitch: 587, at: [7.0, 0.06, -1.05] },
];
Object.assign(DOCS, {
  rhyme: { title: 'Card in the trunk', cat: 'messages', text: "A counting song, in two children's handwriting.\n\nFirst we sat to SUPPER,\nthen someone took the STAIRS,\nthen came all the RINGING,\nthen DARK got in the chairs,\nand last of all comes MORNING,\nand one of us is there." },
  bells: { title: 'What the bells said', cat: 'discoveries', text: "When the last bell stops, a voice speaks from the floorboards:\n\n'Not yet. You have not seen the other version.\nRing them again when you have.'" },
});

// loose papers scattered through the house
export const NOTES = [
  { id: 'rules', at: [-2.65, 0.775, -3.6], cat: 'messages', label: 'Read the yellow note', color: 0xd9c25a, title: 'Yellow note on the desk', text: "IF YOU HEAR THREE BELLS\n\nGet out of sight. Under the bed. In the coats. A wardrobe. The pantry.\nDo not come out while it is in the room.\nWhen it stops beside you, do not breathe.\n\nThis is my handwriting. I do not remember learning this." },
  { id: 'shedkey', at: [-0.93, 0.76, 3.7], cat: 'discoveries', title: 'Note by the key bowl', text: "Padlocked the shed again. Code is the dinner. You know the one.\n\nPole for the loft hatch is in there. Don't go up after dark." },
  { id: 'towel', at: [4.1, 0.83, -5.2], cat: 'messages', title: 'Damp paper', text: "Written on the back of a pharmacy bag:\n\n'The mirror is slow tonight.'" },
  { id: 'sofa', at: [-3.2, 0.43, 0.9], cat: 'memories', title: 'Down the side of the sofa', text: "A birthday card. 'To my BIG sister. You're still not the boss. Love, N.'\n\nBig sister, or big brother, has been scribbled over so many times that the card is torn." },
  { id: 'piano', at: [-6.3, 1.06, 3.2], cat: 'memories', title: 'Sheet music', text: "A child's exercise, 'For Two Players.'\n\nOne part is fingered in pencil. The other part has been cut out with scissors." },
  { id: 'neighbor', at: [5.0, 0.92, 5.45], cat: 'messages', title: 'Note from next door', text: "Hi Sam, not to complain, but someone was ringing a bell in your yard around 3 again. Tall person? Didn't answer when I called out. — Dee" },
  { id: 'mechanic', at: [7.6, 0.93, 5.45], cat: 'events', title: 'Workshop list', text: "seal flue (SOON)\nnew battery for alarm\nhang her bells back up\nstop hearing things" },
  { id: 'gloves', at: [9.4, 1.4, 2.6], cat: 'discoveries', title: 'Under the wiper', text: "A parking stub dated February 10, 08:02.\nST. BRIGID'S — EMERGENCY.\n\nYou were not driven there. You drove." },
  { id: 'cellar', at: [-3.3, -1.98, -14.1], cat: 'events', title: 'Tally on cardboard', text: "Nights it has stood at the foot of the cot:\n|||| |||| |||| ||||\n\nThe last four strokes are still wet." },
  { id: 'shed', at: [9.6, 0.955, 10.4], cat: 'memories', title: 'Shed journal', text: "Took her bells down. Couldn't stand them. Put one here, one by the car, one under the supper table, one downstairs, one with her coat.\n\nThey belong on the rack upstairs, but not yet." },
  { id: 'attic1', at: [59, 0.68, 0.75], cat: 'memories', title: 'Height marks, copied out', text: "SAM 5 — N 3\nSAM 8 — N 6\nSAM 11 — N 9\nTALL ONE — 7 feet 2\nTALL ONE — 7 feet 2\nTALL ONE — 7 feet 2" },
  { id: 'attic2', at: [65.5, 0.68, -0.65], cat: 'messages', title: 'Page from a therapy workbook', text: "'Each time we remember, we rebuild. What we rebuild most often, we believe most.'\n\nIn the margin: 'So which one of us have I rebuilt?'" },
];

export const ITEMS = {
  keycard: { name: 'Keycard', cat: 'Keys', desc: 'St. Brigid\'s. The photograph is scratched out.' },
  fuse1: { name: 'Fuse (pharmacy)', cat: 'Puzzle items', desc: 'For the panel in the boiler room.' },
  fuse2: { name: 'Fuse (theatre)', cat: 'Puzzle items', desc: 'For the panel in the boiler room.' },
  fuse3: { name: 'Fuse (laundry)', cat: 'Puzzle items', desc: 'For the panel in the boiler room.' },
  wristband: { name: 'Her wristband', cat: 'Personal belongings', desc: 'ELLIS, N.' },
  hook: { name: 'Hooked pole', cat: 'Puzzle items', desc: 'For a cord that hangs from a ceiling.' },
  bell1: { name: 'Bell "SUPPER"', cat: 'Unusual objects', desc: 'It rings louder than something this small should.' },
  bell2: { name: 'Bell "STAIRS"', cat: 'Unusual objects', desc: 'Cold as the basement.' },
  bell3: { name: 'Bell "RINGING"', cat: 'Unusual objects', desc: 'It was in the pocket of the fourth coat.' },
  bell4: { name: 'Bell "DARK"', cat: 'Unusual objects', desc: 'The clapper is wrapped in hair.' },
  bell5: { name: 'Bell "MORNING"', cat: 'Unusual objects', desc: 'Warm, as if just held.' },
  hallphoto: { name: 'Hallway photograph', cat: 'Photographs', desc: 'A framed photo from the lake. Drag to turn it over.' },
  ice: { name: 'Block of ice', cat: 'Unusual objects', desc: 'A key is frozen in the middle. Warm water would free it.' },
  basementkey: { name: 'Basement key', cat: 'Keys', desc: 'Still cold. It was frozen inside a block of ice.' },
  storagekey: { name: 'Storage room key', cat: 'Keys', desc: 'From inside the hallway clock. A paper tag says KEEP.' },
  tape1: { name: 'Cassette (basement)', cat: 'Recordings', desc: 'Play it on the recorder in the living room.' },
  tape2: { name: 'Cassette (sleep)', cat: 'Recordings', desc: 'Play it on the recorder in the living room.' },
  phonebill: { name: 'Telephone statement', cat: 'Documents', desc: '', doc: 'phonebill' },
  servicenotice: { name: 'Heating company letter', cat: 'Documents', desc: '', doc: 'servicenotice' },
  drawing: { name: "Child's drawing", cat: 'Documents', desc: '', doc: 'drawing' },
  herletter: { name: 'Unsent letter', cat: 'Notes', desc: '', doc: 'herletter' },
  battery: { name: '9V battery', cat: 'Puzzle items', desc: 'New. It was in your own drawer the whole time.' },
  detector: { name: 'CO detector (no battery)', cat: 'Puzzle items', desc: 'The battery bay is empty.' },
  armed: { name: 'CO detector (working)', cat: 'Puzzle items', desc: 'A green light. It belongs near the furnace.' },
  halfphoto: { name: 'Torn photograph (left)', cat: 'Photographs', desc: 'Half of a picture. A shoulder in a blue shirt.' },
  herhalf: { name: 'Torn photograph (right)', cat: 'Photographs', desc: 'Half of a picture. Long hair, a red coat.' },
  whole: { name: 'Whole photograph', cat: 'Photographs', desc: 'Two people. And between them, when you tilt it, a third.' },
  fragments: { name: 'Paper scraps', cat: 'Unusual objects', desc: 'Pieces of one torn page.' },
};
export const RECIPES = [['battery', 'detector', 'armed'], ['halfphoto', 'herhalf', 'whole']];

export const FRAGMENTS = [
  'Scrap 1: "...the first time, you said she laughed."',
  'Scrap 2: "...the second time, you said she cried."',
  'Scrap 3: "...each time you tell it, I build it again."',
  'Scrap 4: "...I did not take her. I did not take you."',
  'Scrap 5: "...I am what is left holding the shape."',
  'Scrap 6: "...someone rang. Someone did not answer. I no longer know which."',
  'Scrap 7: "...sit where it happened. Put out the light. Be still. I will tell you what I have."',
];

export const ENDINGS = {
  discharged: { title: 'DISCHARGED', text: "The doors part and the February air takes your breath.\n\nBehind you every window on the ward is lit, and in one of them someone very tall lifts a hand. Not to stop you.\n\nYou have her wristband in your pocket. You do not remember picking it up, and you do not throw it away." },
  visiting: { title: 'VISITING HOURS', text: "You lie down on the red blanket and put the band round your own wrist. It fits.\n\nThe tall one draws the curtain.\n\n'Which of you is visiting?' it asks, and for once nobody needs to answer. Two people breathe in the dark until morning, and it listens to both, and keeps both." },
  bells: { title: 'THE FIVE BELLS', text: "You ring them as the song has it, and the house rings back.\n\nOne by one the rooms fill with that night as it was, not as you tell it: her laughing at supper, you saying the cruel thing, her feet on the stairs, the telephone, your hand not moving, then your own hand, later, reaching for it from the cot while she did not answer.\n\nTwo memories. One night. Each of you the one who was left.\n\nThe tall one takes the bells from you, gently, and hangs them where neither of you can reach.\n\n'Now it is kept,' it says. 'You may stop holding it.'" },
  call: { title: 'THE CALL', text: "You pick up.\n\nFor fifty-two seconds there is breathing, and a furnace humming, and then her voice, thick and slow: 'Sam? I don't feel right.'\n\n'I know,' you say. 'I'm coming down.'\n\nYou go down. The cot is empty. It was always going to be empty. But this time you went.\n\nIn the morning there is one plate on the table. You leave the chair pulled out." },
  air: { title: 'FRESH AIR', text: "The detector screams. You shut the valve, throw open the back door, and stand in the February air until your head clears.\n\nNo voices. No figure. A cracked flue explains all of it, the technician says, writing it down.\n\nHe asks, on his way out, whether your friend downstairs is all right.\n\n'What friend?'\n\n'Tall,' he says. 'Didn't say anything.'" },
  only: { title: 'ONLY CHILD', text: "The photograph curls in the furnace. The blue shirt goes last.\n\nUpstairs, one bed, one cup, one coat. Your mother says how well you sound. You have never had a sister. It is a relief to be so certain.\n\nOn the hall wall hangs a new photograph of you at the lake, smiling, with your arm around someone who has no face." },
  other: { title: 'THE OTHER VERSION', text: "You set the whole photograph in the empty frame and scratch out your own face until the paper gives.\n\nSomewhere upstairs a woman wakes and says your name, then frowns, unsure who she means.\n\nShe will live here. She will put out two plates. You will walk the hall at night, very carefully, so as not to frighten her.\n\nYou are taller than you remember." },
  stay: { title: 'STAY', text: "You pull the blanket up. The radiator ticks. Someone sits down on the edge of the bed, and the mattress sinks.\n\n'Again?' it asks, in your voice.\n\nYou nod.\n\nSam —\nTake the pill. Check your mail.\nDrink a glass of water before you decide anything." },
  rehearsal: { title: 'WHAT IT REMEMBERED', text: "In the dark it kneels beside the cot and plays you everything it has.\n\nYou, telling the doctor she died. You, telling your mother she never existed. You, at eight, inventing a room. Her, at thirty, telling it the other way round.\n\nIt has no face because nobody ever gave it one that lasted.\n\n'Which should I keep?'\n\nFor the first time, you say: 'I don't know.'\n\nIt waits with you until morning. The furnace is off. The phone does not ring. Neither of you needs it to." },
};

export const HINTS = [null,
  'Read the note by the bed. The kitchen has the glass; the computer is on your desk.',
  'The hallway photograph has something written behind it. Keep cold things in mind, then warm water.',
  'Play the cassette. The telephone statement on the kitchen table gives a time. Set the hallway clock to it.',
  'Play the cassette from the metal cabinet. All four lights off, then on in her order.',
  'The hidden room. In the long hall, only arrive while looking behind you.',
  'There is more than one way to end this. The basement, the garage, the yard, the hidden room, your bed.',
];
export const CHAPTERS = [null, 'FAMILIAR', 'SOMETHING IS WRONG', 'THE DISAGREEMENT', 'THE HOUSE REMEMBERS', 'THE OTHER VERSION', 'WHAT YOU REMEMBER'];
export const CREDITS = "THE THINGS YOU REMEMBER\n\nA psychological horror game.\nBuilt with Three.js and the Web Audio API.\nEvery texture and sound is generated by the game itself.\n\nHeadphones recommended. Lights off.";
