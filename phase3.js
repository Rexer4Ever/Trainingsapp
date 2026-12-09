window.PHASE3_SPLITS = {
  p3_tag1: {
    title: "Phase 3 – Tag 1 – Beine / Bauch",
    exercises: [
      {
        id: "p3_deadlift",
        muscle: "Beinbeuger / Po",
        name: "Kreuzheben",
        intensity: "70-90%",
        restSec: 180,
        restLabel: "03:00",
        w1: { label: "10-8-6-3", pyramid: ["10 Wdh.", "8 Wdh.", "6 Wdh.", "3 Wdh."] },
        w2: { label: "3-6-8-10", pyramid: ["3 Wdh.", "6 Wdh.", "8 Wdh.", "10 Wdh."] },
        w3: { label: "10-8-6-3", pyramid: ["10 Wdh.", "8 Wdh.", "6 Wdh.", "3 Wdh."] },
        w4: { label: "3-6-8-10", pyramid: ["3 Wdh.", "6 Wdh.", "8 Wdh.", "10 Wdh."] }
      },
      {
        id: "p3_legpress",
        muscle: "Beinstrecker",
        name: "Beinpresse",
        intensity: "50-80%",
        restSec: 120,
        restLabel: "02:00",
        w1: { label: "20-15-12-10-6", pyramid: ["20 Wdh.", "15 Wdh.", "12 Wdh.", "10 Wdh.", "6 Wdh."] },
        w2: { label: "6-10-12-15-20", pyramid: ["6 Wdh.", "10 Wdh.", "12 Wdh.", "15 Wdh.", "20 Wdh."] },
        w3: { label: "20-15-12-10-6", pyramid: ["20 Wdh.", "15 Wdh.", "12 Wdh.", "10 Wdh.", "6 Wdh."] },
        w4: { label: "6-10-12-15-20", pyramid: ["6 Wdh.", "10 Wdh.", "12 Wdh.", "15 Wdh.", "20 Wdh."] }
      },
      { id: "p3_legext", muscle: "Beinstrecker", name: "Beinstrecker Gerät", intensity: "60%", restSec: 90, restLabel: "01:30", w1: { sets: 1, reps: "15" }, w2: { sets: 2, reps: "15" }, w3: { sets: 3, reps: "15" }, w4: { sets: 4, reps: "15" } },
      { id: "p3_swissball", muscle: "Beinbeuger", name: "Swiss Ball Ham Curls", intensity: "Körpergewicht", restSec: 90, restLabel: "01:30", w1: { sets: 2, reps: "12" }, w2: { sets: 3, reps: "12" }, w3: { sets: 4, reps: "12" }, w4: { sets: 5, reps: "12" } },
      { id: "p3_calves", muscle: "Waden", name: "Wadenheben stehend", intensity: "75%", restSec: 120, restLabel: "02:00", w1: { sets: 3, reps: "8" }, w2: { sets: 4, reps: "8" }, w3: { sets: 5, reps: "8" }, w4: { sets: 6, reps: "8" } },
      { id: "p3_twisted", muscle: "Schräger Bauch", name: "Twisted Crunch", intensity: "Körpergewicht", restSec: 60, restLabel: "01:00", w1: { sets: 3, reps: "Max" }, w2: { sets: 4, reps: "Max" }, w3: { sets: 5, reps: "Max" }, w4: { sets: 5, reps: "Max" } },
      { id: "p3_rollouts", muscle: "Gerader Bauch", name: "Roll Outs", intensity: "Körpergewicht", restSec: 120, restLabel: "02:00", w1: { sets: 2, reps: "12" }, w2: { sets: 3, reps: "12" }, w3: { sets: 4, reps: "12" }, w4: { sets: 4, reps: "12" } }
    ]
  },
  p3_tag2: {
    title: "Phase 3 – Tag 2 – Brust",
    exercises: [
      {
        id: "p3_bench",
        muscle: "Brust",
        name: "Bankdrücken",
        intensity: "70-90%",
        restSec: 180,
        restLabel: "03:00",
        w1: { label: "10-8-6-3", pyramid: ["10 Wdh.", "8 Wdh.", "6 Wdh.", "3 Wdh."] },
        w2: { label: "3-6-8-10", pyramid: ["3 Wdh.", "6 Wdh.", "8 Wdh.", "10 Wdh."] },
        w3: { label: "10-8-6-3", pyramid: ["10 Wdh.", "8 Wdh.", "6 Wdh.", "3 Wdh."] },
        w4: { label: "3-6-8-10", pyramid: ["3 Wdh.", "6 Wdh.", "8 Wdh.", "10 Wdh."] }
      },
      { id: "p3_incline", muscle: "Obere Brust", name: "Incline Press", intensity: "75%", restSec: 150, restLabel: "02:30", w1: { sets: 4, reps: "8" }, w2: { sets: 4, reps: "8" }, w3: { sets: 4, reps: "8", plusKg: "+ Kg" }, w4: { sets: 4, reps: "8" } },
      { id: "p3_dips", muscle: "Untere Brust", name: "Dips", intensity: "65%", restSec: 120, restLabel: "02:00", w1: { sets: 3, reps: "12" }, w2: { sets: 3, reps: "13" }, w3: { sets: 3, reps: "14" }, w4: { sets: 3, reps: "15" } },
      { id: "p3_flys", muscle: "Brust", name: "Fliegende am Kabelzug", intensity: "65%", restSec: 90, restLabel: "01:30", w1: { sets: 1, reps: "12" }, w2: { sets: 2, reps: "12" }, w3: { sets: 3, reps: "12" }, w4: { sets: 4, reps: "12" } }
    ]
  },
  p3_tag3: {
    title: "Phase 3 – Tag 3 – Rücken",
    exercises: [
      {
        id: "p3_lat",
        muscle: "Rücken",
        name: "Latzug",
        intensity: "50-80%",
        restSec: 180,
        restLabel: "03:00",
        w1: { label: "20-15-12-10-6", pyramid: ["20 Wdh.", "15 Wdh.", "12 Wdh.", "10 Wdh.", "6 Wdh."] },
        w2: { label: "6-10-12-15-20", pyramid: ["6 Wdh.", "10 Wdh.", "12 Wdh.", "15 Wdh.", "20 Wdh."] },
        w3: { label: "20-15-12-10-6", pyramid: ["20 Wdh.", "15 Wdh.", "12 Wdh.", "10 Wdh.", "6 Wdh."] },
        w4: { label: "6-10-12-15-20", pyramid: ["6 Wdh.", "10 Wdh.", "12 Wdh.", "15 Wdh.", "20 Wdh."] }
      },
      { id: "p3_bbrow", muscle: "Rücken", name: "Langhantelrudern im Untergriff", intensity: "75%", restSec: 150, restLabel: "02:30", w1: { sets: 3, reps: "8" }, w2: { sets: 3, reps: "8" }, w3: { sets: 3, reps: "8", plusKg: "+ Kg" }, w4: { sets: 3, reps: "8" } },
      { id: "p3_highrow", muscle: "Rücken", name: "High Row am Kabelzug", intensity: "70%", restSec: 120, restLabel: "02:00", w1: { sets: 3, reps: "10" }, w2: { sets: 3, reps: "10" }, w3: { sets: 3, reps: "10", plusKg: "+ Kg" }, w4: { sets: 4, reps: "10" } },
      { id: "p3_pullover", muscle: "Rücken", name: "Überzüge am Kabelzug kniend", intensity: "60%", restSec: 90, restLabel: "01:30", w1: { sets: 2, reps: "15" }, w2: { sets: 2, reps: "15" }, w3: { sets: 2, reps: "20" }, w4: { sets: 2, reps: "20" } }
    ]
  },
  p3_tag4: {
    title: "Phase 3 – Tag 4 – Schultern",
    exercises: [
      {
        id: "p3_ohp",
        muscle: "Schulter Komplett",
        name: "Frontdrücken",
        intensity: "70-90%",
        restSec: 180,
        restLabel: "03:00",
        w1: { label: "10-8-6-3", pyramid: ["10 Wdh.", "8 Wdh.", "6 Wdh.", "3 Wdh."] },
        w2: { label: "3-6-8-10", pyramid: ["3 Wdh.", "6 Wdh.", "8 Wdh.", "10 Wdh."] },
        w3: { label: "10-8-6-3", pyramid: ["10 Wdh.", "8 Wdh.", "6 Wdh.", "3 Wdh."] },
        w4: { label: "3-6-8-10", pyramid: ["3 Wdh.", "6 Wdh.", "8 Wdh.", "10 Wdh."] }
      },
      { id: "p3_revfly", muscle: "Hintere Schulter", name: "Reverse Butterfly am Kabelzug", intensity: "65%", restSec: 120, restLabel: "02:00", w1: { sets: 2, reps: "12" }, w2: { sets: 3, reps: "12" }, w3: { sets: 4, reps: "12" }, w4: { sets: 5, reps: "12" } },
      { id: "p3_latraise", muscle: "Mittlere Schulter", name: "Seitheben", intensity: "70%", restSec: 120, restLabel: "02:00", w1: { sets: 3, reps: "10" }, w2: { sets: 3, reps: "10" }, w3: { sets: 3, reps: "10", plusKg: "+ Kg" }, w4: { sets: 4, reps: "10" } },
      { id: "p3_facepulls", muscle: "Schulter komplett", name: "Facepulls", intensity: "60%", restSec: 120, restLabel: "02:00", w1: { sets: 2, reps: "15" }, w2: { sets: 3, reps: "15" }, w3: { sets: 4, reps: "15" }, w4: { sets: 5, reps: "15" } },
      { id: "p3_scapula", muscle: "Trapezius / Rhomboiden", name: "Scapula Pull Through", intensity: "60%", restSec: 60, restLabel: "01:00 zwischen den Seiten", w1: { sets: 2, reps: "15" }, w2: { sets: 2, reps: "15" }, w3: { sets: 3, reps: "15" }, w4: { sets: 3, reps: "15" } },
      { id: "p3_shrugs", muscle: "Trapezius", name: "Shrugs", intensity: "60%", restSec: 90, restLabel: "01:30", w1: { sets: 2, reps: "15" }, w2: { sets: 2, reps: "15" }, w3: { sets: 2, reps: "20" }, w4: { sets: 3, reps: "20" } }
    ]
  },
  p3_tag5: {
    title: "Phase 3 – Tag 5 – Arme / Bauch",
    exercises: [
      { id: "p3_superset_bi", muscle: "Bizeps (Supersatz)", name: "Bizepscurls am Kabelzug mit Stange (im Supersatz mit Triceps)", intensity: "70%", restSec: 0, restLabel: "So lange der Triceps trainiert wird", w1: { sets: 3, reps: "10" }, w2: { sets: 3, reps: "10" }, w3: { sets: 4, reps: "10" }, w4: { sets: 4, reps: "10" } },
      { id: "p3_superset_tri", muscle: "Triceps (Supersatz)", name: "Kabeldrücken mit Stange (Im Supersatz mit Bizeps)", intensity: "70%", restSec: 0, restLabel: "So lange der Bizeps trainiert wird", w1: { sets: 3, reps: "10" }, w2: { sets: 3, reps: "10" }, w3: { sets: 4, reps: "10" }, w4: { sets: 4, reps: "10" } },
      {
        id: "p3_21s",
        muscle: "Bizeps",
        name: "21er mit SZ-Stange – 2 Sätze (á 3x7 ohne Pause)",
        intensity: "55%",
        restSec: 120,
        restLabel: "02:00",
        w1: { sets: 2, reps: "7 halbe unten / 7 ganze / 7 halbe oben" },
        w2: { sets: 2, reps: "7 halbe unten / 7 ganze / 7 halbe oben" },
        w3: { sets: 2, reps: "7 halbe unten / 7 ganze / 7 halbe oben" },
        w4: { sets: 2, reps: "7 halbe unten / 7 ganze / 7 halbe oben" }
      },
      { id: "p3_frenchpress", muscle: "Triceps", name: "French Press mit Kurzhanteln, Teilwiederholungen (Arme nicht ganz ausstrecken)", intensity: "60%", restSec: 120, restLabel: "02:00", w1: { sets: 2, reps: "15" }, w2: { sets: 2, reps: "15" }, w3: { sets: 2, reps: "20" }, w4: { sets: 2, reps: "20" } },
      { id: "p3_legraises", muscle: "Bauch", name: "Beinheben im Liegen", intensity: "Körpergewicht", restSec: 90, restLabel: "01:30", w1: { sets: 2, reps: "15" }, w2: { sets: 2, reps: "15" }, w3: { sets: 3, reps: "15" }, w4: { sets: 3, reps: "15" } }
    ]
  }
};

