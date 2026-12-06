import { INITIAL_KJV_VERSES } from "./kjvData";

export type LiturgicalSeasonId =
  | "advent"
  | "christmas"
  | "epiphany"
  | "lent"
  | "holy_week"
  | "easter"
  | "pentecost"
  | "ordinary";

export type LiturgicalColorName = "Violet" | "White" | "Green" | "Red" | "Rose";

export interface SuggestedPassage {
  ref: string;
  role: "Old Testament" | "Psalm" | "Epistle" | "Gospel";
  theme: string;
  homileticPrompt: string;
}

export interface LiturgicalSeasonMeta {
  id: LiturgicalSeasonId;
  name: string;
  shortName: string;
  colorName: LiturgicalColorName;
  swatchHex: string;
  topBorderClass: string;
  textAccentClass: string;
  subtleSurfaceClass: string;
  summary: string;
  defaultPassages: SuggestedPassage[];
}

export interface LiturgicalDayInfo {
  dateIso: string; // YYYY-MM-DD
  date: Date;
  season: LiturgicalSeasonMeta;
  observanceName: string;
  isSunday: boolean;
  isMajorFeast: boolean;
  lectionaryYear: "Year A" | "Year B" | "Year C";
  colorOverride?: LiturgicalColorName;
  colorSwatchOverrideHex?: string;
  passages: SuggestedPassage[];
}

export interface LiturgicalSeasonSpan {
  season: LiturgicalSeasonMeta;
  startDateIso: string;
  endDateIso: string;
  label: string;
}

