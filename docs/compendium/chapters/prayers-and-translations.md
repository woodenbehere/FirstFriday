---
title: The words
summary: Where each text comes from, how a prayer is written in the code, and what happens when there's no Latin.
shots: 390-light-9-litany, 390-light-10-latin
---
| Where from | Which |
|---|---|
| Traditional prayers, as in the Prayer Repository app | the Our Father, Hail Mary and Glory Be, the Litany, St. Margaret Mary's Consecration, the Divine Praises, the prayers of St. Thomas Aquinas and St. Alphonsus, the Act of Contrition and others |
| Scripture, copied from public-domain files | the nine verses, Psalm 50, "Watch with Me" |
| Written for this app, or for the Prayer Repository | the Offering, the Prayer of Reparation, beginning the Holy Hour, the guidance for silence, before Mass, before and after Confession, and the last lines of "I Trust in Thee" |

Each prayer says where it's from in small type underneath. The new ones aren't approved texts; change any line in [[data/0010-prayers.js]].

## How a prayer is written

Plain text, with a few marks that [[prayerHtml]] understands:

```try
id: prayer-lines
title: From written words to the screen
kind: rules
show: prayerHtml
ideas: Add a line `Heart of Jesus, burning furnace of charity, | have mercy on us.` | Put a blank line between the two plain lines and see them become two paragraphs
---
const text = `V. Jesus, meek and humble of heart.
R. Make our hearts like unto Thine.

Heart of Jesus, our peace and reconciliation, | have mercy on us.

Sacred Heart of Jesus, I trust in Thee.
Sacred Heart of Jesus, Thy kingdom come.
[Name your intention.]`;
table(prayerHtml(text).split(/(?<=<\/p>)/).map(p => [/class="(\w+)/.exec(p)?.[1] || 'paragraph', p.replace(/<br>/g, ' / ').replace(/<[^>]+>/g, ' ').trim()]), ['Kind', 'Words']);
```

## Latin

Nine of the prayers have Latin, all of it from published texts. The others stay in English when Latin is chosen. The sheet's own Latin headings and buttons (*Hora Sancta*, *Hodie dictae sunt*) were written for the app and are worth a check by someone who knows Latin.
