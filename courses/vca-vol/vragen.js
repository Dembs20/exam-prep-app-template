// Alle vragen samen, op hoofdstuk gesorteerd (bundelvragen eerst).
const QUESTIONS=LECTURES.flatMap(l=>[...Q_BUNDEL,...Q_EXTRA1,...Q_EXTRA2].filter(q=>q.lec===l.id));
if(QUESTIONS.length!==Q_BUNDEL.length+Q_EXTRA1.length+Q_EXTRA2.length)throw new Error('vraag met onbekend hoofdstuk');
