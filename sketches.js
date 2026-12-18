/* ============================================================
   A F Art - Online Sketch Store
   Daily Sketch Data
   ------------------------------------------------------------
   HOW TO ADD A NEW SKETCH EACH DAY:
   1. Copy your sketch image into this SAME root folder
      (e.g. realistic-pencil-eye-sketch.jpg)
   2. Add one new object to the sketches array below
   3. Run  powershell -File _gen-sketch-pages.ps1
      to generate the static sketch-N.html share page
      (THIS page carries the correct photo for WhatsApp /
      Facebook previews - without it, shared links show the
      wrong photo)
   4. Commit & push to GitHub

   The new sketch automatically appears on Home, Gallery,
   Shop and Sketch Details pages. No HTML edits needed.
   ============================================================ */

const sketches = [
    {
        id: 1,
        title: "Realistic Eye Sketch",
        description: "A5 size hand-drawn hyper-detailed pencil study of a single eye - rich tonal depth, crisp highlights and lifelike shading on premium paper. Unframed original, ideal for gifting and home decor.",
        image: "realistic-pencil-eye-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 2,
        title: "Chhatrapati Shivaji Maharaj Sketch",
        description: "A5 size detailed pencil portrait of Chhatrapati Shivaji Maharaj - the great warrior king captured with strength, dignity and fine graphite shading. Unframed original on premium paper.",
        image: "chhatrapati-shivaji-maharaj-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 3,
        title: "Iron Man Sketch",
        description: "A5 size striking pencil sketch of Iron Man in crisp graphite - bold armour detail, clean line work and heroic finish. Unframed original, perfect for Marvel fans and room decor.",
        image: "iron-man-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 4,
        title: "Captain Jack Sparrow Sketch",
        description: "A5 size warm-toned charcoal portrait of Captain Jack Sparrow - deep shadows, expressive eyes and iconic pirate character detailing. Unframed original on premium paper.",
        image: "captain-jack-sparrow-charcoal-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: false
    },
    {
        id: 5,
        title: "Ganpati Sketch",
        description: "A5 size beautifully hand-drawn Lord Ganesha (Ganpati) sketch in warm graphite and charcoal tones - spiritual, detailed and one-of-a-kind. Unframed original, ideal for pooja room and gifting.",
        image: "ganpati-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 6,
        title: "Shri Krishna Sketch",
        description: "A5 size divine hand-drawn pencil portrait of Shri Krishna - serene expression, delicate shading and devotional detailing on premium paper. Unframed original, perfect for home temple and gifting.",
        image: "shri-krishna-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 7,
        title: "Dr. Sarvepalli Radhakrishnan Sketch - Teachers Day Special",
        description: "A5 size tribute hand-drawn pencil portrait of Dr. Sarvepalli Radhakrishnan - India's great philosopher, teacher and former President, in whose honour Teachers Day is celebrated on 5th September. Fine graphite shading on premium paper. Unframed original, perfect Teachers Day gift for teachers and school decor.",
        image: "dr-sarvepalli-radhakrishnan-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-05",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 8,
        title: "Spiderman Sketch",
        description: "A5 size dynamic pencil sketch of Spiderman - bold web-suit detailing, action pose and crisp comic-style shading. Unframed original, best for kids room decor and Marvel lovers.",
        image: "spiderman-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-09",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 9,
        title: "Deadpool & Wolverine Sketch",
        description: "A5 size hand-drawn pencil sketch of Marvel's most iconic duo - Deadpool and Wolverine. Bold graphite detailing, expressive faces and sharp comic-style shading bring both characters to life on premium paper. Unframed original, perfect for Marvel fans and room decor.",
        image: "deadpool-and-wolverine-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-13",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 10,
        title: "Mother and Daughter Sketch (Sold)",
        description: "A5 size heart-warming hand-drawn pencil sketch of a mother and daughter - soft graphite shading, gentle expressions and fine detailing beautifully capture the special bond between them on premium paper. Unframed original, perfect for gifting to your mother or as a treasured family keepsake.",
        image: "mother and daughter.jpeg",
        price: 5000,
        size: "A5",
        category: "Family",
        date: "2026-09-14",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 11,
        title: "Ma Durga Sketch",
        description: "A5 size divine hand-drawn pencil sketch of Maa Durga - the goddess of power and protection, captured with serene strength, intricate detailing and fine graphite shading on premium paper. Unframed original, perfect for pooja room, gifting and festive decor.",
        image: "Ma Durga.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-17",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 12,
        title: "Sir Mokshagundam Visvesvaraya Sketch - Engineers Day Special",
        description: "A5 size tribute hand-drawn pencil portrait of Sir Mokshagundam Visvesvaraya - India's legendary civil engineer and Bharat Ratna awardee, in whose honour Engineers Day is celebrated on 15th September. Fine graphite shading on premium paper. Unframed original, perfect for engineers, teachers and office decor.",
        image: "Sir Mokshagundam Visvesvaraya.jpeg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-09-15",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 13,
        title: "Cat Sketch",
        description: "A5 size adorable hand-drawn pencil sketch of a cute tabby kitten - big expressive eyes, soft fur texture and detailed cross-hatched shading bring this playful pet portrait to life on premium paper. Unframed original, perfect for pet lovers, kids room decor and gifting.",
        image: "cat.jpeg",
        price: 5000,
        size: "A5",
        category: "Pet",
        date: "2026-09-21",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 14,
        title: "Countryside Cottage Sketch",
        description: "A5 size serene hand-drawn pencil sketch of a countryside cottage scene - a charming tiled-roof house beside a stone footbridge over a gentle stream, framed by tall pines and soft rural greenery. Rich graphite tones and fine cross-hatched detailing on premium paper. Unframed original, perfect for nature lovers and rustic home decor.",
        image: "countryside-cottage-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Landscape",
        date: "2026-10-11",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 15,
        title: "Apple and Mirror Sketch",
        description: "A5 size creative hand-drawn pencil sketch of a bitten apple beside a round mirror - the mirror reflects a perfect whole apple while the real one shows a bite, a thoughtful play of reality and reflection. Fine graphite shading and realistic texture on premium paper. Unframed original, perfect for art lovers, gifting and modern decor.",
        image: "apple-and-mirror-pencil-sketch.jpg",
        price: 5000,
        size: "A5",
        category: "Still Life",
        date: "2026-10-11",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 16,
        title: "Realistic Eye Sketch (Framed)",
        description: "A5 size hyper-detailed pencil eye study in premium brown-gold frame with glass - rich tonal depth, crisp highlights and lifelike shading. Framed original, ready to hang, ideal for gifting and home decor.",
        image: "realistic-eye-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 17,
        title: "Chhatrapati Shivaji Maharaj Sketch (Framed)",
        description: "A5 size detailed pencil portrait of Chhatrapati Shivaji Maharaj side profile in premium brown-gold frame with glass - strength, dignity and fine graphite shading. Framed original, ready to hang.",
        image: "chhatrapati-shivaji-maharaj-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 18,
        title: "Iron Man Sketch (Framed)",
        description: "A5 size striking Iron Man pencil sketch in premium brown-gold frame with glass - bold armour detail and heroic finish. Framed original, perfect for Marvel fans and room decor.",
        image: "iron-man-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 19,
        title: "Captain Jack Sparrow Sketch (Framed)",
        description: "A5 size warm-toned charcoal portrait of Captain Jack Sparrow in premium brown-gold frame with glass - deep shadows and iconic pirate detailing. Framed original, ready to hang.",
        image: "captain-jack-sparrow-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: false
    },
    {
        id: 20,
        title: "Ganpati Sketch (Framed)",
        description: "A5 size beautifully hand-drawn Lord Ganesha in premium brown-gold frame with glass - spiritual, detailed and one-of-a-kind. Framed original, ideal for pooja room and gifting.",
        image: "ganpati-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 21,
        title: "Shri Krishna Sketch (Framed)",
        description: "A5 size divine Shri Krishna with flute in premium brown-gold frame with glass - serene expression and devotional detailing. Framed original, perfect for home temple and gifting.",
        image: "shri-krishna-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 22,
        title: "Dr. Sarvepalli Radhakrishnan Sketch (Framed)",
        description: "A5 size tribute portrait of Dr. Sarvepalli Radhakrishnan in premium brown-gold frame with glass - fine graphite shading. Framed original, perfect Teachers Day gift and school decor.",
        image: "dr-sarvepalli-radhakrishnan-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 23,
        title: "Spiderman Sketch (Framed)",
        description: "A5 size dynamic Spiderman mask pencil sketch in premium brown-gold frame with glass - bold web detailing and comic-style shading. Framed original, best for kids room and Marvel lovers.",
        image: "spiderman-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 24,
        title: "Deadpool & Wolverine Sketch (Framed)",
        description: "A5 size Deadpool and Wolverine pencil sketch in premium brown-gold frame with glass - bold detailing and sharp comic-style shading. Framed original, perfect for Marvel fans.",
        image: "deadpool-and-wolverine-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 25,
        title: "Sir Mokshagundam Visvesvaraya Sketch (Framed)",
        description: "A5 size tribute portrait of Sir Mokshagundam Visvesvaraya in premium brown-gold frame with glass - fine graphite shading. Framed original, perfect for engineers and office decor.",
        image: "sir-m-visvesvaraya-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 26,
        title: "Countryside Cottage Sketch (Framed)",
        description: "A5 size serene countryside cottage scene in premium brown-gold frame with glass - tiled-roof house, stone bridge and pine trees in rich graphite tones. Framed original for nature lovers.",
        image: "countryside-cottage-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Landscape",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 27,
        title: "Apple and Mirror Sketch (Framed)",
        description: "A5 size creative bitten apple and mirror sketch in premium brown-gold frame with glass - thoughtful play of reality and reflection. Framed original for art lovers and modern decor.",
        image: "apple-and-mirror-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Still Life",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 28,
        title: "Ma Durga Sketch (Framed)",
        description: "A5 size divine Maa Durga portrait in premium brown-gold frame with glass - serene strength and intricate graphite detailing. Framed original for pooja room and festive decor.",
        image: "ma-durga-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 29,
        title: "Mother with Daughter Sketch (Framed)",
        description: "A5 size heart-warming mother walking with school daughter in premium brown-gold frame with glass - soft graphite shading capturing their special bond. Framed original, perfect family gift.",
        image: "mother-with-daughter-sketch-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Family",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 30,
        title: "Nana Patekar Sketch (Framed)",
        description: "A5 size realistic pencil portrait of Nana Patekar in premium brown-gold frame with glass - expressive eyes with round glasses, beard texture and lifelike shading. Framed original, perfect for Marathi cinema fans and gifting.",
        image: "chhatrapati-shivaji-maharaj-seated-10x12-framed.jpg",
        price: 5000,
        size: "A5",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },
    {
        id: 31,
        title: "Chhatrapati Shivaji Maharaj Seated Sketch (Framed 10x12)",
        description: "10x12 inch majestic seated Chhatrapati Shivaji Maharaj charcoal sketch in premium brown-gold frame with glass - only framed piece in this large size. Framed original, ready to hang, perfect for hall and office.",
        image: "nana-patekar-sketch.jpg",
        price: 5000,
        size: "10x12",
        category: "Portrait",
        date: "2026-10-19",
        type: "Original",
        available: true,
        featured: true
    },

    {

        id: 32,

        title: "Elephant Sketch",

        description: "A5 size majestic elephant portrait in detailed graphite - captured with gentle expression, curved tusks and intricate ear texture. Unframed original, ideal for animal lovers and home decor.",

        image: "Elephant.jpeg",

        price: 5000,

        size: "A5",

        category: "Animal",

        date: "2026-10-31",

        type: "Original",

        available: true,

        featured: true

    },


    {

        id: 33,

        title: "Lion Sketch",

        description: "A5 size noble lion portrait in striking graphite - flowing mane, intense gaze and regal character. Unframed original, perfect for wildlife enthusiasts and statement decor.",

        image: "lion.jpeg",

        price: 5000,

        size: "A5",

        category: "Animal",

        date: "2026-10-31",

        type: "Original",

        available: true,

        featured: true

    },


    {

        id: 35,

        title: "Anjani and Little Hanuman Sketch",

        description: "A5 size heart-warming pencil sketch of Anjani with little Hanuman - divine mother and child bond captured in soft graphite tones. Unframed original, ideal for pooja room and gifting.",

        image: "Anjani and Little Hanuman.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 36,

        title: "Chasing the Sun Sketch",

        description: "A5 size vibrant pencil sketch capturing the essence of chasing the sun - warm tones, dynamic composition and uplifting energy. Unframed original, perfect for home decor and motivation.",

        image: "Chasing the Sun.jpeg",

        price: 5000,

        size: "A5",

        category: "Landscape",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 37,

        title: "Devotion and Strength Sketch",

        description: "A5 size powerful pencil sketch depicting devotion and strength - bold lines, deep shading and inspiring character. Unframed original, ideal for those who value resilience and faith.",

        image: "Devotion and Strength.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 38,

        title: "Divine Embrace Sketch",

        description: "A5 size serene pencil sketch of divine embrace - soft graphite shading, peaceful expressions and spiritual warmth. Unframed original, perfect for meditation room and gifting.",

        image: "Divine Embrace.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 39,

        title: "Lord Venkateswara Sketch",

        description: "A5 size divine pencil sketch of Lord Venkateswara - detailed traditional iconography, sacred symbols and spiritual grace. Unframed original, ideal for pooja room and devotees.",

        image: "Lord Venkateswara.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 40,

        title: "Mahadev in Stillness Sketch",

        description: "A5 size powerful pencil sketch of Mahadev in stillness - meditative pose, trishul detailing and calm spiritual energy. Unframed original, perfect for Shiva devotees and home decor.",

        image: "Mahadev in Stillness.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 41,

        title: "Solitude on the Edge Sketch",

        description: "A5 size contemplative pencil sketch of solitude on the edge - moody atmosphere, dramatic composition and introspective mood. Unframed original, ideal for art lovers and statement decor.",

        image: "Solitude on the Edge.jpeg",

        price: 5000,

        size: "A5",

        category: "Landscape",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 42,

        title: "The Strike of the Vajra Sketch",

        description: "A5 size dynamic pencil sketch of the strike of the Vajra - powerful imagery, bold strokes and mythological energy. Unframed original, perfect for mythology enthusiasts and strong decor.",

        image: "The Strike of the Vajra.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    },

    {

        id: 43,

        title: "Untamed Strength Sketch",

        description: "A5 size fierce pencil sketch of untamed strength - raw energy, powerful subject and intense shading. Unframed original, ideal for those who admire power and courage.",

        image: "Untamed Strength.jpeg",

        price: 5000,

        size: "A5",

        category: "Portrait",

        date: "2026-12-18",

        type: "Original",

        available: true,

        featured: true

    }

];