export const LITURGICAL_SEASONS: Record<LiturgicalSeasonId, LiturgicalSeasonMeta> = {
  advent: {
    id: "advent",
    name: "Advent",
    shortName: "Advent",
    colorName: "Violet",
    swatchHex: "#6D28D9",
    topBorderClass: "border-t-violet-700 dark:border-t-violet-400",
    textAccentClass: "text-violet-800 dark:text-violet-300",
    subtleSurfaceClass: "bg-violet-50/70 dark:bg-violet-950/30",
    summary:
      "A four-week season of watchful expectation awaiting both the remembrance of Christ's first coming in Bethlehem and His promised return in glory.",
    defaultPassages: [
      {
        ref: "Isaiah 55:6–11",
        role: "Old Testament",
        theme: "Seeking the Lord & His Unfailing Word",
        homileticPrompt:
          "Call the congregation to watchful repentance and hope in God's Word that never returns void.",
      },
      {
        ref: "John 1:1–14",
        role: "Gospel",
        theme: "The Eternal Word & True Light",
        homileticPrompt:
          "Trace the eternal Logos entering human darkness so believers might behold His glory.",
      },
      {
        ref: "Romans 8:18–25",
        role: "Epistle",
        theme: "Creation Groaning for Redemption",
        homileticPrompt:
          "Anchor Advent patience in the sure hope of final redemption and adoption.",
      },
      {
        ref: "Revelation 22:12–21",
        role: "Epistle",
        theme: "Maranatha — Even So, Come, Lord Jesus",
        homileticPrompt:
          "Connect Israel's longing for Messiah with the Church's longing for Christ's Second Advent.",
      },
    ],
  },
  christmas: {
    id: "christmas",
    name: "Christmastide",
    shortName: "Christmas",
    colorName: "White",
    swatchHex: "#B45309",
    topBorderClass: "border-t-amber-600 dark:border-t-amber-400",
    textAccentClass: "text-amber-800 dark:text-amber-300",
    subtleSurfaceClass: "bg-amber-50/70 dark:bg-amber-950/30",
    summary:
      "Twelve days celebrating the Incarnation—the Word made flesh dwelling among us, full of grace and truth.",
    defaultPassages: [
      {
        ref: "John 1:14",
        role: "Gospel",
        theme: "The Word Was Made Flesh",
        homileticPrompt:
          "Expound the miracle of the Incarnation: God tabernacling among sinners in grace and truth.",
      },
      {
        ref: "Hebrews 1:1–4",
        role: "Epistle",
        theme: "God Hath Spoken Unto Us by His Son",
        homileticPrompt:
          "Proclaim the supreme radiance of the newborn King who upholds all things by the word of His power.",
      },
      {
        ref: "Philippians 2:5–11",
        role: "Epistle",
        theme: "The Humility of the Incarnate Christ",
        homileticPrompt:
          "Contrast earthly pride with the eternal Son taking upon Himself the form of a servant.",
      },
      {
        ref: "Psalms 19:1–14",
        role: "Psalm",
        theme: "The Heavens Declare the Glory of God",
        homileticPrompt:
          "Celebrate creation's witness to the Redeemer born at Bethlehem.",
      },
    ],
  },
  epiphany: {
    id: "epiphany",
    name: "Epiphanytide",
    shortName: "Epiphany",
    colorName: "Green",
    swatchHex: "#047857",
    topBorderClass: "border-t-emerald-700 dark:border-t-emerald-400",
    textAccentClass: "text-emerald-800 dark:text-emerald-300",
    subtleSurfaceClass: "bg-emerald-50/70 dark:bg-emerald-950/30",
    summary:
      "The manifestation of Christ as Light to the Gentiles, His baptism, early ministry, and the unveiling of His divine glory.",
    defaultPassages: [
      {
        ref: "Matthew 5:14–16",
        role: "Gospel",
        theme: "Ye Are the Light of the World",
        homileticPrompt:
          "Show how Christ's epiphany transforms disciples into a radiant city set on a hill.",
      },
      {
        ref: "2 Corinthians 4:3–7",
        role: "Epistle",
        theme: "Light Shining Out of Darkness",
        homileticPrompt:
          "Preach the glory of God revealed in the face of Jesus Christ carried in earthen vessels.",
      },
      {
        ref: "Isaiah 55:1–5",
        role: "Old Testament",
        theme: "Universal Gospel Invitation to the Nations",
        homileticPrompt:
          "Highlight Epiphany's missionary horizon: mercy extended freely without money and without price.",
      },
      {
        ref: "Colossians 1:15–20",
        role: "Epistle",
        theme: "The Image of the Invisible God",
        homileticPrompt:
          "Exalt Christ's cosmic preeminence revealed to all nations.",
      },
    ],
  },
  lent: {
    id: "lent",
    name: "Lent",
    shortName: "Lent",
    colorName: "Violet",
    swatchHex: "#5B21B6",
    topBorderClass: "border-t-purple-700 dark:border-t-purple-400",
    textAccentClass: "text-purple-800 dark:text-purple-300",
    subtleSurfaceClass: "bg-purple-50/70 dark:bg-purple-950/30",
    summary:
      "Forty days (excluding Sundays) of penitence, fasting, self-examination, and renewal preparing hearts for the Cross and Resurrection.",
    defaultPassages: [
      {
        ref: "Psalms 51:1–17",
        role: "Psalm",
        theme: "A Broken and a Contrite Heart",
        homileticPrompt:
          "Lead the congregation through David's confession into the joy of cleansing and renewal.",
      },
      {
        ref: "Romans 3:21–26",
        role: "Epistle",
        theme: "Justified Freely by His Grace",
        homileticPrompt:
          "Move from honest conviction of sin to the propitiation accomplished in Christ's blood.",
      },
      {
        ref: "Hebrews 4:14–16",
        role: "Epistle",
        theme: "Our Sympathetic High Priest",
        homileticPrompt:
          "Encourage tempted believers to approach the throne of grace with boldness for mercy.",
      },
      {
        ref: "John 3:14–21",
        role: "Gospel",
        theme: "The Son of Man Lifted Up",
        homileticPrompt:
          "Connect the bronze serpent in the wilderness with Christ lifted up for eternal life.",
      },
    ],
  },
  holy_week: {
    id: "holy_week",
    name: "Holy Week",
    shortName: "Holy Week",
    colorName: "Red",
    swatchHex: "#B91C1C",
    topBorderClass: "border-t-red-700 dark:border-t-red-400",
    textAccentClass: "text-red-800 dark:text-red-300",
    subtleSurfaceClass: "bg-red-50/70 dark:bg-red-950/30",
    summary:
      "The solemn culmination of Lent tracing Christ's triumphal entry, Last Supper, Gethsemane, crucifixion at Calvary, and burial.",
    defaultPassages: [
      {
        ref: "Isaiah 53:3–11",
        role: "Old Testament",
        theme: "The Suffering Servant Wounded for Our Transgressions",
        homileticPrompt:
          "Walk verse by verse through substitutionary atonement—by His stripes we are healed.",
      },
      {
        ref: "Philippians 2:5–11",
        role: "Epistle",
        theme: "Obedient Unto Death, Even the Death of the Cross",
        homileticPrompt:
          "Trace the downward path of Palm Sunday to Calvary and the upward exaltation of Christ's Name.",
      },
      {
        ref: "1 Peter 2:21–25",
        role: "Epistle",
        theme: "Who His Own Self Bare Our Sins on the Tree",
        homileticPrompt:
          "Proclaim both the atoning sufficiency of the cross and Christ's pattern in suffering.",
      },
      {
        ref: "John 15:9–17",
        role: "Gospel",
        theme: "Greater Love Hath No Man Than This",
        homileticPrompt:
          "Expound the Upper Room discourse on Christ laying down His life for His friends.",
      },
    ],
  },
  easter: {
    id: "easter",
    name: "Eastertide",
    shortName: "Easter",
    colorName: "White",
    swatchHex: "#D97706",
    topBorderClass: "border-t-amber-500 dark:border-t-amber-300",
    textAccentClass: "text-amber-800 dark:text-amber-300",
    subtleSurfaceClass: "bg-amber-50/60 dark:bg-amber-950/25",
    summary:
      "The Great Fifty Days celebrating Christ's bodily resurrection, victory over death, appearances to His disciples, and Ascension.",
    defaultPassages: [
      {
        ref: "1 Corinthians 15:1–26",
        role: "Epistle",
        theme: "Now Is Christ Risen From the Dead",
        homileticPrompt:
          "Defend the historical resurrection as the indispensable cornerstone of gospel hope.",
      },
      {
        ref: "Matthew 28:18–20",
        role: "Gospel",
        theme: "All Power Is Given Unto Me — The Great Commission",
        homileticPrompt:
          "Connect the risen Lord's universal authority with His abiding presence to the end of the age.",
      },
      {
        ref: "1 Peter 1:3–9",
        role: "Epistle",
        theme: "Begotten Again Unto a Lively Hope",
        homileticPrompt:
          "Preach the incorruptible inheritance secured by the resurrection of Jesus Christ.",
      },
      {
        ref: "Psalms 23:1–6",
        role: "Psalm",
        theme: "The Risen Shepherd Who Walks Through Death's Valley",
        homileticPrompt:
          "Celebrate Good Shepherd Sunday with comfort rooted in the Shepherd who conquered the grave.",
      },
    ],
  },
  pentecost: {
    id: "pentecost",
    name: "Pentecost",
    shortName: "Pentecost",
    colorName: "Red",
    swatchHex: "#DC2626",
    topBorderClass: "border-t-red-600 dark:border-t-red-400",
    textAccentClass: "text-red-700 dark:text-red-300",
    subtleSurfaceClass: "bg-red-50/70 dark:bg-red-950/30",
    summary:
      "The fiftieth day after Easter celebrating the outpouring of the Holy Spirit, the empowerment of the Church, and witness to the nations.",
    defaultPassages: [
      {
        ref: "John 14:15–27",
        role: "Gospel",
        theme: "The Promise of the Comforter",
        homileticPrompt:
          "Expound Christ's promise of the Spirit of truth who abides forever and imparts peace.",
      },
      {
        ref: "Romans 8:1–17",
        role: "Epistle",
        theme: "Led by the Spirit of Adoption",
        homileticPrompt:
          "Contrast life in the flesh with the liberating witness of the indwelling Spirit crying 'Abba, Father'.",
      },
      {
        ref: "Ephesians 1:11–14",
        role: "Epistle",
        theme: "Sealed With That Holy Spirit of Promise",
        homileticPrompt:
          "Unfold the Spirit as the divine seal and earnest of our eternal inheritance.",
      },
      {
        ref: "Genesis 1:1–5",
        role: "Old Testament",
        theme: "The Spirit Moving Upon the Waters",
        homileticPrompt:
          "Link the Spirit's work in original creation with His regenerating breath at Pentecost.",
      },
    ],
  },
  ordinary: {
    id: "ordinary",
    name: "Ordinary Time",
    shortName: "Ordinary Time",
    colorName: "Green",
    swatchHex: "#15803D",
    topBorderClass: "border-t-green-700 dark:border-t-green-400",
    textAccentClass: "text-green-800 dark:text-green-300",
    subtleSurfaceClass: "bg-green-50/60 dark:bg-green-950/25",
    summary:
      "Sundays after Pentecost (Kingdomtide): steady growth in sanctification, discipleship, biblical exposition, and faithful Christian living.",
    defaultPassages: [
      {
        ref: "Romans 12:1–2",
        role: "Epistle",
        theme: "Living Sacrifices & Renewed Minds",
        homileticPrompt:
          "Call believers to daily spiritual worship and transformation in ordinary vocations.",
      },
      {
        ref: "Ephesians 2:1–10",
        role: "Epistle",
        theme: "Saved by Grace Unto Good Works",
        homileticPrompt:
          "Balance sovereign salvation by grace alone with God's design for fruitful discipleship.",
      },
      {
        ref: "Matthew 6:25–34",
        role: "Gospel",
        theme: "Seek Ye First the Kingdom of God",
        homileticPrompt:
          "Address everyday anxiety with the Father's faithful provision in Ordinary Time.",
      },
      {
        ref: "Psalms 1:1–6",
        role: "Psalm",
        theme: "Planted by the Rivers of Water",
        homileticPrompt:
          "Portray steady, rooted spiritual maturity nurtured by daily meditation in Scripture.",
      },
    ],
  },
};