window.PHASE3_SCHEDULE = {
  weekOffset: 8,
  ektomorph: {
    label: "Ektomorph",
    weeks: {
      1: [
        { day: 1, split: "tag1", train: "Beine / Bauch", cardio: "", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 2, split: "tag2", train: "Brust", cardio: "HIIT 8 Minuten", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 3, split: "tag3", train: "Rücken", cardio: "", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 4, split: "cardio", train: "", cardio: "LISS 30 Minuten", diet: "Ladetag", carbsEvening: "Ja" },
        { day: 5, split: "tag4", train: "Schulter / Nacken", cardio: "", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 6, split: "tag5", train: "Arme", cardio: "", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 7, split: "cardio", train: "", cardio: "LISS 30 Minuten", diet: "Lowcarb", carbsEvening: "Ja" }
      ],
      2: [
        { day: 1, split: "tag1", train: "Beine / Bauch", cardio: "", diet: "Ladetag", carbsEvening: "Ja" },
        { day: 2, split: "tag2", train: "Brust", cardio: "HIIT 8 Minuten", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 3, split: "tag3", train: "Rücken", cardio: "", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 4, split: "cardio", train: "", cardio: "LISS 30 Minuten", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 5, split: "tag4", train: "Schulter / Nacken", cardio: "", diet: "Ladetag", carbsEvening: "Ja" },
        { day: 6, split: "tag5", train: "Arme", cardio: "", diet: "Lowcarb", carbsEvening: "Ja" },
        { day: 7, split: "cardio", train: "", cardio: "LISS 30 Minuten", diet: "Lowcarb", carbsEvening: "Ja" }
      ],
      3: [
        { day: 1, split: "tag1", train: "Beine / Bauch", cardio: "", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 2, split: "tag2", train: "Brust", cardio: "HIIT 10 Minuten", diet: "Ladetag", carbsEvening: "Ja" },
        { day: 3, split: "tag3", train: "Rücken", cardio: "", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 4, split: "cardio", train: "", cardio: "LISS 45 Minuten", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 5, split: "tag4", train: "Schulter / Nacken", cardio: "Tabata", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 6, split: "tag5", train: "Arme", cardio: "", diet: "Ladetag", carbsEvening: "Ja" },
        { day: 7, split: "cardio", train: "", cardio: "LISS 45 Minuten", diet: "Lowcarb", carbsEvening: "Nein" }
      ],
      4: [
        { day: 1, split: "tag1", train: "Beine / Bauch", cardio: "", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 2, split: "tag2", train: "Brust", cardio: "HIIT 12 Minuten", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 3, split: "tag3", train: "Rücken", cardio: "", diet: "Ladetag", carbsEvening: "Ja" },
        { day: 4, split: "cardio", train: "", cardio: "LISS 45 Minuten", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 5, split: "tag4", train: "Schulter / Nacken", cardio: "Tabata", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 6, split: "tag5", train: "Arme", cardio: "", diet: "Lowcarb", carbsEvening: "Nein" },
        { day: 7, split: "cardio", train: "", cardio: "LISS 45 Minuten
