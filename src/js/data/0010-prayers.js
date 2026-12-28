/* The words of every prayer, in English and (where there is one) Latin */
/* =====================================================================
   ✎  HOW A PRAYER IS WRITTEN
   t      its title;   tla: the Latin title, for prayers that have Latin
   icon   its picture in the icon row (see prayers/0510-icons.js)
   from   where the words come from, shown in small type under the prayer
   en/la  the words. A prayer with no Latin shows its English in both languages.
   In the words: a blank line starts a new paragraph, "V. " and "R. " start a versicle and its response,
   "Heart of Jesus | have mercy on us" is a line of a litany, and [square brackets] make a small gray note.
   The texts are the same ones as in the Prayer Repository app, except those marked "Written for this app".
   ===================================================================== */
const PRAYERS = {
  cross: {
    t: 'Sign of the Cross',
    tla: 'Signum Crucis',
    icon: 'sc',
    from: 'Traditional; Matthew 28:19',
    en: `In the name of the Father, and of the Son, and of the Holy Spirit. Amen.`,
    la: `In nomine Patris, et Filii, et Spiritus Sancti. Amen.`,
  },
  of: {
    t: 'Our Father',
    tla: 'Pater Noster',
    icon: 'of',
    from: 'Matthew 6:9–13, traditional English',
    en: `Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.

Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.`,
    la: `Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra.

Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.`,
  },
  hm: {
    t: 'Hail Mary',
    tla: 'Ave Maria',
    icon: 'hm',
    from: 'Luke 1:28, 42, and tradition',
    en: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.

Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`,
    la: `Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus.

Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.`,
  },
  gb: {
    t: 'Glory Be',
    tla: 'Gloria Patri',
    icon: 'gb',
    from: 'Traditional',
    en: `Glory be to the Father, and to the Son, and to the Holy Spirit.

As it was in the beginning, is now, and ever shall be, world without end. Amen.`,
    la: `Gloria Patri, et Filio, et Spiritui Sancto.

Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.`,
  },
  offering: {
    t: 'Offering of the First Friday',
    icon: 'gift',
    from: 'Written for this app',
    en: `Lord Jesus, I come to Thee this First Friday. Thou hast asked for hearts that will love Thee in return, and I bring Thee mine as it is.

I offer Thee this day, my Mass, my Communion and these prayers in reparation to Thy Sacred Heart: for my own sins first, and then for every coldness, every insult, and all the forgetting of Thy love in the Blessed Sacrament.

[Name the intention you bring.]

Join my small offering to Thine, and give it to the Father for me. Amen.`,
  },
  reparation: {
    t: 'Prayer of Reparation',
    icon: 'lanceHeart',
    from: 'Written for this app',
    en: `Sacred Heart of Jesus, opened by the lance for love of us, Thou hast given everything and been given so little. Let me stay with Thee a while, and make some return.

For the times I have received Thee without a thought, | forgive me, Lord.
For the prayers I hurried and the Masses I missed, | forgive me, Lord.
For the people I hurt, whom Thou lovest, | forgive me, Lord.

For those who do not know Thy love, | have mercy, Lord.
For those who know it and have grown cold, | have mercy, Lord.
For every dishonor done to Thee in the Blessed Sacrament, | have mercy, Lord.
For those who will die today, | have mercy, Lord.

I cannot repay Thee, but I can love Thee. Take my heart, and make it something like Thine. Amen.`,
  },
  litany: {
    t: 'Litany of the Sacred Heart',
    icon: 'heart',
    from: 'Approved by Pope Leo XIII, 1899; thirty-three invocations, one for each year of Our Lord’s life',
    en: `Lord, have mercy on us. | Christ, have mercy on us.
Lord, have mercy on us. | Christ, hear us.
Christ, graciously hear us.

God the Father of heaven, | have mercy on us.
God the Son, Redeemer of the world, | have mercy on us.
God the Holy Spirit, | have mercy on us.
Holy Trinity, one God, | have mercy on us.

Heart of Jesus, Son of the eternal Father, | have mercy on us.
Heart of Jesus, formed by the Holy Spirit in the womb of the Virgin Mother, | have mercy on us.
Heart of Jesus, substantially united to the Word of God, | have mercy on us.
Heart of Jesus, of infinite majesty, | have mercy on us.
Heart of Jesus, sacred temple of God, | have mercy on us.
Heart of Jesus, tabernacle of the Most High, | have mercy on us.
Heart of Jesus, house of God and gate of heaven, | have mercy on us.
Heart of Jesus, burning furnace of charity, | have mercy on us.
Heart of Jesus, abode of justice and love, | have mercy on us.
Heart of Jesus, full of goodness and love, | have mercy on us.
Heart of Jesus, abyss of all virtues, | have mercy on us.
Heart of Jesus, most worthy of all praise, | have mercy on us.
Heart of Jesus, King and center of all hearts, | have mercy on us.
Heart of Jesus, in whom are all the treasures of wisdom and knowledge, | have mercy on us.
Heart of Jesus, in whom dwells the fullness of divinity, | have mercy on us.
Heart of Jesus, in whom the Father was well pleased, | have mercy on us.
Heart of Jesus, of whose fullness we have all received, | have mercy on us.
Heart of Jesus, desire of the everlasting hills, | have mercy on us.
Heart of Jesus, patient and most merciful, | have mercy on us.
Heart of Jesus, enriching all who invoke Thee, | have mercy on us.
Heart of Jesus, fountain of life and holiness, | have mercy on us.
Heart of Jesus, propitiation for our sins, | have mercy on us.
Heart of Jesus, loaded down with opprobrium, | have mercy on us.
Heart of Jesus, bruised for our offenses, | have mercy on us.
Heart of Jesus, obedient unto death, | have mercy on us.
Heart of Jesus, pierced with a lance, | have mercy on us.
Heart of Jesus, source of all consolation, | have mercy on us.
Heart of Jesus, our life and resurrection, | have mercy on us.
Heart of Jesus, our peace and reconciliation, | have mercy on us.
Heart of Jesus, victim for our sins, | have mercy on us.
Heart of Jesus, salvation of those who trust in Thee, | have mercy on us.
Heart of Jesus, hope of those who die in Thee, | have mercy on us.
Heart of Jesus, delight of all the saints, | have mercy on us.

Lamb of God, who takest away the sins of the world, | spare us, O Lord.
Lamb of God, who takest away the sins of the world, | graciously hear us, O Lord.
Lamb of God, who takest away the sins of the world, | have mercy on us.

V. Jesus, meek and humble of heart.
R. Make our hearts like unto Thine.

Let us pray. Almighty and eternal God, look upon the Heart of Thy most beloved Son and upon the praises and satisfaction which He offers Thee in the name of sinners; and to those who implore Thy mercy, in Thy great goodness, grant forgiveness in the name of the same Jesus Christ, Thy Son, who liveth and reigneth with Thee for ever and ever. Amen.`,
  },
  consecration: {
    t: 'Consecration to the Sacred Heart',
    icon: 'heartFlame',
    from: 'St. Margaret Mary Alacoque, 17th century',
    en: `I give myself and consecrate to the Sacred Heart of our Lord Jesus Christ my person and my life, my actions, pains and sufferings, so that I may be unwilling to make use of any part of my being save to honor, love and glorify the Sacred Heart.

This is my unchanging purpose, namely, to be all His, and to do all things for the love of Him, at the same time renouncing with all my heart whatever is displeasing to Him.

I therefore take Thee, O Sacred Heart, to be the only object of my love, the guardian of my life, my assurance of salvation, the remedy of my weakness and inconstancy, the atonement for all the faults of my life and my sure refuge at the hour of death.

Be then, O Heart of goodness, my justification before God the Father, and turn away from me the strokes of His righteous anger. O Heart of love, I put all my confidence in Thee, for I fear everything from my own wickedness and frailty, but I hope for all things from Thy goodness and bounty.

Do Thou consume in me all that can displease Thee or resist Thy holy will. Let Thy pure love imprint Thee so deeply upon my heart that I shall nevermore be able to forget Thee or to be separated from Thee.

May I obtain from all Thy loving kindness the grace of having my name written in Thee, for in Thee I desire to place all my happiness and all my glory, living and dying in very bondage to Thee. Amen.`,
  },
  praises: {
    t: 'The Divine Praises',
    icon: 'star',
    from: 'Fr. Luigi Felici, S.J., 1797, with later additions',
    en: `Blessed be God.
Blessed be His Holy Name.
Blessed be Jesus Christ, true God and true man.
Blessed be the name of Jesus.
Blessed be His Most Sacred Heart.
Blessed be His Most Precious Blood.
Blessed be Jesus in the Most Holy Sacrament of the Altar.
Blessed be the Holy Spirit, the Paraclete.
Blessed be the great Mother of God, Mary most holy.
Blessed be her holy and Immaculate Conception.
Blessed be her glorious Assumption.
Blessed be the name of Mary, Virgin and Mother.
Blessed be Saint Joseph, her most chaste spouse.
Blessed be God in His angels and in His saints.`,
  },
  trust: {
    t: 'Sacred Heart of Jesus, I Trust in Thee',
    icon: 'fp',
    from: 'Traditional; the last lines were written for this app',
    en: `Sacred Heart of Jesus, I trust in Thee.
Sacred Heart of Jesus, I believe in Thy love for me.
Sacred Heart of Jesus, Thy kingdom come.

Keep me faithful to the Fridays still to come. Be my refuge now, and at the last hour. Amen.`,
  },
  beforeMass: {
    t: 'Before Mass',
    icon: 'pb',
    from: 'Written for this app',
    en: `Lord Jesus, in a few minutes heaven will touch this altar, and I am here.

Quiet everything in me that is still outside. I bring Thee this week as it was: my work, my family, my sins and my thanks. Lay them on the paten with the bread.

I offer this Mass with Thy priest and Thy whole Church for:

[Name the people and intentions you bring.]

Make me ready to hear Thee, to receive Thee, and to go out from here a little more like Thee. Amen.`,
  },
  notWorthy: {
    t: 'Lord, I Am Not Worthy',
    tla: 'Domine, non sum dignus',
    icon: 'chalice',
    from: 'Roman Missal; Matthew 8:8',
    en: `Lord, I am not worthy that Thou shouldst enter under my roof; say but the word, and my soul shall be healed.`,
    la: `Domine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanabitur anima mea.`,
  },
  aquinasBefore: {
    t: 'Before Communion (St. Thomas Aquinas)',
    icon: 'grapes',
    from: 'St. Thomas Aquinas, 13th century; Roman Missal',
    en: `Almighty and everlasting God, behold I come to the Sacrament of Thine only-begotten Son, our Lord Jesus Christ. I come as one infirm to the physician of life, as one unclean to the fountain of mercy, as one blind to the light of everlasting brightness, as one poor and needy to the Lord of heaven and earth.

Therefore I implore the abundance of Thy measureless bounty, that Thou wouldst vouchsafe to heal my infirmity, wash my uncleanness, enlighten my blindness, enrich my poverty and clothe my nakedness; that I may receive the Bread of Angels, the King of kings, the Lord of lords, with such reverence and humility, with such sorrow and devotion, with such purity and faith, with such purpose and intention as may be profitable to my soul’s salvation.

Grant unto me, I pray, the grace of receiving not only the Sacrament of our Lord’s Body and Blood, but also the grace and power of the Sacrament. O most gracious God, grant me so to receive the Body of Thine only-begotten Son, our Lord Jesus Christ, which He took from the Virgin Mary, as to merit to be incorporated into His mystical Body, and to be numbered amongst His members.

O most loving Father, give me grace to behold for ever Thy beloved Son with His face at last unveiled, whom I now purpose to receive under the sacramental veil here below. Who livest and reignest with Thee in the unity of the Holy Spirit, God, world without end. Amen.`,
  },
  anima: {
    t: 'Soul of Christ',
    tla: 'Anima Christi',
    icon: 'drop',
    from: '14th century',
    en: `Soul of Christ, sanctify me.
Body of Christ, save me.
Blood of Christ, inebriate me.
Water from the side of Christ, wash me.
Passion of Christ, strengthen me.
O good Jesus, hear me.
Within Thy wounds hide me.
Suffer me not to be separated from Thee.
From the malignant enemy defend me.
In the hour of my death call me,
And bid me come to Thee,
That with Thy saints I may praise Thee
For ever and ever. Amen.`,
    la: `Anima Christi, sanctifica me.
Corpus Christi, salva me.
Sanguis Christi, inebria me.
Aqua lateris Christi, lava me.
Passio Christi, conforta me.
O bone Iesu, exaudi me.
Intra tua vulnera absconde me.
Ne permittas me separari a te.
Ab hoste maligno defende me.
In hora mortis meae voca me,
Et iube me venire ad te,
Ut cum Sanctis tuis laudem te
In saecula saeculorum. Amen.`,
  },
  aquinasAfter: {
    t: 'After Communion (St. Thomas Aquinas)',
    icon: 'chalice',
    from: 'St. Thomas Aquinas, 13th century; Roman Missal',
    en: `I give Thee thanks, holy Lord, almighty Father, everlasting God, that Thou hast vouchsafed, for no merit of mine own, but out of Thy pure mercy, to feed me, a sinner and Thine unworthy servant, with the precious Body and Blood of Thy Son, our Lord Jesus Christ.

I pray that this Holy Communion may not be for my judgment and condemnation, but for my pardon and salvation. Let it be to me an armor of faith and a shield of good will. Let it be the emptying out of my vices, the ending of all evil desires, the increase of charity and patience, of humility and obedience, and of every virtue; a strong defense against the snares of all my enemies, visible and invisible; the perfect quieting of all my impulses, both fleshly and spiritual; a firm holding fast to Thee, the one true God; and a happy ending of my life.

And I pray that Thou wouldst vouchsafe to bring me, a sinner, to that ineffable banquet where Thou, with Thy Son and the Holy Spirit, art to Thy saints true light, fullness of content, everlasting joy, gladness without end, and perfect bliss. Through the same Christ our Lord. Amen.`,
  },
  crucifix: {
    t: 'Prayer Before a Crucifix',
    tla: 'Oratio ante Crucifixum',
    icon: 'ap',
    from: 'Traditional; Psalm 21:17–18',
    en: `Behold, O good and sweetest Jesus, I cast myself upon my knees in Thy sight, and with the most fervent desire of my soul I pray and beseech Thee to impress upon my heart lively sentiments of faith, hope and charity, with true repentance for my sins and a most firm desire of amendment;

while with deep affection and grief of soul I consider within myself and mentally contemplate Thy five most precious wounds, having before mine eyes that which David, the prophet, long ago spoke concerning Thee, my Jesus: “They have pierced My hands and My feet; they have numbered all My bones.” Amen.`,
    la: `En ego, O bone et dulcissime Iesu, ante conspectum tuum genibus me provolvo, ac maximo animi ardore te oro atque obtestor, ut meum in cor vividos fidei, spei et caritatis sensus, atque veram peccatorum meorum paenitentiam, eaque emendandi firmissimam voluntatem velis imprimere;

dum magno animi affectu et dolore tua quinque vulnera mecum ipse considero ac mente contemplor, illud prae oculis habens, quod iam in ore ponebat tuo David propheta de te, O bone Iesu: Foderunt manus meas et pedes meos: dinumeraverunt omnia ossa mea. Amen.`,
  },
  confidence: {
    t: 'Novena of Confidence to the Sacred Heart',
    icon: 'heartFlame',
    from: 'Traditional; pray it for nine days',
    en: `O Lord Jesus Christ, to Thy most Sacred Heart I confide this intention.

[Name your intention.]

Only look upon me, then do what Thy love inspires. Let Thy Sacred Heart decide. I count on Thee. I trust in Thee. I throw myself on Thy mercy. Lord Jesus, Thou wilt not fail me.

Sacred Heart of Jesus, I trust in Thee.
Sacred Heart of Jesus, I believe in Thy love for me.
Sacred Heart of Jesus, Thy kingdom come.

O Sacred Heart of Jesus, I have asked Thee for many favors, but I earnestly implore this one. Take it, place it in Thine open Heart. When the Eternal Father looks upon it, He will see it covered with Thy Precious Blood. It will be no longer my prayer, but Thine, O Jesus.

O Sacred Heart of Jesus, I place all my trust in Thee. Let me never be confounded. Amen.`,
  },
  hourOpen: {
    t: 'Beginning the Hour',
    icon: 'pp',
    from: 'Written for this app',
    en: `Lord Jesus, it is Thursday night. Thou hast risen from supper and gone out to the garden, and Thou hast asked Thy friends to stay awake with Thee.

They were tired, and so am I. But I am here. For this hour I ask for nothing. I only want to keep Thee company.

Holy Spirit, quiet me. Mary, sorrowful Mother, teach me how to stay. Amen.`,
  },
  watch: {
    t: 'Watch with Me',
    tla: 'Vigilate mecum',
    icon: 'gethsemane',
    from: 'Matthew 26:38, 40–41 and Luke 22:42–44, Douay-Rheims Bible; Clementine Vulgate',
    en: `Then he saith to them: My soul is sorrowful even unto death. Stay you here and watch with me.

And he cometh to his disciples and findeth them asleep. And he saith to Peter: What? Could you not watch one hour with me?

Watch ye: and pray that ye enter not into temptation. The spirit indeed is willing, but the flesh is weak.

Saying: Father, if thou wilt, remove this chalice from me: but yet not my will, but thine be done.

And there appeared to him an angel from heaven, strengthening him. And being in an agony, he prayed the longer.

And his sweat became as drops of blood, trickling down upon the ground.`,
    la: `Tunc ait illis: Tristis est anima mea usque ad mortem: sustinete hic, et vigilate mecum.

Et venit ad discipulos suos, et invenit eos dormientes, et dicit Petro: Sic non potuistis una hora vigilare mecum?

Vigilate, et orate ut non intretis in tentationem. Spiritus quidem promptus est, caro autem infirma.

Dicens: Pater, si vis, transfer calicem istum a me: verumtamen non mea voluntas, sed tua fiat.

Apparuit autem illi angelus de caelo, confortans eum. Et factus in agonia, prolixius orabat.

Et factus est sudor eius sicut guttae sanguinis decurrentis in terram.`,
  },
  silence: {
    t: 'Time in Silence',
    icon: 'candle',
    from: 'Written for this app',
    en: `[Put the phone down for a while. Ten or fifteen minutes is a good beginning.]

[Look at the crucifix or the tabernacle, if you can. Think of Our Lord on His knees in the dark, seeing every sin and every soul, and choosing to go on. You need not say anything.]

[When you’re ready, go on to the next prayer.]`,
  },
  miserere: {
    t: 'Psalm 50: Have Mercy on Me, O God',
    tla: 'Psalmus 50: Miserere',
    icon: 'tablets',
    from: 'Douay-Rheims Bible; Clementine Vulgate. Numbered 51 in most modern Bibles',
    en: `Have mercy on me, O God, according to thy great mercy. And according to the multitude of thy tender mercies blot out my iniquity.
Wash me yet more from my iniquity, and cleanse me from my sin.
For I know my iniquity, and my sin is always before me.
To thee only have I sinned, and have done evil before thee: that thou mayst be justified in thy words, and mayst overcome when thou art judged.
For behold I was conceived in iniquities; and in sins did my mother conceive me.
For behold thou hast loved truth: the uncertain and hidden things of thy wisdom thou hast made manifest to me.
Thou shalt sprinkle me with hyssop, and I shall be cleansed: thou shalt wash me, and I shall be made whiter than snow.
To my hearing thou shalt give joy and gladness: and the bones that have been humbled shall rejoice.
Turn away thy face from my sins, and blot out all my iniquities.
Create a clean heart in me, O God: and renew a right spirit within my bowels.
Cast me not away from thy face; and take not thy holy spirit from me.
Restore unto me the joy of thy salvation, and strengthen me with a perfect spirit.
I will teach the unjust thy ways: and the wicked shall be converted to thee.
Deliver me from blood, O God, thou God of my salvation: and my tongue shall extol thy justice.
O Lord, thou wilt open my lips: and my mouth shall declare thy praise.
For if thou hadst desired sacrifice, I would indeed have given it: with burnt offerings thou wilt not be delighted.
A sacrifice to God is an afflicted spirit: a contrite and humbled heart, O God, thou wilt not despise.
Deal favourably, O Lord, in thy good will with Sion; that the walls of Jerusalem may be built up.
Then shalt thou accept the sacrifice of justice, oblations and whole burnt offerings: then shall they lay calves upon thy altar.`,
    la: `Miserere mei, Deus, secundum magnam misericordiam tuam. Et secundum multitudinem miserationum tuarum, dele iniquitatem meam.
Amplius lava me ab iniquitate mea: et a peccato meo munda me.
Quoniam iniquitatem meam ego cognosco: et peccatum meum contra me est semper.
Tibi soli peccavi, et malum coram te feci: ut iustificeris in sermonibus tuis, et vincas cum iudicaris.
Ecce enim, in iniquitatibus conceptus sum: et in peccatis concepit me mater mea.
Ecce enim, veritatem dilexisti: incerta et occulta sapientiae tuae manifestasti mihi.
Asperges me hyssopo, et mundabor: lavabis me, et super nivem dealbabor.
Auditui meo dabis gaudium et laetitiam: et exsultabunt ossa humiliata.
Averte faciem tuam a peccatis meis: et omnes iniquitates meas dele.
Cor mundum crea in me, Deus: et spiritum rectum innova in visceribus meis.
Ne proicias me a facie tua: et spiritum sanctum tuum ne auferas a me.
Redde mihi laetitiam salutaris tui: et spiritu principali confirma me.
Docebo iniquos vias tuas: et impii ad te convertentur.
Libera me de sanguinibus, Deus, Deus salutis meae: et exsultabit lingua mea iustitiam tuam.
Domine, labia mea aperies: et os meum annuntiabit laudem tuam.
Quoniam si voluisses sacrificium, dedissem utique: holocaustis non delectaberis.
Sacrificium Deo spiritus contribulatus: cor contritum, et humiliatum, Deus, non despicies.
Benigne fac, Domine, in bona voluntate tua Sion: ut aedificentur muri Ierusalem.
Tunc acceptabis sacrificium iustitiae, oblationes, et holocausta: tunc imponent super altare tuum vitulos.`,
  },
  spiritual: {
    t: 'Act of Spiritual Communion',
    icon: 'grapes',
    from: 'St. Alphonsus Liguori, 18th century',
    en: `My Jesus, I believe that Thou art present in the Most Holy Sacrament. I love Thee above all things, and I desire to receive Thee into my soul.

Since I cannot now receive Thee sacramentally, come at least spiritually into my heart. I embrace Thee as if Thou wert already there, and unite myself wholly to Thee. Never permit me to be separated from Thee. Amen.`,
  },
  beforeConf: {
    t: 'Before Confession',
    icon: 'lamp',
    from: 'Written for this app',
    en: `Come, Holy Spirit. Thou knowest me better than I know myself. Show me my sins, not to crush me but to heal me.

Let me hide nothing, excuse nothing, and blame no one else.

Father of mercies, I am on the road home. Give me true sorrow, an honest tongue, and the will to change.

Mary, refuge of sinners, pray for me. My guardian angel, help me to make a good confession. Amen.`,
  },
  contrition: {
    t: 'Act of Contrition',
    icon: 'swordHeart',
    from: 'Traditional',
    en: `O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love.

I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasion of sin. Amen.`,
  },
  afterConf: {
    t: 'After Confession',
    icon: 'dove',
    from: 'Written for this app',
    en: `My Father, I was lost and Thou hast found me. I thank Thee.

What was heavy this morning is gone. Let me not pick it up again. Give me strength where I am weak, and sense enough to stay away from what leads me to fall.

Bless the priest who sat and waited for me. Make me as patient with others as Thou hast been with me. Amen.`,
  },
};