// Special feast-specific passage overrides for iconic Sundays/feasts
const FEAST_SPECIFIC_PASSAGES: Record<string, SuggestedPassage[]> = {
  "First Sunday of Advent": [
    {
      ref: "Romans 8:18–25",
      role: "Epistle",
      theme: "Hope — Creation Awaits the Manifestation of the Sons of God",
      homileticPrompt: "Candle of Hope: Frame Advent watchfulness around the certainty of coming glory.",
    },
    {
      ref: "Isaiah 55:6–11",
      role: "Old Testament",
      theme: "Seek the Lord While He May Be Found",
      homileticPrompt: "Begin the new liturgical year with repentance and renewed trust in God's Word.",
    },
    {
      ref: "Revelation 21:1–5",
      role: "Epistle",
      theme: "Behold, I Make All Things New",
      homileticPrompt: "Lift eyes to the New Jerusalem and the tabernacle of God with men.",
    },
    {
      ref: "Psalms 119:105–130",
      role: "Psalm",
      theme: "A Lamp Unto My Feet in Dark Times",
      homileticPrompt: "Let Scripture light the path of expectation through December.",
    },
  ],
  "Second Sunday of Advent": [
    {
      ref: "Romans 5:1–5",
      role: "Epistle",
      theme: "Peace With God Through Our Lord Jesus Christ",
      homileticPrompt: "Candle of Peace: Distinguish true reconciled peace with God from superficial calm.",
    },
    {
      ref: "Isaiah 55:1–7",
      role: "Old Testament",
      theme: "Abundant Pardon & Everlasting Covenant",
      homileticPrompt: "Proclaim the prophetic call to prepare the way of the Lord through repentance.",
    },
    {
      ref: "Philippians 4:4–9",
      role: "Epistle",
      theme: "The Peace of God Which Passeth All Understanding",
      homileticPrompt: "Teach believers to guard their hearts in anxious seasons with prayer and thanksgiving.",
    },
    {
      ref: "Psalms 23:1–6",
      role: "Psalm",
      theme: "Beside the Still Waters",
      homileticPrompt: "Rest in the coming Shepherd who restores weary souls.",
    },
  ],
  "Third Sunday of Advent (Gaudete)": [
    {
      ref: "Philippians 4:4–7",
      role: "Epistle",
      theme: "Rejoice in the Lord Alway — The Lord Is at Hand",
      homileticPrompt: "Gaudete (Joy) Sunday: Ground Christian joy not in circumstances, but in Christ's nearness.",
    },
    {
      ref: "John 1:6–14",
      role: "Gospel",
      theme: "John's Witness to the True Light",
      homileticPrompt: "Examine John the Baptist's humble joy as herald of the Light.",
    },
    {
      ref: "1 Peter 1:3–9",
      role: "Epistle",
      theme: "Joy Unspeakable and Full of Glory",
      homileticPrompt: "Show how faith in the unseen Savior produces resilient rejoicing.",
    },
    {
      ref: "Psalms 19:7–14",
      role: "Psalm",
      theme: "Statutes Rejoicing the Heart",
      homileticPrompt: "Celebrate the sweetness and gladness of God's promised Word.",
    },
  ],
  "Fourth Sunday of Advent": [
    {
      ref: "John 3:16–18",
      role: "Gospel",
      theme: "For God So Loved the World That He Gave His Only Begotten Son",
      homileticPrompt: "Candle of Love: Connect the manger directly to the Father's redeeming love.",
    },
    {
      ref: "1 John 4:7–16",
      role: "Epistle",
      theme: "Herein Is Love — God Sent His Son",
      homileticPrompt: "Show how the Incarnation is the supreme historical proof that God is love.",
    },
    {
      ref: "Romans 8:31–39",
      role: "Epistle",
      theme: "Inseparable Love in Christ Jesus",
      homileticPrompt: "Assure weary believers on the eve of Christmas that God is undeniably for us.",
    },
    {
      ref: "Hebrews 1:1–4",
      role: "Epistle",
      theme: "The Brightness of His Glory",
      homileticPrompt: "Prepare hearts to adore the Eternal Son entering history.",
    },
  ],
  "Christmas Eve": [
    {
      ref: "John 1:1–14",
      role: "Gospel",
      theme: "The Light Shineth in Darkness",
      homileticPrompt: "Candlelight meditation on the eternal Word taking flesh and dwelling among us.",
    },
    {
      ref: "Hebrews 1:1–4",
      role: "Epistle",
      theme: "God's Final Word Spoken in His Son",
      homileticPrompt: "Connect prophetic promise with the quiet majesty of the Nativity.",
    },
    {
      ref: "1 John 1:1–4",
      role: "Epistle",
      theme: "That Which We Have Seen and Handled of the Word of Life",
      homileticPrompt: "Emphasize the tangible reality of the Incarnation.",
    },
  ],
  "Christmas Day": [
    {
      ref: "John 1:1–14",
      role: "Gospel",
      theme: "And the Word Was Made Flesh",
      homileticPrompt: "Proclaim the glory as of the only begotten of the Father, full of grace and truth.",
    },
    {
      ref: "Hebrews 1:1–4",
      role: "Epistle",
      theme: "Appointed Heir of All Things",
      homileticPrompt: "Worship the Child in the manger as Creator, Sustainer, and Purger of sins.",
    },
    {
      ref: "Philippians 2:5–11",
      role: "Epistle",
      theme: "Made in the Likeness of Men",
      homileticPrompt: "Marvel at the condescension of the King of Glory.",
    },
  ],
  "Ash Wednesday": [
    {
      ref: "Psalms 51:1–17",
      role: "Psalm",
      theme: "Create in Me a Clean Heart, O God",
      homileticPrompt: "Open Lent with honest repentance and trust in God's abundant tender mercies.",
    },
    {
      ref: "2 Corinthians 5:17–21",
      role: "Epistle",
      theme: "Be Ye Reconciled to God",
      homileticPrompt: "Preach the great exchange: Christ made sin for us that we might be made righteousness.",
    },
    {
      ref: "Matthew 6:9–18",
      role: "Gospel",
      theme: "Secret Prayer & True Devotion",
      homileticPrompt: "Call the church away from performative religion toward sincere humility before the Father.",
    },
  ],
  "Palm Sunday": [
    {
      ref: "Philippians 2:5–11",
      role: "Epistle",
      theme: "The Humble King Entering Jerusalem",
      homileticPrompt: "Trace the paradoxical kingship of Christ from triumphal entry to Calvary's cross.",
    },
    {
      ref: "Isaiah 53:1–6",
      role: "Old Testament",
      theme: "Despised and Rejected of Men",
      homileticPrompt: "Prepare hearers for the swift turn from 'Hosanna' to the suffering of the Servant.",
    },
    {
      ref: "Hebrews 12:1–3",
      role: "Epistle",
      theme: "Looking Unto Jesus, Who Endured the Cross",
      homileticPrompt: "Fix the congregation's gaze on Christ's resolute joy set before Him.",
    },
  ],
  "Good Friday": [
    {
      ref: "Isaiah 53:3–11",
      role: "Old Testament",
      theme: "Wounded for Our Transgressions",
      homileticPrompt: "Walk slowly through the Gospel according to Isaiah at the foot of the cross.",
    },
    {
      ref: "Romans 5:6–11",
      role: "Epistle",
      theme: "While We Were Yet Sinners, Christ Died for Us",
      homileticPrompt: "Highlight God's commendation of His love at the exact hour of human helplessness.",
    },
    {
      ref: "1 Peter 2:21–25",
      role: "Epistle",
      theme: "By Whose Stripes Ye Were Healed",
      homileticPrompt: "Contemplate the sinless Lamb bearing our transgressions in His own body on the tree.",
    },
  ],
  "Resurrection Sunday (Easter)": [
    {
      ref: "1 Corinthians 15:1–26",
      role: "Epistle",
      theme: "Christ the Firstfruits — Death Swallowed Up in Victory",
      homileticPrompt: "Sound the resurrection trumpet: because Christ lives, our faith is vindicated and death is defeated.",
    },
    {
      ref: "Matthew 28:18–20",
      role: "Gospel",
      theme: "The Risen Lord's Authority & Presence",
      homileticPrompt: "Commission the church in the power of the empty tomb.",
    },
    {
      ref: "Romans 8:31–39",
      role: "Epistle",
      theme: "Christ That Died, Yea Rather, That Is Risen Again",
      homileticPrompt: "Connect the resurrection directly to Christ's ongoing heavenly intercession.",
    },
    {
      ref: "Revelation 1:17–18",
      role: "Epistle",
      theme: "I Am He That Liveth, and Was Dead",
      homileticPrompt: "Declare Christ's sovereign mastery over the keys of hell and of death.",
    },
  ],
  "Trinity Sunday": [
    {
      ref: "Matthew 28:18–20",
      role: "Gospel",
      theme: "Baptizing in the Name of the Father, Son, and Holy Ghost",
      homileticPrompt: "Unfold the singular Name shared by the Three Persons in the Great Commission.",
    },
    {
      ref: "Ephesians 1:3–14",
      role: "Epistle",
      theme: "Trinitarian Symphony of Redemption",
      homileticPrompt: "Trace the Father's election, the Son's redemption, and the Spirit's sealing.",
    },
    {
      ref: "Genesis 1:1–27",
      role: "Old Testament",
      theme: "Creator, Spirit, and Spoken Word",
      homileticPrompt: "Show the Triune God active together from the opening verses of Scripture.",
    },
  ],
  "Reformation Sunday": [
    {
      ref: "Romans 3:21–28",
      role: "Epistle",
      theme: "Justified by Faith Without the Deeds of the Law",
      homileticPrompt: "Reclaim Sola Fide and Sola Gratia from Paul's great manifesto.",
    },
    {
      ref: "Ephesians 2:8–10",
      role: "Epistle",
      theme: "By Grace Are Ye Saved Through Faith",
      homileticPrompt: "Preach salvation as the gift of God—not of works, lest any man should boast.",
    },
    {
      ref: "2 Timothy 3:14–17",
      role: "Epistle",
      theme: "All Scripture Is Given by Inspiration of God",
      homileticPrompt: "Uphold Sola Scriptura as the church's sufficient authority for doctrine and life.",
    },
  ],
  "All Saints' Day": [
    {
      ref: "Hebrews 11:1–12:2",
      role: "Epistle",
      theme: "So Great a Cloud of Witnesses",
      homileticPrompt: "Honor faithful believers who ran the race before us while fixing eyes on Jesus.",
    },
    {
      ref: "Revelation 21:1–7",
      role: "Epistle",
      theme: "God Shall Wipe Away All Tears",
      homileticPrompt: "Comfort the church militant with the triumph of the church triumphant.",
    },
    {
      ref: "Matthew 5:3–12",
      role: "Gospel",
      theme: "The Beatitudes — Character of the Citizens of Heaven",
      homileticPrompt: "Portray the kingdom blessings belonging to the saints in Christ.",
    },
  ],
  "Christ the King Sunday": [
    {
      ref: "Colossians 1:13–20",
      role: "Epistle",
      theme: "That in All Things He Might Have the Preeminence",
      homileticPrompt: "Crown the liturgical year by exalting Christ as Head of the Church and Lord of creation.",
    },
    {
      ref: "Revelation 1:4–8",
      role: "Epistle",
      theme: "The Prince of the Kings of the Earth",
      homileticPrompt: "Proclaim the Alpha and Omega who loved us and washed us from our sins in His own blood.",
    },
    {
      ref: "Philippians 2:9–11",
      role: "Epistle",
      theme: "Every Knee Should Bow & Every Tongue Confess",
      homileticPrompt: "Call hearers to glad allegiance to King Jesus before Advent begins anew.",
    },
  ],
};

/**
 * Formats a Date in local calendar YYYY-MM-DD without UTC timezone drift.
 */
export function formatDateIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Parses YYYY-MM-DD safely at local noon to avoid DST boundary shifts.
 */
export function parseDateIso(dateIso: string): Date {
  const [y, m, d] = dateIso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function diffDays(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86400000);
}

/**
 * Anonymous Gregorian Computus algorithm for Western Easter Sunday.
 */
export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=March, 4=April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

/**
 * First Sunday of Advent = 4th Sunday before Dec 25 (Sunday nearest Nov 30, i.e., Nov 27–Dec 3).
 */
export function getFirstSundayOfAdvent(year: number): Date {
  const christmas = new Date(year, 11, 25, 12, 0, 0, 0);
  const dow = christmas.getDay(); // 0=Sun..6=Sat
  const daysBackToFourthSunday = dow === 0 ? 7 : dow;
  const fourthSunday = addDays(christmas, -daysBackToFourthSunday);
  return addDays(fourthSunday, -21);
}

function getOrdinal(n: number): string {
  const words = [
    "",
    "First",
    "Second",
    "Third",
    "Fourth",
    "Fifth",
    "Sixth",
    "Seventh",
    "Eighth",
    "Ninth",
    "Tenth",
  ];
  if (n >= 1 && n < words.length) return words[n];
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}st`;
  if (mod10 === 2) return `${n}nd`;
  if (mod10 === 3) return `${n}rd`;
  return `${n}th`;
}

/**
 * Computes Revised Common Lectionary Year (A, B, or C) for a given calendar date.
 * Liturgical Year flips on First Sunday of Advent.
 */
export function getLectionaryYear(date: Date): "Year A" | "Year B" | "Year C" {
  const year = date.getFullYear();
  const advent1 = getFirstSundayOfAdvent(year);
  const liturgicalYearNumber = diffDays(date, advent1) >= 0 ? year + 1 : year;
  const rem = liturgicalYearNumber % 3;
  if (rem === 1) return "Year A";
  if (rem === 2) return "Year B";
  return "Year C";
}

/**
 * Returns full liturgical metadata, observance title, color, and curated KJV scripture suggestions
 * for any Gregorian calendar date.
 */
export function getLiturgicalDayInfo(inputDate: Date | string): LiturgicalDayInfo {
  const date = typeof inputDate === "string" ? parseDateIso(inputDate) : new Date(
    inputDate.getFullYear(),
    inputDate.getMonth(),
    inputDate.getDate(),
    12,
    0,
    0,
    0
  );
  const dateIso = formatDateIso(date);
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-indexed
  const day = date.getDate();
  const dow = date.getDay(); // 0=Sunday
  const isSunday = dow === 0;

  const easter = getEasterSunday(year);
  const ashWednesday = addDays(easter, -46);
  const palmSunday = addDays(easter, -7);
  const maundyThursday = addDays(easter, -3);
  const goodFriday = addDays(easter, -2);
  const holySaturday = addDays(easter, -1);
  const ascensionDay = addDays(easter, 39);
  const pentecost = addDays(easter, 49);
  const trinitySunday = addDays(easter, 56);
  const advent1 = getFirstSundayOfAdvent(year);
  const christTheKing = addDays(advent1, -7);
  const christmasEve = new Date(year, 11, 24, 12, 0, 0, 0);
  const christmasDay = new Date(year, 11, 25, 12, 0, 0, 0);
  const epiphanyDay = new Date(year, 0, 6, 12, 0, 0, 0);
  const transfigurationSunday = addDays(ashWednesday, -3);

  const lectionaryYear = getLectionaryYear(date);

  let seasonId: LiturgicalSeasonId = "ordinary";
  let observanceName = isSunday ? "Sunday in Ordinary Time" : "Weekday in Ordinary Time";
  let isMajorFeast = false;
  let colorOverride: LiturgicalColorName | undefined;
  let colorSwatchOverrideHex: string | undefined;

  // 1. Christmastide (Jan 1–5 and Dec 25–31)
  if ((month === 0 && day <= 5) || (month === 11 && day >= 25)) {
    seasonId = "christmas";
    if (month === 11 && day === 25) {
      observanceName = "Christmas Day";
      isMajorFeast = true;
    } else if (month === 0 && day === 1) {
      observanceName = "Holy Name of Jesus / New Year";
      isMajorFeast = true;
    } else if (isSunday) {
      const daysAfterXmas = month === 11 ? day - 25 : day + 6;
      observanceName =
        daysAfterXmas <= 7 ? "First Sunday after Christmas" : "Second Sunday after Christmas";
    } else {
      observanceName = "Day of Christmastide";
    }
  }
  // 2. Advent (Advent 1 through Dec 24)
  else if (diffDays(date, advent1) >= 0 && diffDays(date, christmasEve) <= 0) {
    seasonId = "advent";
    if (month === 11 && day === 24) {
      observanceName = "Christmas Eve";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (isSunday) {
      const weekNum = Math.floor(diffDays(date, advent1) / 7) + 1;
      if (weekNum === 1) {
        observanceName = "First Sunday of Advent";
        isMajorFeast = true;
      } else if (weekNum === 2) {
        observanceName = "Second Sunday of Advent";
      } else if (weekNum === 3) {
        observanceName = "Third Sunday of Advent (Gaudete)";
        colorOverride = "Rose";
        colorSwatchOverrideHex = "#BE185D";
      } else {
        observanceName = "Fourth Sunday of Advent";
      }
    } else {
      const weekNum = Math.floor(diffDays(date, advent1) / 7) + 1;
      observanceName = `Weekday of Advent ${weekNum}`;
    }
  }
  // 3. Epiphanytide (Jan 6 through Tuesday before Ash Wednesday)
  else if (diffDays(date, epiphanyDay) >= 0 && diffDays(date, ashWednesday) < 0) {
    seasonId = "epiphany";
    if (month === 0 && day === 6) {
      observanceName = "Epiphany of the Lord";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (diffDays(date, transfigurationSunday) === 0) {
      observanceName = "Transfiguration Sunday";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (isSunday) {
      const daysAfterEpiph = diffDays(date, epiphanyDay);
      const sundayNum = Math.floor((daysAfterEpiph - 1) / 7) + 1;
      if (sundayNum === 1) {
        observanceName = "Baptism of the Lord (1st Sunday after Epiphany)";
        colorOverride = "White";
        colorSwatchOverrideHex = "#B45309";
      } else {
        observanceName = `${getOrdinal(sundayNum)} Sunday after Epiphany`;
      }
    } else {
      observanceName = "Weekday after Epiphany";
    }
  }
  // 4. Lent (Ash Wednesday through Saturday before Palm Sunday)
  else if (diffDays(date, ashWednesday) >= 0 && diffDays(date, palmSunday) < 0) {
    seasonId = "lent";
    if (diffDays(date, ashWednesday) === 0) {
      observanceName = "Ash Wednesday";
      isMajorFeast = true;
    } else if (isSunday) {
      const firstLentSunday = addDays(ashWednesday, 4);
      const lentWeek = Math.floor(diffDays(date, firstLentSunday) / 7) + 1;
      observanceName = `${getOrdinal(lentWeek)} Sunday in Lent`;
      if (lentWeek === 4) {
        colorOverride = "Rose";
        colorSwatchOverrideHex = "#BE185D";
      }
    } else {
      observanceName = "Lenten Weekday";
    }
  }
  // 5. Holy Week (Palm Sunday through Holy Saturday)
  else if (diffDays(date, palmSunday) >= 0 && diffDays(date, holySaturday) <= 0) {
    seasonId = "holy_week";
    if (diffDays(date, palmSunday) === 0) {
      observanceName = "Palm Sunday";
      isMajorFeast = true;
    } else if (diffDays(date, maundyThursday) === 0) {
      observanceName = "Maundy Thursday";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (diffDays(date, goodFriday) === 0) {
      observanceName = "Good Friday";
      isMajorFeast = true;
    } else if (diffDays(date, holySaturday) === 0) {
      observanceName = "Holy Saturday / Easter Vigil";
    } else {
      observanceName = "Day of Holy Week";
    }
  }
  // 6. Eastertide (Easter Sunday through day before Pentecost)
  else if (diffDays(date, easter) >= 0 && diffDays(date, pentecost) < 0) {
    seasonId = "easter";
    if (diffDays(date, easter) === 0) {
      observanceName = "Resurrection Sunday (Easter)";
      isMajorFeast = true;
    } else if (diffDays(date, ascensionDay) === 0) {
      observanceName = "Ascension Day";
      isMajorFeast = true;
    } else if (isSunday) {
      const easterWeek = Math.floor(diffDays(date, easter) / 7) + 1;
      if (easterWeek === 4) {
        observanceName = "Fourth Sunday of Easter (Good Shepherd)";
      } else {
        observanceName = `${getOrdinal(easterWeek)} Sunday of Easter`;
      }
    } else {
      observanceName = "Weekday of Eastertide";
    }
  }
  // 7. Day of Pentecost
  else if (diffDays(date, pentecost) === 0) {
    seasonId = "pentecost";
    observanceName = "Day of Pentecost";
    isMajorFeast = true;
  }
  // 8. Ordinary Time / Sundays after Pentecost
  else {
    seasonId = "ordinary";
    if (diffDays(date, trinitySunday) === 0) {
      observanceName = "Trinity Sunday";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (diffDays(date, christTheKing) === 0) {
      observanceName = "Christ the King Sunday";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (month === 10 && day === 1) {
      observanceName = "All Saints' Day";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (isSunday && month === 9 && day >= 25 && day <= 31) {
      observanceName = "Reformation Sunday";
      isMajorFeast = true;
      colorOverride = "Red";
      colorSwatchOverrideHex = "#B91C1C";
    } else if (isSunday && month === 10 && day >= 1 && day <= 7) {
      observanceName = "All Saints' Sunday";
      isMajorFeast = true;
      colorOverride = "White";
      colorSwatchOverrideHex = "#B45309";
    } else if (isSunday) {
      const weeksAfterPentecost = Math.floor(diffDays(date, pentecost) / 7);
      observanceName = `${getOrdinal(weeksAfterPentecost)} Sunday after Pentecost`;
    } else {
      observanceName = "Weekday in Ordinary Time";
    }
  }

  const season = LITURGICAL_SEASONS[seasonId];
  const passages =
    FEAST_SPECIFIC_PASSAGES[observanceName] ||
    (observanceName === "All Saints' Sunday" ? FEAST_SPECIFIC_PASSAGES["All Saints' Day"] : undefined) ||
    season.defaultPassages;

  return {
    dateIso,
    date,
    season,
    observanceName,
    isSunday,
    isMajorFeast,
    lectionaryYear,
    colorOverride,
    colorSwatchOverrideHex,
    passages,
  };
}

/**
 * Generates the 42-day grid (6 rows × 7 columns, Sunday–Saturday) for a given month.
 */
export function getMonthCalendarGrid(year: number, monthIndex: number): {
  dayInfo: LiturgicalDayInfo;
  inCurrentMonth: boolean;
}[] {
  const firstOfMonth = new Date(year, monthIndex, 1, 12, 0, 0, 0);
  const startOffset = firstOfMonth.getDay(); // 0=Sun..6=Sat
  const gridStart = addDays(firstOfMonth, -startOffset);

  const cells: { dayInfo: LiturgicalDayInfo; inCurrentMonth: boolean }[] = [];
  for (let i = 0; i < 42; i++) {
    const d = addDays(gridStart, i);
    cells.push({
      dayInfo: getLiturgicalDayInfo(d),
      inCurrentMonth: d.getMonth() === monthIndex,
    });
  }
  return cells;
}

/**
 * Returns the next N upcoming Sundays and major liturgical feasts starting from `fromDate`.
 */
export function getUpcomingLiturgicalDates(
  fromDate: Date,
  count: number = 18
): LiturgicalDayInfo[] {
  const results: LiturgicalDayInfo[] = [];
  let cursor = new Date(
    fromDate.getFullYear(),
    fromDate.getMonth(),
    fromDate.getDate(),
    12,
    0,
    0,
    0
  );

  for (let i = 0; i < 365 && results.length < count; i++) {
    const info = getLiturgicalDayInfo(cursor);
    if (info.isSunday || info.isMajorFeast) {
      results.push(info);
    }
    cursor = addDays(cursor, 1);
  }
  return results;
}

/**
 * Returns chronological season spans for a given calendar year.
 */
export function getLiturgicalYearSpans(year: number): LiturgicalSeasonSpan[] {
  const easter = getEasterSunday(year);
  const ashWednesday = addDays(easter, -46);
  const palmSunday = addDays(easter, -7);
  const holySaturday = addDays(easter, -1);
  const pentecost = addDays(easter, 49);
  const advent1 = getFirstSundayOfAdvent(year);
  const christTheKing = addDays(advent1, -7);

  return [
    {
      season: LITURGICAL_SEASONS.christmas,
      startDateIso: `${year}-01-01`,
      endDateIso: `${year}-01-05`,
      label: "Christmastide (cont.)",
    },
    {
      season: LITURGICAL_SEASONS.epiphany,
      startDateIso: `${year}-01-06`,
      endDateIso: formatDateIso(addDays(ashWednesday, -1)),
      label: "Epiphanytide",
    },
    {
      season: LITURGICAL_SEASONS.lent,
      startDateIso: formatDateIso(ashWednesday),
      endDateIso: formatDateIso(addDays(palmSunday, -1)),
      label: "Lent (40 Days)",
    },
    {
      season: LITURGICAL_SEASONS.holy_week,
      startDateIso: formatDateIso(palmSunday),
      endDateIso: formatDateIso(holySaturday),
      label: "Holy Week & Triduum",
    },
    {
      season: LITURGICAL_SEASONS.easter,
      startDateIso: formatDateIso(easter),
      endDateIso: formatDateIso(addDays(pentecost, -1)),
      label: "Eastertide (50 Days)",
    },
    {
      season: LITURGICAL_SEASONS.pentecost,
      startDateIso: formatDateIso(pentecost),
      endDateIso: formatDateIso(pentecost),
      label: "Day of Pentecost",
    },
    {
      season: LITURGICAL_SEASONS.ordinary,
      startDateIso: formatDateIso(addDays(pentecost, 1)),
      endDateIso: formatDateIso(addDays(advent1, -1)),
      label: `Ordinary Time (through Christ the King · ${formatDateIso(christTheKing)})`,
    },
    {
      season: LITURGICAL_SEASONS.advent,
      startDateIso: formatDateIso(advent1),
      endDateIso: `${year}-12-24`,
      label: "Advent (New Liturgical Year)",
    },
    {
      season: LITURGICAL_SEASONS.christmas,
      startDateIso: `${year}-12-25`,
      endDateIso: `${year}-12-31`,
      label: "Christmastide",
    },
  ];
}

/**
 * Looks up a clean KJV preview snippet from INITIAL_KJV_VERSES for a passage reference
 * like "Romans 8:18–25" or "John 1:14" so we can insert real KJV text into manuscripts.
 */
export function lookupKjvSnippetForRef(ref: string): string {
  const match = ref
    .trim()
    .match(/^([1-3]?\s?[A-Za-z]+)\s+(\d+):(\d+)(?:[–-](\d+))?/);
  if (!match) {
    return `Scripture reading from ${ref} (KJV).`;
  }
  const book = match[1].trim().toLowerCase();
  const chapter = Number(match[2]);
  const startVerse = Number(match[3]);
  const endVerse = match[4] ? Number(match[4]) : startVerse;

  const matchingVerses = INITIAL_KJV_VERSES.filter(
    (v) =>
      v.book.toLowerCase() === book &&
      v.chapter === chapter &&
      v.verse >= startVerse &&
      v.verse <= Math.min(endVerse, startVerse + 3)
  );

  if (matchingVerses.length > 0) {
    return matchingVerses.map((v) => v.text).join(" ");
  }

  // Fallback to first verse of that chapter in local corpus if exact verse isn't seeded
  const chapterFallback = INITIAL_KJV_VERSES.find(
    (v) => v.book.toLowerCase() === book && v.chapter === chapter
  );
  if (chapterFallback) {
    return chapterFallback.text;
  }

  return `Scripture reading from ${ref} (KJV).`;
}
