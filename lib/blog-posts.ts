export type BlogContentBlock = {
  type: "paragraph" | "heading" | "quote" | "image" | "rating"
  text: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  imagePortrait?: boolean
  pinned?: boolean
}

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
  paragraphs?: string[]
  content?: BlogContentBlock[]
  image?: string
  imageAlt?: string
  imageCaption?: string
  imagePortrait?: boolean
  video?: string
  videoParts?: string[]
  videoPoster?: string
  pinned?: boolean
}

export const blogPosts: BlogPost[] = [
{
  "slug": "a-little-favor-to-ask",
  "title": "A Little Favor to Ask",
  "excerpt": "If you’ve read The Whistler’s Daughter, I’d be so grateful if you’d take a moment to share your thoughts.",
  "date": "December 20, 2026",
  "category": "Book News",
  "readTime": "43 sec video",
  "image": "/videos/review-ask/poster.jpg",
  "imageAlt": "A review of The Whistler’s Daughter, from the video.",
  "imagePortrait": true,
  "videoParts": [
    "/videos/review-ask/part-00",
    "/videos/review-ask/part-01"
  ],
  "videoPoster": "/videos/review-ask/poster.jpg",
  "paragraphs": [
    "Thank you to everyone who has read *The Whistler’s Daughter* and taken the time to leave a review. If you’ve read the book and haven’t yet shared your thoughts, an honest review would mean so much to me. Even a few words can help another reader discover the book.",
    "https://www.amazon.com/s?k=9781963678321"
  ]
},
{
  "slug": "yes-thats-me-on-the-wing",
  "title": "Yes, That’s Me on the Wing",
  "excerpt": "Wing walking, though. There’s being a beginner, and then there’s being a beginner on the outside of an airplane.",
  "date": "December 16, 2026",
  "category": "Adventure",
  "readTime": "2 min read",
  "image": "/images/yes-thats-me-on-the-wing.webp",
  "imageAlt": "Christine Hoene wing walking on a red biplane.",
  "paragraphs": [
    "The first thing I notice in this photo is how crooked the horizon looks. The second is that I’m looking at my feet. There’s a whole landscape spread out below me, and apparently what has my full attention is where my shoe goes next. In my defense, I’m on the top wing of a biplane. A little attention to foot placement seems reasonable.",
    "I’ve learned a new sport every year since I was 37. You’d think that after more than 40 sports, I’d be used to being a beginner. In some ways I am. I know I’ll probably look awkward. I know somebody else will make it look easy. And I know that if I give myself a chance to get past those first awkward moments, I might have more fun than I ever expected.",
    "Wing walking, though. There’s being a beginner, and then there’s being a beginner on the outside of an airplane.",
    "I’ve talked a lot about letting go of expectations when you try something new. That’s easier said than done. I like being good at things as much as anybody. But I’ve had some of the best days of my life doing things I was terrible at. If I fell off a surfboard twenty times and stood up once, I went home talking about the one time I stood up.",
    "There’s a reason those moments belong in the story of *The Whistler’s Daughter*. When I was little, my dad tried to teach me to whistle. I never did get the hang of it. Years later, I learned that the trouble I had puckering my lips was likely an early sign of the muscular dystrophy we both had. What I remember most now is that he kept trying with me. I’ve had plenty of chances to put that lesson to use, though I doubt Dad ever pictured this one.",
    "My favorite thing about the photo is that I’m bent over, looking right at my feet. If I could pick a picture to show somebody what it looks like to try something you never imagined doing, I’d pick this one. And if you’re wondering whether I finally learned to whistle, the answer is still no."
  ]
},
{
  "slug": "why-did-you-call-the-book-the-whistlers-daughter",
  "title": "Why Did You Call the Book The Whistler’s Daughter?",
  "excerpt": "My father tried to teach me to whistle. Years later, I realized what else he’d taught me.",
  "date": "December 15, 2026",
  "category": "Reflections",
  "readTime": "1 min read",
  "image": "/images/godfrey-padberg-yearbook.png",
  "imageAlt": "Yearbook entry and portrait of Godfrey P. Padberg.",
  "imageCaption": "My father, Godfrey P. Padberg.",
  "paragraphs": [
    "When I was a child, my father tried to teach me to whistle. I kept trying, but I never could get a whistle out.",
    "Years later, I learned why puckering my lips had been so difficult. It was likely one of the earliest signs of the muscular dystrophy my father and I both had.",
    "When I think about those whistling lessons now, I think about what my father taught me without realizing it. There’s value in trying something even if you never get the hang of it. I’ve carried that lesson into every new sport I’ve taken up, especially on the days when I felt like a beginner all over again.",
    "I inherited his condition, but I also inherited his determination. That’s why I am *The Whistler’s Daughter*."
  ]
},
{
  "slug": "wild-ideas-worth-living-with-shelby-stanger",
  "title": "My Wild Idea Made It to REI’s Podcast",
  "excerpt": "I had the best time talking with Shelby Stanger on Wild Ideas Worth Living. My episode comes out in February 2027.",
  "date": "December 13, 2026",
  "category": "Book News",
  "readTime": "2 min read",
  "image": "/images/wild-ideas-worth-living.webp",
  "imageAlt": "Kippy Hoene and Shelby Stanger smile during their video call, with surfboards behind Shelby.",
  "imagePortrait": true,
  "paragraphs": [
    "I’m so excited I can finally share this! I sat down with Shelby Stanger for REI Co-op’s *Wild Ideas Worth Living*, and my episode comes out in February 2027!",
    "Shelby was every bit as kind as I hoped she’d be. She made me feel right at home, and pretty soon I forgot I was doing an interview. I felt like I was talking to someone who understood why a grown woman would keep signing up to be a beginner.",
    "Shelby created and hosts *Wild Ideas Worth Living* and wrote the bestselling book *Will to Wild*. She’s an award-winning podcast host, journalist, and speaker who also contributes to REI’s *Uncommon Path*. What inspires me most about her is how she talks about adventure. A little adventure can help you get to know yourself, give yourself a second chance, or finally try the thing you’ve been talking about for years.",
    "My own wild idea started with a tennis lesson at 37. I had such a good time that I decided to learn a new sport every year. Later, when I found out I had muscular dystrophy, I kept going. Those years became *The Whistler’s Daughter*, and I’m still a little amazed that a tennis lesson led to a book and a conversation with Shelby.",
    "Shelby, thank you for making me feel so welcome and giving me a chance to share my story. I can’t wait for you all to hear it in February!",
    "You can find *Wild Ideas Worth Living* on Spotify here.",
    "https://open.spotify.com/show/6hZlFVKrT1tcF4lBoFt07D"
  ]
},
{
  "slug": "taking-the-whistlers-daughter-to-news4jax",
  "title": "Taking The Whistler’s Daughter to NEWS4JAX",
  "excerpt": "After talking with Eden on NEWS4JAX’s River City Live, I kept thinking about what makes trying something new so much fun.",
  "date": "December 2, 2026",
  "category": "Reflections",
  "readTime": "2 min read",
  "image": "/images/taking-the-whistlers-daughter-to-news4jax.webp",
  "imageAlt": "Kippy holds The Whistler’s Daughter while talking with Eden on the River City Live set.",
  "paragraphs": [
    "I had such a good time talking with Eden on NEWS4JAX’s *River City Live*. After spending so much time writing *The Whistler’s Daughter*, it was a little surreal to be sitting in a TV studio with the book in my hands. Eden, thank you for making it feel like two people sitting down to talk.",
    "After the interview, I kept thinking about one thing I wish I’d said better. When you try something new, give yourself permission to have no expectations. There’s a quote I love: “Comparison is the thief of joy.”",
    "It’s so tempting to picture how good you’ll be or to look over at the person who’s been doing it for years. Then day one comes, and of course it looks nothing like the picture you had in your head. You feel lousy, tell yourself, “I can’t do this,” and suddenly you’re ready to quit something you’ve only tried once.",
    "I’ve learned a new sport every year since I was 37, and I’ve tried more than 40 in all. I was a beginner at every single one. What kept me going was letting go of where I thought I *should* be. If I fell off the surfboard twenty times but stood up once, that was a great day. The only person I compared myself to was who I was yesterday.",
    "I was already years into that habit when I learned I had the same form of muscular dystrophy as my dad. After my diagnosis, I kept making plans around what I was curious about, even on days when I worried about what my body could do.",
    "When you drop the expectations, there’s room to laugh at the wipeouts, get to know the people out there with you, and be surprised when you get a little better. That’s where the joy is. And if you’ve been talking about trying something for years, call the friend who might go with you. I’m still glad mine asked me to play tennis."
  ]
},
{
  "slug": "showing-up-for-each-other",
  "title": "Showing Up for Each Other",
  "excerpt": "This Thanksgiving, hearing my brother play the drums reminded me how much we can still discover about the people we love.",
  "date": "November 30, 2026",
  "category": "Reflections",
  "readTime": "1 min read",
  "image": "/images/showing-up-for-each-other.webp",
  "imageAlt": "Kippy’s brother playing the drums beneath the neon Sky Music Lounge sign.",
  "paragraphs": [
    "This Thanksgiving, my kids and I went to hear their uncle, my brother, play the drums. And for a little while that night, he was the guy behind the drums, and we got to see him doing something he loves.",
    "It made me think about *The Whistler’s Daughter*. For nearly thirty years, I’ve learned a new sport every year. One of my favorite parts was getting to see a side of people I might never have known otherwise. Put someone on a rock wall, on a surfboard, or behind a drum kit, and suddenly you get to meet a different part of them. Even when you’ve known them your whole life.",
    "I hope my kids keep showing up for moments like that. Go hear your uncle play. Watch your friend do the thing she’s been practicing for months.",
    "And when there’s something you’ve always wanted to try, give the people who love you a chance to show up for you, too."
  ]
},
{
  "slug": "what-i-learned-from-being-a-beginner",
  "title": "What I Learned from Being a Beginner",
  "excerpt": "For nearly 30 years, I learned a new sport every year. Writing my memoir helped me understand what all those years of starting over gave me.",
  "date": "November 28, 2026",
  "category": "Reflections",
  "readTime": "2 min read",
  "image": "/images/what-i-learned-from-being-a-beginner.webp",
  "imageAlt": "Collage of Kippy doing aerial silks, rock climbing, paddleboarding, mountain biking, surfing, and ice climbing. The text reads, ‘For nearly 30 years, I have learned a new sport every year. I thought I was writing a book about sports. I was wrong.’",
  "imagePortrait": true,
  "paragraphs": [
    "When I first started writing *The Whistler's Daughter*, I thought I was writing a book to encourage young women to expand their lives through sports. For nearly 30 years, I've learned a new sport every year, and I wanted to share that adventure.",
    "But as I wrote, I realized I was wrong. This book isn't really about sports. It's about expansion: expanding beyond diagnosis, age, fear, and the limits we place on ourselves.",
    "My body has given me plenty of reasons to stop. Along with FSHD, I live with dermatomyositis, Sjögren's syndrome, celiac disease, and vitelliform macular dystrophy. But none of them got to decide the size of my life.",
    "Every sport taught me something I didn't expect. Standing on a ledge a thousand feet up a rock wall, I learned what it means to be fully present. Stuck in a cave, I learned to soften and breathe. I faced my fear of surfing because loneliness felt heavier than sharks. I hung upside down from aerial silks because a surgeon told me I couldn't. And camping on snow taught me to stay calm.",
    "How does it help me? Being a beginner over and over kept handing me new rooms full of people I never would have met otherwise. Each one changed how I see things a little, and little by little, they changed me a lot. Writing it all down helped me see what those years really meant: an imperfect life is still a gift. I would rather have been born into this imperfect, complicated life than never have experienced it at all.",
    "So here's my question for all of you: if you could learn one brand-new skill this year, what would it be? What's actually stopping you, and how might it change you? ❤️"
  ]
},
{
  "slug": "80-five-star-reviews-thank-you",
  "title": "80 Five-Star Reviews. Thank You!",
  "excerpt": "A belated Happy Thanksgiving and a heartfelt thank-you to everyone who’s read The Whistler’s Daughter, shared it, or told me what it inspired them to try.",
  "date": "November 27, 2026",
  "category": "Book News",
  "readTime": "2 min read",
  "image": "/images/thank-you-55-reviews.jpg",
  "imageAlt": "The Whistler’s Daughter book cover beside a thank-you celebrating the book’s first 55 five-star reviews.",
  "imageCaption": "I made this graphic when we hit 55 five-star reviews. We’re at 80 now and getting close to 100!",
  "imagePortrait": true,
  "paragraphs": [
    "Happy belated Thanksgiving! I hope you had a wonderful day yesterday and that there’s still a slice of pie left. Today, I want to say how thankful I am for all of you who’ve made room for *The Whistler’s Daughter* in your lives. You’ve read it, shared it with friends, and taken the time to tell me what it meant to you. That’s been one of the sweetest surprises of putting my story out into the world.",
    "I was pretty tickled when *The Whistler’s Daughter* reached 55 five-star reviews. I even made a graphic to thank you. Now there are 80 reviews on Amazon, every one of them five stars, and somehow we’re already getting close to 100. I’m thrilled, a little stunned, and still the person who gets a ridiculous grin every time a new review comes in.",
    "When someone tells me they enjoyed the book, I’m delighted. When they tell me it made them want to get out and actually do something they’ve been putting off, I’m even happier. And when someone tells me my story inspired them? I’m over the moon. I may have reread a few of those messages. More than once.",
    "I started trying a new sport every year because a friend talked me into a tennis lesson. I was terrible at it, and I loved it. Years later, when I learned I had muscular dystrophy, I kept going because I wanted to see what I could still do. There was plenty of wobbling, some spectacular falling, and a whole lot of laughing. I’m proud of the book that came out of those years, and it humbles me to hear how people have found something of their own in those stories.",
    "Thank you for reading, for taking the time to leave a review, and for passing the book along to someone you thought might enjoy it. And if it nudged you to try something new, I’d love to hear what you tried. Extra points if you were terrible at it and had fun anyway.",
    "With love and a very big grin,",
    "Kippy"
  ]
},
{
  "slug": "a-little-taller-a-lot-less-graceful",
  "title": "A Little Taller, a Lot Less Graceful",
  "excerpt": "What stilt walking and AcroYoga taught me about friendship, trust, and the joy of looking ridiculous.",
  "date": "November 8, 2026",
  "category": "Adventures",
  "readTime": "6 min read",
  "image": "/images/stilt-walking-acroyoga.webp",
  "imageAlt": "Kippy raises both arms while walking on stilts in a colorful costume, beside the title Five Things Stilt Walking and AcroYoga Taught Me.",
  "imagePortrait": true,
  "content": [
    {
      "type": "paragraph",
      "text": "In 1997, I made a promise to myself to learn one new sport every year. By 2014, I'd been at it for seventeen years. I'd climbed mountains, explored caves, surfed waves, and hung upside down from aerial silks."
    },
    {
      "type": "paragraph",
      "text": "You might think that after all those adventures, I'd have developed a certain amount of dignity."
    },
    {
      "type": "paragraph",
      "text": "Apparently not."
    },
    {
      "type": "paragraph",
      "text": "That year, I decided to try stilt walking and AcroYoga. One involved strapping long metal poles to my legs and walking around several feet taller than everyone else. The other involved balancing on someone else's feet while suspended in the air."
    },
    {
      "type": "paragraph",
      "text": "What could possibly go wrong?"
    },
    {
      "type": "paragraph",
      "text": "As it turned out, plenty. But I also discovered something I hadn't expected: these two rather ridiculous activities had a surprising amount to teach me about life."
    },
    {
      "type": "heading",
      "text": "1. Sometimes a change in perspective changes everything."
    },
    {
      "type": "paragraph",
      "text": "My first discovery about walking on stilts was that being tall has some wonderful advantages."
    },
    {
      "type": "paragraph",
      "text": "For one thing, I could finally reach the spiderwebs in the corners of my ceiling. No ladder required."
    },
    {
      "type": "paragraph",
      "text": "I considered this an excellent return on my investment."
    },
    {
      "type": "paragraph",
      "text": "But walking around several feet above everyone else was also a strange experience. Suddenly, I was looking down at people who had always been taller than me. The world looked different. Ordinary surroundings became unfamiliar simply because I was seeing them from another angle."
    },
    {
      "type": "paragraph",
      "text": "It reminded me how easily we get stuck in our own perspective."
    },
    {
      "type": "paragraph",
      "text": "We become accustomed to seeing ourselves, our abilities, and our limitations in a certain way. Eventually, we stop questioning whether there might be another way to look at things."
    },
    {
      "type": "paragraph",
      "text": "Sometimes it takes something as silly as a pair of stilts to shake that up."
    },
    {
      "type": "paragraph",
      "text": "And sometimes the best way to see things differently is simply to try something you've never done before."
    },
    {
      "type": "heading",
      "text": "2. Don't be afraid to stand out."
    },
    {
      "type": "paragraph",
      "text": "Once I became reasonably competent on stilts, I started walking in parades with friends."
    },
    {
      "type": "paragraph",
      "text": "Now, if you're the type of person who likes to blend into a crowd, I would strongly advise against this activity."
    },
    {
      "type": "paragraph",
      "text": "Imagine being several feet taller than everyone else, wearing a ridiculous costume, and walking down a street lined with hundreds of complete strangers."
    },
    {
      "type": "paragraph",
      "text": "People point. They cheer. They laugh. They take pictures."
    },
    {
      "type": "paragraph",
      "text": "I felt like I'd wandered onto the red carpet, except instead of a designer gown, I was wearing enormous striped pants and trying not to fall on my face."
    },
    {
      "type": "paragraph",
      "text": "I must be in hundreds of Instagram posts belonging to people I've never met."
    },
    {
      "type": "paragraph",
      "text": "And I loved it."
    },
    {
      "type": "paragraph",
      "text": "Somewhere along the way, I stopped thinking about how foolish I might look and started enjoying how much fun everyone was having."
    },
    {
      "type": "paragraph",
      "text": "When I was younger, I worried far too much about what people thought of me. I wanted to fit in, look capable, and avoid embarrassing myself."
    },
    {
      "type": "paragraph",
      "text": "But there I was, towering over a crowd in a ridiculous outfit, having an absolutely wonderful time."
    },
    {
      "type": "paragraph",
      "text": "I wish I'd learned that lesson sooner."
    },
    {
      "type": "quote",
      "text": "Life gets a lot more interesting when you stop worrying about who's watching."
    },
    {
      "type": "heading",
      "text": "3. Trust is a wonderful thing. Especially when you're upside down."
    },
    {
      "type": "paragraph",
      "text": "AcroYoga introduced an entirely different set of challenges."
    },
    {
      "type": "paragraph",
      "text": "Unlike traditional yoga, where you generally have only yourself to blame when you topple over, AcroYoga requires another human being."
    },
    {
      "type": "paragraph",
      "text": "One person lies on the ground and uses their feet and hands to support the other, who balances in a variety of positions above them."
    },
    {
      "type": "paragraph",
      "text": "The first time I tried it, I was amazed by how much coordination and communication it required."
    },
    {
      "type": "paragraph",
      "text": "You can't simply muscle your way through a pose. You have to listen, make adjustments, and trust the person holding you."
    },
    {
      "type": "paragraph",
      "text": "Which is easier said than done when your head is pointing toward the floor and your entire body weight is resting on someone's feet."
    },
    {
      "type": "paragraph",
      "text": "Sometimes I flew. Sometimes I based. Sometimes I spotted."
    },
    {
      "type": "paragraph",
      "text": "And sometimes we all ended up in a heap on the mat."
    },
    {
      "type": "paragraph",
      "text": "I was accustomed to sports where my success depended largely on my own effort. If I fell while rock climbing or wiped out surfing, I could usually trace the problem back to something I'd done."
    },
    {
      "type": "paragraph",
      "text": "AcroYoga was different."
    },
    {
      "type": "paragraph",
      "text": "I couldn't do it alone."
    },
    {
      "type": "paragraph",
      "text": "I had to trust someone else, and that person had to trust me."
    },
    {
      "type": "paragraph",
      "text": "As someone who has spent much of her life wanting to be in control, this was a useful lesson."
    },
    {
      "type": "paragraph",
      "text": "I began to appreciate that relying on someone else wasn't a weakness. It was part of what made the experience possible."
    },
    {
      "type": "paragraph",
      "text": "And when we finally managed a difficult pose, the accomplishment belonged to both of us."
    },
    {
      "type": "heading",
      "text": "4. Perfect moments are wonderful. Imperfect ones make the best stories."
    },
    {
      "type": "paragraph",
      "text": "I wish I could tell you that I was a natural at both sports."
    },
    {
      "type": "paragraph",
      "text": "I wasn't."
    },
    {
      "type": "paragraph",
      "text": "Stilt walking required learning to balance on what felt like two very long, unforgiving toothpicks. AcroYoga demanded strength, flexibility, coordination, and a willingness to put your body in positions it had never considered before."
    },
    {
      "type": "paragraph",
      "text": "We made up combinations, crashed into the grass, and laughed ourselves silly."
    },
    {
      "type": "paragraph",
      "text": "Sometimes we managed a beautiful pose. Other times we looked like a group of people trying to assemble a piece of furniture without instructions."
    },
    {
      "type": "paragraph",
      "text": "But here's what's interesting."
    },
    {
      "type": "paragraph",
      "text": "When I think back on that year, I don't remember the perfect performances nearly as vividly as I remember the laughter."
    },
    {
      "type": "paragraph",
      "text": "I remember the absurdity of our attempts, the moments when everything went wrong, and the friends who were right there making fools of themselves with me."
    },
    {
      "type": "paragraph",
      "text": "I spent years believing that getting better at something was the reward for practicing."
    },
    {
      "type": "paragraph",
      "text": "And certainly, improving a skill feels wonderful."
    },
    {
      "type": "paragraph",
      "text": "But I was beginning to understand that the process itself could be just as rewarding."
    },
    {
      "type": "paragraph",
      "text": "I didn't have to master every sport. I didn't even have to be particularly good."
    },
    {
      "type": "paragraph",
      "text": "I just had to enjoy learning it."
    },
    {
      "type": "paragraph",
      "text": "That's a rather liberating realization, especially for someone who keeps insisting on trying new things long after most people have settled into activities they're already comfortable doing."
    },
    {
      "type": "heading",
      "text": "5. Beauty fades, but connection doesn't."
    },
    {
      "type": "paragraph",
      "text": "By 2014, I was fifty-four years old."
    },
    {
      "type": "paragraph",
      "text": "I'd already been diagnosed with muscular dystrophy, and although I was still physically active, I knew my body wasn't going to remain the same forever."
    },
    {
      "type": "paragraph",
      "text": "Neither was anyone else's."
    },
    {
      "type": "paragraph",
      "text": "That knowledge had begun to change the way I thought about my adventures."
    },
    {
      "type": "paragraph",
      "text": "When I started learning new sports in my thirties, much of the excitement came from discovering what my body could do. Could I climb that mountain? Learn to surf? Run a marathon?"
    },
    {
      "type": "paragraph",
      "text": "But as the years passed, I began to realize that the people I met along the way were becoming just as important as the sports themselves."
    },
    {
      "type": "paragraph",
      "text": "The friends who joined me in parades. The people who supported me in AcroYoga. The laughter afterward when we compared bruises and relived our spectacular failures."
    },
    {
      "type": "paragraph",
      "text": "Those relationships were what stayed with me."
    },
    {
      "type": "paragraph",
      "text": "I wasn't going to become more beautiful, stronger, or more graceful with age. Quite the opposite, most likely."
    },
    {
      "type": "paragraph",
      "text": "But I could continue making friends, sharing experiences, learning things, and finding reasons to laugh."
    },
    {
      "type": "paragraph",
      "text": "And that was something my diagnosis couldn't take away from me."
    },
    {
      "type": "paragraph",
      "text": "I began to see that the value of these adventures wasn't measured by how well I performed."
    },
    {
      "type": "paragraph",
      "text": "It was measured by how much they expanded my world."
    },
    {
      "type": "heading",
      "text": "Still a beginner"
    },
    {
      "type": "paragraph",
      "text": "Looking back, I find it amusing that two of the silliest sports I attempted taught me some of the lessons I value most."
    },
    {
      "type": "paragraph",
      "text": "Stilt walking reminded me that changing my perspective can change how I see the world."
    },
    {
      "type": "paragraph",
      "text": "AcroYoga taught me that trust and cooperation can take me places I couldn't reach alone."
    },
    {
      "type": "paragraph",
      "text": "And both reminded me that laughter, friendship, and the willingness to look ridiculous are wonderful ingredients for a happy life."
    },
    {
      "type": "paragraph",
      "text": "I still enjoy accomplishing something difficult. I still get a thrill when I finally master a new skill."
    },
    {
      "type": "paragraph",
      "text": "But I've also learned not to confuse accomplishment with happiness."
    },
    {
      "type": "paragraph",
      "text": "They aren't the same thing."
    },
    {
      "type": "paragraph",
      "text": "Some of the happiest moments of my life have happened when I was thoroughly incompetent at whatever I was attempting."
    },
    {
      "type": "paragraph",
      "text": "And I suspect there will be plenty more of those moments ahead."
    },
    {
      "type": "quote",
      "text": "I can't control everything that happens to my body as I age. But I can keep choosing experiences that make my world bigger instead of smaller."
    },
    {
      "type": "paragraph",
      "text": "Even if that occasionally means falling flat on my ass."
    },
    {
      "type": "paragraph",
      "text": "*Christine “Kippy” Hoene is the author of The Whistler's Daughter, a memoir about twenty-eight years of trying new sports, living with muscular dystrophy, and discovering the unexpected rewards of always being a beginner.*"
    }
  ]
},
{
  "slug": "pickleball-in-2017",
  "title": "Pickleball in 2017",
  "excerpt": "An old pickleball photo made me miss my younger self and think about why I still love to play.",
  "date": "November 6, 2026",
  "category": "Adventures",
  "readTime": "1 min read",
  "image": "/images/pickleball-2017.jpg",
  "imageAlt": "Kippy’s pickleball photo from 2017.",
  "imagePortrait": true,
  "paragraphs": [
    "This picture was taken in 2017, when pickleball was barely on the map. By the time it became a thing, vitelliform macular dystrophy had changed my vision. It got harder to judge where the ball was, and I started whiffing a whole lot more.",
    "I know I’m not very good anymore. And looking at this photo, I miss my younger self! I miss the better eyesight, sure. I miss being younger, too. And yet, if I had to choose, I think I’d keep the life I have now and everything I’ve learned along the way.",
    "Although, really, could I have both?",
    "Do I still play pickleball? Yep. Do I still enjoy it? I do! I love the adrenaline, the camaraderie, and the laughter. Turns out I love all of that a whole lot more than I mind swinging right through the air where I was *sure* the ball would be."
  ]
},
{
  "slug": "from-my-heart-thank-you",
  "title": "From My Heart, Thank You",
  "excerpt": "A #1 Top New Release, 55 five-star reviews, and a very full heart. Thank you for welcoming my story into your lives.",
  "date": "October 30, 2026",
  "category": "Book News",
  "readTime": "2 min read",
  "image": "/images/thank-you-55-reviews.jpg",
  "imageAlt": "Thank-you graphic for The Whistler’s Daughter celebrating a #1 Top New Release in Genetic Health on Amazon and 55 five-star reviews.",
  "paragraphs": [
    "*The Whistler’s Daughter* is a #1 Top New Release in Genetic Health on Amazon—okay, it’s a cozy little category 😄—and now has 55 five-star reviews! I’m overwhelmed by your love and support.",
    "The response has been more than I ever dreamed of, and very different from what I imagined. Sharing this book has been an emotional roller coaster. There were parts of my story I felt ashamed to tell. And even after it was written, I kept seeing all the ways I could have written it better.",
    "Then your reviews started coming in.",
    "You’ve described the book as inspiring, funny, heart-touching, and a story that stays with you long after the last page. Reading those words fills my heart. Things I was afraid to share are becoming the very things readers connect with. That has meant more to me than any ranking ever could.",
    "I hoped my story might encourage someone to try something new, find a little humor in a hard moment, or see more possibilities in their own life. Hearing that it has done that makes putting myself out there feel worthwhile.",
    "Thank you for reading, for telling me what the book meant to you, and for passing it along to friends.",
    "If you’ve enjoyed *The Whistler’s Daughter*, please share this post so it can reach someone who might need it. And if I may ask one more favor, an honest Amazon review would mean so much. Even a few sentences can help another reader decide to give it a chance.",
    "With a very full heart and much gratitude,",
    "Kippy"
  ]
},
{
  "slug": "on-the-radio-with-frank-and-jill",
  "title": "On the Radio with Frank and Jill",
  "excerpt": "What a fun experience joining Jill Farmer and Frank Cusumano on The Big 550 KTRS! Listen to the show here.",
  "date": "October 17, 2026",
  "category": "Book News",
  "readTime": "1 min read",
  "paragraphs": [
    "What a fun experience being on the radio with Jill Farmer and Frank Cusumano on The Big 550 KTRS! Thank you both for welcoming me and giving me the chance to share The Whistler’s Daughter.",
    "One of the best parts of putting this book into the world has been the opportunity to connect with people and share the adventures, laughter, and little steps that have shaped my life.",
    "Jill, Frank, and the team at The Big 550—thank you for having me! I’m so grateful for the chance to bring my story to your listeners.",
    "Missed the show? You can listen here: https://soundcloud.com/550ktrs/the-frank-and-jill-show-10-12"
  ]
},
{
  "slug": "two-weeks-of-adventure-in-utah",
  "title": "Two Weeks of Adventure in Utah",
  "excerpt": "Two weeks of mountain biking, canyoneering, rock climbing, and hiking with Marc—red rocks, dusty gear, and huge smiles.",
  "date": "October 15, 2026",
  "category": "Adventures",
  "readTime": "1 min read",
  "image": "/images/marc-and-kippy-utah.jpg",
  "imageAlt": "Marc and Kippy standing together among sweeping red sandstone formations.",
  "imagePortrait": true,
  "paragraphs": [
    "Marc and I just spent two weeks in Utah doing our favorite things—mountain biking, canyoneering, rock climbing, and hiking! 🚵‍♀️🧗‍♀️🥾",
    "There’s something about those red rocks, wide-open spaces, and beautiful trails that makes me want to keep exploring. We came home with tired legs, dusty gear, and huge smiles.",
    "Feeling grateful for the adventures I can still say yes to—and for having Marc beside me to share them. ❤️"
  ]
},
  {
  "slug": "over-the-moon-and-full-of-gratitude",
  "title": "Over the Moon—and Full of Gratitude",
  "excerpt": "The reviews for The Whistler’s Daughter are coming in so strongly. Hearing how the book is touching readers has left me thrilled, a little amazed, and deeply grateful.",
  "date": "October 10, 2026",
  "category": "Book News",
  "readTime": "4 min read",
  "image": "/images/margaret-reader-review.jpg",
  "imagePortrait": true,
  "imageAlt": "Gold and navy graphic featuring Margaret W.’s enthusiastic review of The Whistler’s Daughter, including her decision to buy more copies for friends.",
  "imageCaption": "Thank you, Margaret, and every reader who has taken the time to share what the book meant to you.",
  "content": [
    {
      "type": "paragraph",
      "text": "I’m over the moon. Truly. The reviews for *The Whistler’s Daughter* are coming in so strongly, and I keep finding myself reading them more than once. Sometimes several times. There is a wonderful mixture of joy, gratitude, and a little bewilderment: Are these beautiful words really about my book?"
    },
    {
      "type": "paragraph",
      "text": "When you put your life into a book, you hope people will connect with it. But hoping for that and actually hearing from readers are two very different experiences. These stories were mine for so long—the adventures, the uncertainty, the laughter, the things I learned the hard way. Now they are out in the world, and other people are finding something of their own in them. That has been one of the most meaningful surprises of this whole experience."
    },
    {
      "type": "paragraph",
      "text": "Of course, I’m thrilled by the incredible reviews. Who wouldn’t be? But what moves me most is what people are saying within them. To know that the book is leaving readers feeling encouraged, uplifted, or curious about what might still be possible in their own lives means more to me than I can easily explain."
    },
    {
      "type": "paragraph",
      "text": "Margaret’s review, pictured above, stopped me in my tracks. She described the book as beautifully written, deeply personal, and inspiring. Then she said she had bought more copies to give to friends because she wanted to share the inspiration. I read that part again. And again."
    },
    {
      "type": "paragraph",
      "text": "The thought that someone would finish my book and immediately think of another person they wanted to share it with is an extraordinary gift. A book is such a personal recommendation. You are essentially saying, “This meant something to me, and I think it might mean something to you, too.” Margaret, thank you. Your words made me so happy, and your generosity touched me deeply."
    },
    {
      "type": "paragraph",
      "text": "I wrote *The Whistler’s Daughter* hoping that my experiences might encourage someone else to say yes to something they had been putting off, to be willing to be a beginner, or to question an assumption about what they could do. Living with muscular dystrophy has made those questions deeply personal for me. Trying more than forty sports gave me plenty of opportunities to discover how much I still had to learn—about the sports and about myself."
    },
    {
      "type": "paragraph",
      "text": "There were awkward attempts, frustrations, moments of fear, and plenty of reasons to laugh. Sharing all of that meant letting people see more than the adventures. It meant sharing the doubts and the less polished parts, too. Hearing that readers connect with the honesty is especially meaningful. Those were sometimes the hardest things to put on the page."
    },
    {
      "type": "paragraph",
      "text": "We all come to a book carrying our own experiences. Your challenges may look very different from mine, and your next adventure may have nothing to do with a mountain, a rope, or a pair of skis. It might be taking a class, starting a project, asking for help, or returning to something you once loved. My hope is that somewhere in these pages you find a little encouragement for whatever matters to you."
    },
    {
      "type": "paragraph",
      "text": "To everyone who has bought the book, read it, listened to it, sent me a message, or taken the time to leave an honest review: thank you. I know your time is valuable. Choosing to spend some of it with my story is something I deeply appreciate. Taking another few minutes to tell me or other readers what you thought makes that gift even bigger."
    },
    {
      "type": "paragraph",
      "text": "And to those of you recommending it to friends, sharing a post, or giving someone a copy, please know how much that means to me. You are helping this book reach people I could never reach on my own. Each thoughtful recommendation gives the story another chance to find someone who might connect with it."
    },
    {
      "type": "paragraph",
      "text": "I also feel enormous gratitude toward the people who encouraged me before there was a finished book to hold. Thank you for believing this story was worth telling and for helping me keep going. Being able to share these reader responses with you makes the excitement even sweeter."
    },
    {
      "type": "paragraph",
      "text": "I don’t think I fully understood how moving it would be to hear back from readers. I knew I would be excited to see the book published. I didn’t know how often I would sit with someone’s words and think, “Wow. It reached them.”"
    },
    {
      "type": "paragraph",
      "text": "So today, I’m letting myself enjoy this. I’m thrilled. I’m touched. I’m still a little amazed. And I’m incredibly grateful that *The Whistler’s Daughter* is having an impact on people."
    },
    {
      "type": "paragraph",
      "text": "Thank you for welcoming my story into your lives and for sharing your own responses with me. If you’ve read or listened, I would love to know what stayed with you—a story, a lesson, a laugh, or a moment that felt familiar. Those connections are making this new chapter very special."
    },
    {
      "type": "paragraph",
      "text": "With a very full heart,\nKippy"
    },
    {
      "type": "paragraph",
      "text": "You can find *The Whistler’s Daughter* on Amazon: https://a.co/d/03KDSWF3"
    }
  ]
},

  {
    slug: "the-whistlers-daughter-is-here",
    title: "The Whistler’s Daughter Is Here",
    excerpt: "My book is available today in print and audio. I’m so excited to finally share it with you.",
    date: "September 29, 2026",
    category: "Book News",
    readTime: "1 min read",
    image: "/book-cover.jpg",
    imagePortrait: true,
    imageAlt: "Cover of The Whistler’s Daughter by Christine Kippy Hoene.",
    content: [
      {
        type: "paragraph",
        text: "The Whistler’s Daughter is AVAILABLE TODAY! I can hardly believe I get to write those words."
      },
      {
        type: "paragraph",
        text: "You can buy the print book today from Barnes & Noble or Amazon. The audiobook is available today from AMPlify Audiobooks, and it will be available on Audible in about two weeks."
      },
      {
        type: "paragraph",
        text: "Barnes & Noble: https://www.barnesandnoble.com/s/9781963678321"
      },
      {
        type: "paragraph",
        text: "Amazon: https://www.amazon.com/s?k=9781963678321"
      },
      {
        type: "paragraph",
        text: "AMPlify Audiobooks: https://amplifyaudiobooks.com/book/untitled-audiobook-audiobook-9fda4fb4-7360-4779-92b8-da0f628a0d21"
      },
      {
        type: "paragraph",
        text: "This book has been part of my life for so long that seeing it out in the world feels a little unreal. I’m excited, a little nervous, and grateful to everyone who encouraged me along the way."
      },
      {
        type: "paragraph",
        text: "I hope you enjoy the stories, laugh with me in a few places, and finish feeling curious about what might still be possible in your own life."
      },
      {
        type: "paragraph",
        text: "If you read or listen, I would love to hear what stays with you. Thank you for sharing this moment with me!"
      }
    ]
  },

  {
    slug: "five-things-the-mountains-taught-me",
    title: "Five Things the Mountains Taught Me",
    excerpt: "From grief and measured steps to questioning assumptions and looking again, these are five lessons I carried home from the mountains.",
    date: "September 26, 2026",
    category: "Lessons from the Book",
    readTime: "2 min read",
    image: "/images/mountain-lesson-cover.jpg",
    imageAlt: "Kippy on a mountain at sunset. Lessons from The Whistler’s Daughter: 5 Things the Mountains Taught Me.",
    content: [
      {
        type: "paragraph",
        text: "The mountains have given me room to grieve, reasons to slow down, and chances to reconsider the stories I tell myself about other people. These are five lessons I brought back with me."
      },
      {
        type: "image",
        text: "Lesson 1: Take Your Grief Outside",
        image: "/images/mountain-lesson-1.jpg",
        imageAlt: "Lesson 1: Take Your Grief Outside. When I didn’t know where to put my grief, I went where my father always went: into the woods, the thin air and the wild."
      },
      {
        type: "image",
        text: "Lesson 2: Find a Pace You Can Hold",
        image: "/images/mountain-lesson-2.jpg",
        imageAlt: "Lesson 2: Find a Pace You Can Hold. The summit was reached in tiny, measured steps. You do not have to move fast to keep moving upward."
      },
      {
        type: "image",
        text: "Lesson 3: Your Assumptions Are Not Facts",
        image: "/images/mountain-lesson-3.jpg",
        imageAlt: "Lesson 3: Your Assumptions Are Not Facts. I decided they saw me as old, uncool and not tough enough. Most of that distance was only chatter in my own head."
      },
      {
        type: "image",
        text: "Lesson 4: When Something Feels Wrong, Look Again",
        image: "/images/mountain-lesson-4.jpg",
        imageAlt: "Lesson 4: When Something Feels Wrong, Look Again. I saw a man who did not like me. I should have seen a person who might be in trouble."
      },
      {
        type: "image",
        text: "Lesson 5: Think of Yourself Less",
        image: "/images/mountain-lesson-5.jpg",
        imageAlt: "Lesson 5: The lesson isn’t to think less of yourself. It’s to think of yourself less."
      }
    ]
  },

  {
    slug: "what-the-wind-taught-me",
    title: "What the Wind Taught Me",
    excerpt: "Kiteboarding, snowkiting, windsurfing, and other wind sports taught me to listen, adjust, let go when necessary, and keep moving.",
    date: "September 15, 2026",
    category: "Lessons from the Book",
    readTime: "5 min read",
    image: "/images/kiteboarding-wind-lessons.jpg",
    imageAlt: "Kippy kiteboarding across the water beneath a cloudy blue sky.",
    imageCaption: "The wind never learned to obey me. I learned to listen, adjust, let go when necessary, and keep moving.",
    content: [
      {
        type: "paragraph",
        text: "Lessons from kiteboarding, landboarding, snowboarding, snowkiting, wingboarding, and windsurfing."
      },
      {
        type: "quote",
        text: "The wind never learned to obey me. I learned to listen, adjust, let go when necessary, and keep moving."
      },
      {
        type: "paragraph",
        text: "Across the water, land, and snow, wind sports taught me that progress rarely comes from overpowering the conditions. It comes from paying attention, making small corrections, and learning when to hold on, when to adapt, and when to let go. These lessons mattered not only in sport, but also in the way I learned to live with muscular dystrophy."
      },
      {
        type: "heading",
        text: "Lesson 1: Work With the Force You Cannot Control"
      },
      {
        type: "paragraph",
        text: "I could not command the wind to blow harder, soften, or arrive when I was ready. I could only adjust my kite, sail, balance, and direction."
      },
      {
        type: "quote",
        text: "What I carried forward: Life is much the same. Strength does not always come from fighting what is happening. Sometimes it comes from learning how to move with it."
      },
      {
        type: "heading",
        text: "Lesson 2: Being Bad at Something Is Not the Same as Failing"
      },
      {
        type: "paragraph",
        text: "I face-planted while kiteboarding, repeatedly caught an edge while snowboarding, and made plenty of clumsy passes while snowkiting."
      },
      {
        type: "quote",
        text: "What I carried forward: I learned that I did not have to be graceful, or even particularly good, to get something valuable from an experience. Sometimes success is simply staying curious long enough to discover whether a sport belongs in your life."
      },
      {
        type: "heading",
        text: "Lesson 3: Technique Can Accomplish What Strength Cannot"
      },
      {
        type: "paragraph",
        text: "Windsurfing looked as though it required enormous strength. Once I learned to use leverage, timing, my legs, and my core, the heavy sail became manageable."
      },
      {
        type: "quote",
        text: "What I carried forward: That lesson mattered with muscular dystrophy: I did not always need a stronger body. Sometimes I needed a smarter way of using the body I had."
      },
      {
        type: "heading",
        text: "Lesson 4: Adapt What You Can and Know When Enough Is Enough"
      },
      {
        type: "paragraph",
        text: "When oversized snowboard boots and poor communication made snowkiting nearly impossible, I switched to skis and tried again. When the experience still was not working, I chose not to return for the third day."
      },
      {
        type: "quote",
        text: "What I carried forward: Persistence does not mean endlessly forcing a bad situation. Sometimes progress means changing your approach. Sometimes it means recognizing that you have given something a fair chance and walking away without calling yourself a quitter."
      },
      {
        type: "heading",
        text: "Lesson 5: Let Go Before the Wind Carries You Too Far"
      },
      {
        type: "paragraph",
        text: "Wingboarding felt safer because I could release the wing when the wind became too powerful. But when my wing escaped and I chased it nearly a mile toward danger, I learned how quickly determination can become stubbornness."
      },
      {
        type: "quote",
        text: "What I carried forward: There is courage in holding on, but there is also courage in letting go, accepting help, and admitting that finishing something by yourself is not worth risking everything."
      },
      {
        type: "heading",
        text: "The Larger Lesson"
      },
      {
        type: "paragraph",
        text: "Wind sports taught me that life is not about overpowering every obstacle. It is about paying attention, accepting the conditions, making thoughtful corrections, and continuing toward a future that feels honest."
      },
      {
        type: "quote",
        text: "Listen. Adjust. Let go when necessary. Keep moving."
      }
    ]
  },

  {
    slug: "five-lessons-the-pole-taught-me",
    title: "Five Lessons the Pole Taught Me",
    excerpt: "Roller pole and pole dancing challenged far more than my strength—they changed how I saw my body, my age, and the rules I had been following without question.",
    date: "September 13, 2026",
    category: "Lessons from the Book",
    readTime: "4 min read",
    image: "/images/five-lessons-the-pole-taught-me.jpg",
    imageAlt: "Neon-lit pole and roller skates with the words Lessons from The Whistler’s Daughter: Five Lessons the Pole Taught Me.",
    videoParts: [
      "/videos/five-lessons-pole/part-00",
      "/videos/five-lessons-pole/part-01",
      "/videos/five-lessons-pole/part-02",
      "/videos/five-lessons-pole/part-03",
    ],
    imageCaption: "Lessons from The Whistler’s Daughter.",
    content: [
      {
        type: "paragraph",
        text: "When I signed up for pole dancing—and later roller pole, a combination of roller skating and pole dancing—I thought I was learning a new sport. I did not expect it to challenge so many of my ideas about how a woman my age should look, move, or behave."
      },
      {
        type: "paragraph",
        text: "Walking into class meant being decades older than many of the women around me. It meant facing mirrors, bare skin, awkward attempts, and all the judgments I had absorbed about aging bodies—including my own."
      },
      {
        type: "paragraph",
        text: "But the pole did not care about my age, my wrinkles, or whether I looked the way I thought I should. It asked only whether I was willing to try, to trust my body, and to return after the inevitable bruises."
      },
      {
        type: "paragraph",
        text: "Somewhere between the spins, the falls, and the laughter, I stopped treating my body as something that needed to pass inspection. I began seeing it as a partner—imperfect, determined, and still capable of surprising me."
      },
      {
        type: "paragraph",
        text: "Watch the video on Instagram: https://www.instagram.com/p/DdOs6xCuinZ/"
      },
      {
        type: "heading",
        text: "Lesson 1: The Mirror Is a Tool, Not a Verdict"
      },
      {
        type: "quote",
        text: "I stopped asking, “Do I look okay?” I started asking, “Am I doing the move?”"
      },
      {
        type: "paragraph",
        text: "In pole class, mirrors are everywhere. At first, I saw them as judges, reflecting every insecurity back at me. Eventually, I learned to use the mirror for what it was meant to do: help me correct my grip, my posture, and my technique. The mirror became information—not a verdict on my worth."
      },
      {
        type: "heading",
        text: "Lesson 2: Your Body Is Not a Problem to Fix"
      },
      {
        type: "quote",
        text: "I stopped seeing flaws and started seeing effort. My body became proof of what I could still do."
      },
      {
        type: "paragraph",
        text: "I had spent years noticing what my body lacked or how it had changed. Pole taught me to notice what it was doing: holding, reaching, balancing, and trying again. Strength did not always look the way I expected, but it was there."
      },
      {
        type: "heading",
        text: "Lesson 3: Borrow Someone Else’s Belief"
      },
      {
        type: "quote",
        text: "A great teacher does not just teach skills. She helps you see what you are capable of."
      },
      {
        type: "paragraph",
        text: "There were moves I was certain I could not do until an instructor calmly acted as if I could. Sometimes we need someone else to hold the belief for us until we are strong enough to claim it ourselves."
      },
      {
        type: "heading",
        text: "Lesson 4: Be Seen in the Body You Have"
      },
      {
        type: "quote",
        text: "Not the body you wish you had. The one that is here—flawed, strong, and still trying."
      },
      {
        type: "paragraph",
        text: "Showing up did not require me to become younger, smoother, thinner, or less self-conscious first. Confidence was not the price of admission. Confidence was something I slowly earned by showing up exactly as I was."
      },
      {
        type: "heading",
        text: "Lesson 5: Write Your Own Rules"
      },
      {
        type: "quote",
        text: "Other people’s opinions do not get to choreograph my life. I do."
      },
      {
        type: "paragraph",
        text: "Pole dancing was not something I imagined a woman my age was supposed to do—which became one of the best reasons to try it. So many of the rules we live by were never actually written for us. We inherited them, obeyed them, and forgot to ask whether they still belonged in our lives."
      },
      {
        type: "paragraph",
        text: "The pole taught me that freedom is not looking perfect or feeling fearless. It is letting yourself be seen while you are still learning—and deciding that your life belongs to you."
      }
    ]
  },

  {
    slug: "prologue-whistle-for-me-kippy",
    title: "Prologue: Whistle for Me, Kippy",
    excerpt: "The diagnosis said my body wanted to contract. My father had spent a lifetime teaching me to keep trying anyway.",
    date: "September 11, 2026",
    category: "Behind the Book",
    readTime: "9 min read",
    image: "/images/prologue-out-in-2-weeks.png",
    imageAlt: "Promotional image inviting readers to read the prologue of The Whistler’s Daughter before its September 29 release.",
    imageCaption: "Read the prologue: “Whistle for Me, Kippy.”",
    imagePortrait: true,
    content: [
      { type: "quote", text: "“We know what we are, but we don’t know what we might become.” —William Shakespeare" },
      { type: "heading", text: "July 2012" },
      { type: "paragraph", text: "I was walking my dogs down a wooded path in Forest Park when my phone rang. Two months earlier, I’d given blood for a DNA test that would confirm—100 percent, yes or no—whether I had muscular dystrophy, the same disease that had taken my father from standing strong to using a walker to confined to a wheelchair in fifteen years." },
      { type: "paragraph", text: "The neurologist’s voice was careful, measured." },
      { type: "quote", text: "“The results are back,” he said. “They confirm what we suspected. The deletion on chromosome 4 is similar in size to your father’s.”" },
      { type: "paragraph", text: "They still had his records. Somehow that hit me as hard as the diagnosis—seeing our names paired on the same terrible branch of the family tree." },
      { type: "quote", text: "“What does that mean for me?” I asked." },
      { type: "paragraph", text: "He explained that based on my dad’s progression, he expected mine to follow a similar path. Then he said the line that lodged in my brain like shrapnel: “You’ll probably be using a walker within five years.”" },
      { type: "paragraph", text: "I sat down on a fallen log, dogs panting beside me, and tried to breathe." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "The whistle should have been my clue." },
      { type: "paragraph", text: "When I was a kid, my dad was always trying to teach me to whistle. He’d pucker his lips and blow, producing a clean, sharp sound that cut through backyard noise, through distance, through chaos. Then he’d turn to me with that encouraging grin." },
      { type: "quote", text: "“Your turn, Kippy. Just like this.”" },
      { type: "paragraph", text: "I’d purse my lips as hard as I could and blow. Nothing. Or sometimes just a sad, breathy hiss." },
      { type: "quote", text: "“That’s okay,” he’d say. “Try again.”" },
      { type: "paragraph", text: "We practiced for years. In the car. At the dinner table. Walking to the park. He never seemed frustrated, never gave up on me. Just kept asking: “Can you whistle yet, Kippy?”" },
      { type: "paragraph", text: "I thought it was a game. A dad thing. A quirky challenge he enjoyed." },
      { type: "paragraph", text: "It wasn’t." },
      { type: "paragraph", text: "Later I learned why it mattered." },
      { type: "paragraph", text: "Facioscapulohumeral muscular dystrophy, FSHD, often shows up first in the face, though not always. And one early sign can be difficulty puckering your lips—whistling, blowing up balloons, even drinking through a straw." },
      { type: "paragraph", text: "My dad *could* whistle. The question was whether I could." },
      { type: "paragraph", text: "And he already knew the stakes." },
      { type: "paragraph", text: "He’d been diagnosed when I was in high school. By the time I graduated college, he needed a walker. By the time I had kids of my own, he was in a wheelchair. I watched the strongest man I knew—the man my siblings and I used to dangle from like a human pull-up bar across the top of the refrigerator—slowly lose the use of his arms, his legs, his ability to move through the world the way he wanted to." },
      { type: "paragraph", text: "And all those years, he’d been checking on me." },
      { type: "quote", text: "*Can you whistle yet, Kippy?*" },
      { type: "paragraph", text: "He never told me. Never burdened me with the knowledge of what he suspected. There’s no treatment for FSHD, no cure. What would have been the point of saddling a kid with that fear?" },
      { type: "paragraph", text: "But he’d been listening for it anyway. Hoping, maybe, that I’d escaped. That the genetic coin flip had landed differently for me." },
      { type: "paragraph", text: "It hadn’t." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "My dad had grown up in brutal poverty during the Depression. His single mother would sneak her three kids out of cheap hotels in the middle of the night when they couldn’t pay the bill." },
      { type: "paragraph", text: "Despite everything—poverty, muscular dystrophy, a body that betrayed him year by year—he never carried himself like a man defeated. He was gregarious, strong-willed, funny, fully alive until the day he died in a car accident in 2002." },
      { type: "paragraph", text: "He never got the chance to see me become a person who tried new things. But he’d planted something in me with that whistle." },
      { type: "quote", text: "*Can you do this yet, Kippy?* Not “you can’t.” Not “you shouldn’t.” Just: Can you? Let’s find out." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "In 1997, fifteen years before that phone call with the neurologist, I’d been sitting by a pool watching my kids play when a woman named Karen invited me to try tennis. I’d never played before. I rattled off excuses. She pushed back." },
      { type: "quote", text: "“Come on, Kippy. I don’t know how to play either. It’ll be fun.”" },
      { type: "paragraph", text: "That decision—to try one thing I didn’t know how to do—changed my life." },
      { type: "paragraph", text: "That year, I learned tennis. The next year, fencing and Rollerblading. The year after that, rock climbing. Then wakeboarding, spelunking, telemark skiing, surfing, aerial silks, stand-up paddleboarding, hiking the Appalachian Trail." },
      { type: "paragraph", text: "By the time I got the diagnosis in 2012, I’d been learning one new sport every year for fifteen years." },
      { type: "paragraph", text: "I didn’t know then what I was training for." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "Sitting on that log in Forest Park, dogs circling back to check on me, I thought about what FSHD does. It tells your body to contract. Muscles weaken. Movement becomes harder. The world gets smaller." },
      { type: "paragraph", text: "And I thought about what trying new things does. It forces you to expand. To reach. To move in ways your body and brain haven’t moved before. To stay curious. To stay engaged. To choose the unfamiliar over the safe." },
      { type: "paragraph", text: "For fifteen years, without knowing it, I’d been practicing the opposite of what this disease wanted me to do." },
      { type: "paragraph", text: "And now, sitting in the woods with the diagnosis confirmed, I had a choice to make." },
      { type: "paragraph", text: "I could listen to the neurologist’s timeline: walker in five years, wheelchair after that, slow decline." },
      { type: "paragraph", text: "Or I could keep going." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "I stood up from the log. The dogs looked at me expectantly, tails wagging, ready for whatever came next." },
      { type: "quote", text: "“Walker in five years,” the neurologist had said." },
      { type: "paragraph", text: "I was fifty-two years old. I’d been trying new sports for fifteen years. I’d stood on a ledge a thousand feet up a rock wall and learned what it meant to be fully present. I’d gotten stuck in a cave and learned to soften and breathe. I’d faced my fear of surfing because loneliness felt heavier than sharks. I’d hung upside down from aerial silks because a surgeon told me I couldn’t." },
      { type: "paragraph", text: "I wasn’t about to stop now." },
      { type: "paragraph", text: "But here’s what I finally understood, sitting on that log: my dad had been training me all along." },
      { type: "paragraph", text: "Not to whistle. I was never going to whistle—the muscles wouldn’t cooperate when I was six, and they don’t cooperate now." },
      { type: "paragraph", text: "He was training me to keep *trying* to whistle." },
      { type: "paragraph", text: "Every time he asked, “Can you whistle yet, Kippy?” and I couldn’t, and he said, “That’s okay—try again,” he was teaching me something that had nothing to do with making a sound. He was teaching me to show up for the attempt. To pucker my lips and blow, knowing nothing might come out, and to do it again tomorrow anyway." },
      { type: "paragraph", text: "I’d been a perpetual beginner at whistling my entire life. Decades of trying. Zero mastery. And somehow that was okay. Somehow, I kept at it. That’s the prototype. That’s where it started." },
      { type: "paragraph", text: "Every new sport I learned was just another version of the same practice: show up, try something I didn’t know how to do, fail, adjust, try again. Not to master it. Not to prove anything. Just to stay in the game of attempting." },
      { type: "paragraph", text: "Whistling is the thing I’ve been failing at longest." },
      { type: "paragraph", text: "The sports are just my way of continuing the practice." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "I called my husband Patrick from the car." },
      { type: "quote", text: "“It’s confirmed,” I said. “I have it.”" },
      { type: "paragraph", text: "He was quiet for a moment. Then: “Okay. What do you need?”" },
      { type: "quote", text: "“I need to keep moving,” I said." },
      { type: "quote", text: "“Then that’s what we’ll do,” he said." },
      { type: "paragraph", text: "My grandmother had FSHD. My father had it. Now I had it. Years later, my son would get it too. Four generations of bodies that wanted to contract. Four generations of people who kept trying anyway." },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "I started this book sitting on a log in the woods, holding a diagnosis that said my body wanted to contract." },
      { type: "paragraph", text: "I’m finishing it twenty-eight years into a practice of expansion." },
      { type: "paragraph", text: "Not because I’m brave. Not because I’m special. Not because I don’t get scared or tired or frustrated. But because my dad taught me—without ever saying it out loud—that the question isn’t “Can you whistle?”" },
      { type: "quote", text: "The question is: “Will you keep trying?”" },
      { type: "paragraph", text: "* * *" },
      { type: "paragraph", text: "My name is Kippy." },
      { type: "paragraph", text: "I can’t whistle. Never could." },
      { type: "paragraph", text: "But I’ve spent twenty-eight years doing what my father taught me: showing up as a beginner, attempting things I might never master, and trying again anyway." },
      { type: "paragraph", text: "This is the story of how I kept trying." },
      { type: "paragraph", text: "It is a memoir. This story reflects my present recollections of experiences over twenty-eight years. Some names and identifying characteristics have been changed to protect privacy. Some events have been compressed, and some dialogue has been recreated from memory." },
      { type: "paragraph", text: "The sports are real. The falls are real. The diagnoses are real." },
      { type: "paragraph", text: "And the dream that started it all? That was real too." }
    ]
  },

  {
    slug: "and-then-even-better-doing-it-together",
    title: "And Then Even Better: Doing It Together",
    excerpt: "Aerial taught me strength and courage, but performing together turned fear into shared joy.",
    date: "September 3, 2026",
    category: "Always a Beginner",
    readTime: "2 min read",
    image: "/images/silk-group.jpg",
    imageAlt: "A group of aerial performers suspended upside down on brightly colored silks during a show.",
    imageCaption: "Trust made visible—flying together on silks.",
    content: [
      {
        type: "paragraph",
        text: "As much as I loved the personal side of aerial—the strength, the nerve, the quiet negotiation with gravity—nothing compares to being up there as part of a group."
      },
      {
        type: "paragraph",
        text: "There’s a photo I love from one of our shows: a whole row of us hanging from silks in every color, all mid-drop at once—purple, green, blue, gold, red—like a rainbow that decided to defy gravity together. Some of us are folded in half, some stretched into a full split in midair, all of us upside down at the exact same moment. From the ground, it probably looks choreographed to the second. From up in the silk, it feels more like trust made visible—dozens of hours of separate practice suddenly synced into one breath."
      },
      {
        type: "paragraph",
        text: "That’s the part solo aerial work can’t give you. When you’re flying next to people you’ve spent months doing makeup with, laughing with, spotting for—the fear turns into something closer to joy. You’re not just performing anymore; you’re performing *with* people who know exactly what that drop costs you, because it costs them the same thing. A group act turns an individual act of courage into a shared one. And somehow, being scared together is a whole lot more fun than being scared alone."
      }
    ]
  },

  {
    slug: "it-sounded-better-in-my-head-which-road-should-i-take",
    title: "It Sounded Better in My Head: Which Road Should I Take?",
    excerpt: "Hearing my book read aloud forced me to decide whether to rewrite it or finally let it be read.",
    date: "September 1, 2026",
    category: "Behind the Book",
    readTime: "4 min read",
    image: "/images/which-road-should-i-take.jpeg",
    imageAlt: "A mountain-bike trail dividing into two paths in a wooded forest.",
    imageCaption: "Which road should I take?",
    paragraphs: [
      "Right now, I am reviewing the audio version of my book—and it sounds nothing like the book I heard in my head.",
      "In my imagination, it was fabulous.",
      "Now, hearing every word read aloud, I cringe. I notice the repetitions, the stories I could have told better, and the lessons that suddenly sound too obvious or trite. Part of me wants to pull the book back and spend another year rewriting it.",
      "I am not a trained writer, and I am mortified by every mistake. I keep asking myself: Who am I to write a book?",
      "Do I really want to publish something people might criticize—or even ridicule? Do I want to expose my imperfect writing, my imperfect stories, and, ultimately, myself?",
      "The book is so close to being finished, and there is already so much momentum carrying it forward. If I stopped everything now, would I truly rewrite it and make it better? Or would it sit on my shelf for another year—or forever?",
      "Would another round of editing make it perfect?",
      "Of course not.",
      "At some point, rewriting can become another name for hiding.",
      "So I have decided to move forward—complete with the occasional repetition, imperfect sentence, and passage that may make me, and possibly you, cringe a little.",
      "I decided to write the book, and now I am deciding to let it be read.",
      "I keep returning to Marianne Williamson’s reminder that when we let our own light shine and free ourselves from fear, we give other people permission to do the same.",
      "I hope *The Whistler’s Daughter* touches people—not because it is perfectly written, but because it is honest.",
      "Maybe someone will recognize a piece of themselves in my story. Maybe it will encourage someone to try something frightening, begin again, or stop waiting until they feel completely ready.",
      "More than half of Americans dream of writing a book, but only a small percentage ever finish one. I comfort myself with the fact that I finished mine. I took the memories out of my head, put them on paper, and carried them all the way to publication.",
      "The book may not be perfect, but neither is the life it describes.",
      "And perhaps publishing something imperfect is one more way of living its message:",
      "**Do it afraid.**",
    ],
  },
  {
    slug: "what-is-my-favorite-sport-ask-me-again-next-year",
    title: "What Is My Favorite Sport? Ask Me Again Next Year.",
    excerpt: "Some sports stay with me for life. Others make room for the next obsession—and for 2027, that obsession is rope flow.",
    date: "August 30, 2026",
    category: "Always a Beginner",
    readTime: "3 min read",
    image: "/images/rope-flow.png",
    imageAlt: "An athlete practicing rope flow outdoors with a red rope.",
    imageCaption: "My sport for 2027: rope flow.",
    content: [
      {
        type: "paragraph",
        text: "People often ask me which sport is my favorite. You would think that after learning more than forty of them, I would have an answer."
      },
      {
        type: "paragraph",
        text: "I don’t."
      },
      {
        type: "paragraph",
        text: "The truth is, my favorite sport is usually the one I am learning right now."
      },
      {
        type: "paragraph",
        text: "Some sports have been with me for years. Mountain biking, rock climbing, yoga, and all the aerial sports are my staples—the dependable ones I return to again and again."
      },
      {
        type: "paragraph",
        text: "But I cheat on them."
      },
      {
        type: "paragraph",
        text: "There is something irresistible about being a beginner. A new sport gives me a puzzle to solve, unfamiliar movements to master, and plenty of opportunities to look ridiculous. Once I choose my sport for the year, I tend to become completely obsessed with it."
      },
      {
        type: "paragraph",
        text: "Some passions feel as if they will last forever. For years, surfing was one of them. I used to be desperate for a good surfing day. I watched the weather, studied the waves, and waited impatiently for the right conditions. At the time, I could not imagine that craving ever disappearing."
      },
      {
        type: "paragraph",
        text: "But it did."
      },
      {
        type: "paragraph",
        text: "I still appreciate surfing, but I no longer feel that pull. That is the strange thing about passion: sometimes it stays with us for life, and sometimes it simply makes room for the next adventure."
      },
      {
        type: "paragraph",
        text: "I have already chosen my sport for 2027: **rope flow**."
      },
      {
        type: "paragraph",
        text: "Yes, I know what some people will say: “Is that really a sport?”"
      },
      {
        type: "paragraph",
        text: "We have been through this before."
      },
      {
        type: "quote",
        text: "My game. My rules."
      },
      {
        type: "paragraph",
        text: "Rope flow is a movement practice in which you continuously swing a weighted rope around your body in rhythmic patterns. It combines coordination, balance, mobility, timing, and creativity. Modern rope flow was formalized by David Weck in 2004, although rhythmic rope movement has much older roots in martial arts and conditioning practices."
      },
      {
        type: "paragraph",
        text: "It is part exercise, part dance, and part brain teaser—which makes it exactly the kind of challenge I love."
      },
      {
        type: "paragraph",
        text: "My favorite sport has never really been one particular activity. My favorite sport is discovering what my body and mind can learn next. It is the awkward beginning, the unexpected progress, and that wonderful moment when something that once felt impossible begins to flow."
      },
      {
        type: "paragraph",
        text: "So, for now, rope flow is my favorite."
      },
      {
        type: "paragraph",
        text: "But you may want to ask me again next year."
      }
    ]
  },
  {
    slug: "the-day-i-called-911-on-my-embezzler",
    title: "The Day I Called 911 on My Embezzler",
    excerpt: "After nearly two years of waiting, I finally made the call that led police straight to the woman who had embezzled from my company.",
    date: "August 24, 2026",
    category: "Behind the Book",
    readTime: "3 min read",
    image: "/images/pam-arrest-police.jpeg",
    imageAlt: "Police officers standing beside their vehicles on the day Pam was arrested.",
    imageCaption: "The police response that day.",
    content: [
      {
        type: "paragraph",
        text: "There are certain phone calls you never expect to make in your life. Calling 911 to report the woman who embezzled from my company was one of them."
      },
      {
        type: "paragraph",
        text: "Pam had been LifeSafe’s office manager, someone I trusted with the inner workings of the company. By the time payroll irregularities led us to look more closely, the damage stretched back years. We turned everything over to the police and filed a report. Then we waited."
      },
      {
        type: "paragraph",
        text: "And waited."
      },
      {
        type: "paragraph",
        text: "The investigation dragged on for nearly two years. Eventually, an active felony warrant was issued—but Pam still had not been arrested. Then I learned that she was not hiding in another state or living under an assumed name. She was still right there in Jacksonville."
      },
      {
        type: "paragraph",
        text: "So I drove to her house."
      },
      {
        type: "paragraph",
        text: "When I pulled up, I saw cars in the driveway. She was home. I sat in my car, took out my phone and called 911."
      },
      {
        type: "quote",
        text: "I’d like to report a person with an active felony warrant."
      },
      {
        type: "paragraph",
        text: "It was a strangely calm sentence for such a surreal moment."
      },
      {
        type: "paragraph",
        text: "Within minutes, three police cars arrived. I watched as the officers approached the house and took Pam into custody on the front lawn. After all the waiting, phone calls and frustration, it happened almost unbelievably fast."
      },
      {
        type: "paragraph",
        text: "I eventually drove away, trying to absorb what I had just witnessed. On the way back, I stopped at a gas station."
      },
      {
        type: "paragraph",
        text: "And there they were."
      },
      {
        type: "paragraph",
        text: "The same police officers had stopped to get soft drinks. Their police car was parked outside—and Pam was sitting handcuffed in the back seat."
      },
      {
        type: "paragraph",
        text: "Of all the places I might have expected to see her again, the gas station was not one of them. For a moment, I simply stared. I had spent nearly two years trying to get someone to take action, and now the woman who had caused so much damage to my company was sitting a few feet away while the officers chose their drinks."
      },
      {
        type: "paragraph",
        text: "It was justice, bureaucracy and everyday life all occupying the same gas-station parking lot."
      },
      {
        type: "paragraph",
        text: "The arrest did not return everything that had been taken from us. It did not erase the years of damage or the work required to rebuild. But it did mark the moment when waiting ended and accountability finally began."
      },
      {
        type: "quote",
        text: "Sometimes closure does not arrive with dramatic music or a carefully written ending. Sometimes it is sitting handcuffed in the back of a police car while everyone else runs inside for a soft drink."
      }
    ]
  },
  {
    "slug": "hey-oz-do-you-read-books",
    "title": "Hey Oz, Do You Read Books?",
    "excerpt": "How a stalled manuscript, a stubborn gut feeling, and one wonderfully awkward text helped me discover what The Whistler’s Daughter was really about.",
    "date": "August 19, 2026",
    "category": "Behind the Book",
    "readTime": "5 min read",
    "image": "/images/oz.jpg",
    "imagePortrait": true,
    "imageAlt": "Oz smiling on the beach beside his dog.",
    "imageCaption": "Oz—the almost complete stranger who helped me find the lessons hidden inside the stories.",
    "content": [
      {
        "type": "paragraph",
        "text": "People often ask how—or why—I started writing *The Whistler’s Daughter*."
      },
      {
        "type": "paragraph",
        "text": "It began with a simple desire to share my “sport-a-year” quest. Learning a new sport every year had changed my life in ways I never expected, and I hoped my experiences might inspire other people to try something new, challenge their own assumptions, or simply stop waiting until they felt completely ready."
      },
      {
        "type": "paragraph",
        "text": "With that goal in mind, I set aside one hour every day to write."
      },
      {
        "type": "paragraph",
        "text": "I assumed a book had to begin at the beginning, so I sat down with paper and pen and began working on the first two sentences."
      },
      {
        "type": "paragraph",
        "text": "And then I wrote them again."
      },
      {
        "type": "paragraph",
        "text": "And again."
      },
      {
        "type": "paragraph",
        "text": "For two months, I rearranged and rephrased those same sentences, trying to make them interesting, inviting, and worthy of beginning an entire book. After all that work, I had written less than one paragraph."
      },
      {
        "type": "paragraph",
        "text": "So I gave up."
      },
      {
        "type": "paragraph",
        "text": "About a year later, I found myself mentally reliving my first rock-climbing adventure on Mt. Whitney. That story ultimately didn’t make it into the book—although it now has a home on my blog—but something happened as I replayed it."
      },
      {
        "type": "paragraph",
        "text": "The floodgates opened."
      },
      {
        "type": "paragraph",
        "text": "I stopped trying to write the beginning and started writing the stories that wanted to be told. I wrote about whichever year or adventure stood out in my mind, in no particular order. I trusted that I could piece everything together later."
      },
      {
        "type": "paragraph",
        "text": "For the next year, that was how I wrote the book."
      },
      {
        "type": "paragraph",
        "text": "Usually, around eleven at night, I would tell myself, “You can write for an hour and still be in bed by midnight.”"
      },
      {
        "type": "paragraph",
        "text": "Then I would look at the clock, and it would be two in the morning. I had to get up at seven for work, but writing had pulled me into a time warp. Three hours felt like twenty minutes."
      },
      {
        "type": "paragraph",
        "text": "The pages came quickly. The spelling, punctuation, and sentence structure did not."
      },
      {
        "type": "paragraph",
        "text": "I sent my drafts to my friend Ryan, who also has FSH muscular dystrophy. He became the first translator of what he affectionately called my “hieroglyphics.” Somehow, he could decipher the misspellings, unfinished thoughts, and sentences that made perfect sense only to me."
      },
      {
        "type": "paragraph",
        "text": "Eventually, I finished the manuscript."
      },
      {
        "type": "paragraph",
        "text": "And then I let it sit for almost two years."
      },
      {
        "type": "paragraph",
        "text": "I knew something was missing, but I couldn’t identify what it was."
      },
      {
        "type": "paragraph",
        "text": "Then, at a neighborhood party, I saw Oz—a neighbor I barely knew beyond waving to him while he walked his dogs. Something in my gut said, *Ask him to help you finish the book. Ask him to help you find the lessons.*"
      },
      {
        "type": "paragraph",
        "text": "I tried to ignore that voice. I didn’t even know what Oz did for a living. For all I knew, he had never written anything beyond a grocery list."
      },
      {
        "type": "paragraph",
        "text": "But my gut would not stop talking."
      },
      {
        "type": "paragraph",
        "text": "Fine."
      },
      {
        "type": "paragraph",
        "text": "I decided to text him. The only problem was figuring out how to ask an almost complete stranger whether he could help with a book."
      },
      {
        "type": "paragraph",
        "text": "Finally, I sent:"
      },
      {
        "type": "quote",
        "text": "Hey Oz, do you read books?"
      },
      {
        "type": "paragraph",
        "text": "Fortunately, he did."
      },
      {
        "type": "paragraph",
        "text": "Oz worked his way through the manuscript, found the gold nuggets buried inside it, and polished them until they shone. He helped me uncover what the stories meant—not only what happened."
      },
      {
        "type": "paragraph",
        "text": "He also removed certain details that apparently were not essential, including the origins of every sport and a thorough account of how each had developed throughout history."
      },
      {
        "type": "paragraph",
        "text": "Personally, I found that information fascinating."
      },
      {
        "type": "paragraph",
        "text": "But Oz helped me understand that I wasn’t writing a history of sports. I was writing the story of what those sports had taught me about persistence, fear, friendship, identity, and continuing to expand my life."
      },
      {
        "type": "paragraph",
        "text": "Looking back, I had approached writing exactly as I approached every new sport. At first, I worried so much about doing it correctly that I couldn’t get started. The book only began when I stopped trying to perfect the first move and entered the story wherever I felt most alive."
      },
      {
        "type": "quote",
        "text": "Sometimes the beginning isn’t where you start."
      },
      {
        "type": "paragraph",
        "text": "And sometimes finishing a book begins with asking an almost complete stranger:"
      },
      {
        "type": "quote",
        "text": "Do you read books?"
      }
    ]
  },
  {
    slug: "my-completely-unscientific-sports-ratings",
    title: "My Completely Unscientific Sports Ratings",
    excerpt: "The fun, fear, cost, difficulty and cool factor of every sport I tried—rated with absolutely no scientific method.",
    date: "August 18, 2026",
    category: "Beyond the Book",
    readTime: "9 min read",
    content: [
      {
        type: "paragraph",
        text: "Another thing that didn’t make it into *The Whistler’s Daughter* was my personal rating of every sport I tried."
      },
      {
        type: "paragraph",
        text: "Which were the most fun? Which were terrifying? Which required lessons, money, muscles—or all three? And, perhaps most importantly, which made me look the coolest?"
      },
      {
        type: "paragraph",
        text: "These ratings are entirely subjective and scientifically questionable. They reflect my experience, my abilities, and possibly how badly I was bruised afterward."
      },
      {
        type: "heading",
        text: "The rating system"
      },
      {
        type: "paragraph",
        text: "😄 Fun Factor | 👍 Lessons recommended | ⭐ Lessons helpful, but not required | 👎 Lessons unnecessary | 💪 Difficulty—from learning the basics to mastering the sport | 💲 Cost | 😬 Fear Factor | 😎 Cool Factor"
      },
      {
        type: "heading",
        text: "The ratings"
      },
      {
        type: "rating",
        text: "1997 – Tennis\nFun: 😄😄😄😄 | Lessons: ⭐ Helpful, but not required | Difficulty: 💪 → 💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "1998 – Fencing\nFun: 😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "1998 – Rollerblading\nFun: 😄😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪 | Cost: 💲 | Fear: 😬😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "1999 – Outdoor Rock Climbing\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2000 – Wakeboarding\nFun: 😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪 | Cost: 💲💲💲💲💲 | Fear: 😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2000 – Racewalking\nFun: 😄 | Lessons: ⭐ Helpful, but not required | Difficulty: 💪 → 💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎"
      },
      {
        type: "rating",
        text: "2001 – Cross-Country Skiing\nFun: 😄😄😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪💪 | Cost: 💲💲 | Fear: 😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "2001 – Snowshoeing\nFun: 😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪 | Cost: 💲 | Fear: 😬 | Cool: 😎"
      },
      {
        type: "rating",
        text: "2002 – Squash\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "2003 – Geocaching\nFun: 😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "2003 – Orienteering\nFun: 😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "2004 – Spelunking\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪 | Cost: 💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2004 – Telemark Skiing\nFun: 😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2005 – Snowboarding\nFun: 😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2005 – Olympic Weightlifting\nFun: 😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪💪💪 | Cost: 💲💲 | Fear: 😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "2006 – Mountain Biking\nFun: 😄😄😄😄😄 | Lessons: 👎 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2007 – Surfing\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2008 – Yoga\nFun: 😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎"
      },
      {
        type: "rating",
        text: "2008 – Slacklining\nFun: 😄😄 | Lessons: 👎 | Difficulty: 💪💪 → 💪💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "2009 – Paddleboarding\nFun: 😄😄😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪 | Cost: 💲💲 | Fear: 😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "2010 – Aerial Silks\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2011 – Ice Climbing\nFun: 😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {        type: "rating",
        text: "2012 – Trapeze\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2013 – Kitesurfing\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲💲💲 | Fear: 😬😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2013 – Tumbling\nFun: 😄😄😄😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "2014 – Stilt Walking\nFun: 😄😄 | Lessons: ⭐ Helpful, but not required | Difficulty: 💪 → 💪💪 | Cost: 💲 | Fear: 😬😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "2014 – AcroYoga\nFun: 😄😄😄😄 | Lessons: ⭐ Helpful, but not required | Difficulty: 💪 → 💪💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2015 – Pole Vaulting\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2016 – Pickleball\nFun: 😄😄😄😄 | Lessons: ⭐ Helpful, but not required | Difficulty: 💪 → 💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎"
      },
      {
        type: "rating",
        text: "2016 – Snow Kiting\nFun: 😄😄 | Lessons: 👍 | Difficulty: 💪💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲 | Fear: 😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2017 – Tightrope Walking\nFun: 😄😄😄 | Lessons: 👎 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲 | Fear: 😬😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "2017 – Bungee Dance\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪💪 | Cost: 💲💲 | Fear: 😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2018 – Windsurfing\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪💪 → 💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2019 – Tap Dancing\nFun: 😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪 | Cost: 💲💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "2019 – Scuba Diving\nFun: 😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2020 – Wing Surfing\nFun: 😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪💪 → 💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2021 – Roller Pole\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪💪 | Cost: 💲💲 | Fear: 😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2021 – Paragliding\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪💪💪💪 → 💪💪💪💪💪 | Cost: 💲💲💲💲 | Fear: 😬😬😬😬😬 | Cool: 😎😎😎😎😎"
      },
      {
        type: "rating",
        text: "2022 – German Wheel\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪💪💪 | Cost: 💲💲 | Fear: 😬😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "rating",
        text: "2023 – Parallel Bars\nFun: 😄😄😄 | Lessons: ⭐ Helpful, but not required | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "Belly Dancing\nFun: 😄😄😄 | Lessons: 👍 | Difficulty: 💪 → 💪💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎😎😎"
      },
      {
        type: "rating",
        text: "Roller Skiing\nFun: 😄 | Lessons: 👎 | Difficulty: 💪 → 💪💪💪 | Cost: 💲 | Fear: 😬 | Cool: 😎"
      },
      {
        type: "rating",
        text: "Lollipop Lyra\nFun: 😄😄😄😄😄 | Lessons: 👍 | Difficulty: 💪💪 → 💪💪💪💪💪 | Cost: 💲💲 | Fear: 😬😬 | Cool: 😎😎😎😎"
      },
      {
        type: "heading",
        text: "The completely unscientific winners"
      },
      {
        type: "paragraph",
        text: "*Most fun:* Outdoor rock climbing, mountain biking, surfing, aerial silks, trapeze, kitesurfing, windsurfing, roller pole and Lollipop Lyra."
      },
      {
        type: "paragraph",
        text: "*Coolest:* Outdoor rock climbing, mountain biking, surfing, aerial silks, ice climbing, trapeze, kitesurfing, snow kiting, windsurfing, scuba diving, roller pole and paragliding."
      },
      {
        type: "paragraph",
        text: "*Most terrifying:* Paragliding—without question."
      },
      {
        type: "paragraph",
        text: "*Most expensive:* Wakeboarding and kitesurfing."
      },
      {
        type: "paragraph",
        text: "*Best combination of inexpensive, easy and fun:* Pickleball."
      },
      {
        type: "paragraph",
        text: "*Least likely to become my lifelong passion:* Racewalking, snowboarding, Olympic weightlifting and roller skiing. Sorry—not every sport can be the one."
      },
      {
        type: "paragraph",
        text: "Looking back, the ratings tell a story of their own. The sports I loved most were rarely the easiest or safest. They were the ones that challenged me, frightened me a little and gave me the satisfaction of doing something I wasn’t sure I could do."
      },
      {
        type: "paragraph",
        text: "That is really what *The Whistler’s Daughter* is about: not becoming the best at every sport, but refusing to let a prognosis decide which ones I was allowed to try."
      },
      {
        type: "quote",
        text: "Which sport would you try—and which one would you refuse to attempt even if I paid you?"
      }
    ]
  },
  {
    slug: "the-best-thing-i-did-on-my-first-hut-trip-was-miss-the-bridge",
    title: "The Best Thing I Did on My First Hut Trip Was Miss the Bridge",
    excerpt:
      "I was nervous about my first hut-to-hut trip—until one wrong turn sent me skiing straight into a creek.",
    date: "August 15, 2026",
    category: "Beyond the Book",
    readTime: "2 min read",
    image: "/images/hut-trip-missed-bridge.jpg",
    imageAlt:
      "Kippy Hoene climbing out of a snowy creek beside a solid snow bridge while another skier watches.",
    imageCaption:
      "The bridge was perfectly solid. I simply missed it and skied into the creek instead.",
    content: [
      {
        type: "paragraph",
        text: "In *The Whistler’s Daughter*, I share some of my experiences on hut-to-hut trips. They are over-the-top adventures—remote mountain trails, spectacular scenery, and the wonderful feeling of reaching a warm hut after a long day outside. Everyone should experience one at least once.",
      },
      {
        type: "paragraph",
        text: "What I don’t mention in the book is how nervous I was before my first trip.",
      },
      {
        type: "paragraph",
        text: "I worried about keeping up. I worried about whether I was prepared. Mostly, I worried that everyone else would look capable while I would quickly reveal that I had no idea what I was doing.",
      },
      {
        type: "paragraph",
        text: "Fortunately, I got that part over with during the first hour.",
      },
      {
        type: "paragraph",
        text: "We came to a perfectly solid snow bridge crossing a creek. The bridge wasn’t the problem. I was. I missed my turn, veered off the trail, and skied straight into the water.",
      },
      {
        type: "paragraph",
        text: "That is the snow bridge in the photograph—the perfectly safe bridge I somehow failed to use.",
      },
      {
        type: "paragraph",
        text: "Strangely, I was relieved.",
      },
      {
        type: "paragraph",
        text: "Once you miss an entire bridge and land in a creek in front of everyone, there are no high expectations left to meet. I didn’t have to pretend to be the strongest, fastest, or most experienced person in the group. I could simply climb out, dry off, and keep moving.",
      },
      {
        type: "paragraph",
        text: "And I did.",
      },
      {
        type: "paragraph",
        text: "That embarrassing beginning became one of the reasons I loved the experience so much. It reminded me that adventure doesn’t require looking graceful or knowing exactly what you’re doing. Sometimes it begins with wet clothes, bruised pride, and a group of people trying not to laugh while they help you out of a creek.",
      },
      {
        type: "paragraph",
        text: "The huts were extraordinary. The journey between them was even better. But the real gift was discovering that I didn’t have to prove I belonged there.",
      },
      {
        type: "quote",
        text: "I just had to keep going.",
      },
      {
        type: "paragraph",
        text: "*This is one of many adventures that runs through* The Whistler’s Daughter, *available October 1.*",
      },
    ],
  },
  {
    slug: "the-night-free-advice-mattered",
    title: "The Night Free Advice Mattered",
    excerpt:
      "A folding chair, a homemade sign, and the night our ridiculous little advice stand became something real.",
    date: "August 14, 2026",
    category: "Adventure Girls",
    readTime: "3 min read",
    image: "/images/free-advice-adventure-girls.jpeg",
    imageAlt:
      "Four Adventure Girls smiling together at night while holding their homemade Free Advice sign.",
    imageCaption: "The Adventure Girls, our homemade sign, and more free advice than anyone had asked for.",
    content: [
      {
        type: "paragraph",
        text: "The Adventure Girls and I had a bar table, a poster board, and plenty of free advice, so we set up shop on a corner of the main drag where people spilled out of the bars.",
      },
      {
        type: "paragraph",
        text: "We did have some credentials among us—a nurse, a lawyer, an entrepreneur—and collectively, a great deal of life experience. Surely someone could benefit from our infinite wisdom.",
      },
      {
        type: "paragraph",
        text: "At first, no one did.",
      },
      {
        type: "paragraph",
        text: "People walked past laughing and pointed us out to their friends. A few circled back just to mess with us—a joke, a dare, something funny to tell people the next morning.",
      },
      {
        type: "paragraph",
        text: "But then someone would sit down in the folding chair across from us, still smiling out of habit, and suddenly stop performing. The bravado would disappear, and out would come the real thing—the thing they hadn’t said aloud yet, maybe not even to themselves.",
      },
      {
        type: "image",
        text: "Visitors gathered around the Adventure Girls’ Free Advice table.",
        image: "/images/free-advice-table.jpeg",
        imageAlt:
          "Four visitors smiling and pointing at topics on the Free Advice sign while seated around the outdoor advice table.",
        imageCaption: "Before long, people stopped laughing from a distance and started pulling up a chair.",
      },
      {
        type: "paragraph",
        text: "Before long, people were lining up.",
      },
      {
        type: "paragraph",
        text: "One night, a woman sat beside Julie and started talking. The conversation turned serious. On the way home, Julie told us she was picking the woman up in the morning and driving her to the police station.",
      },
      {
        type: "paragraph",
        text: "She did.",
      },
      {
        type: "paragraph",
        text: "Julie sat beside her while she filed a restraining order—something she hadn’t felt able to do alone, and might never have done, if a homemade poster and a folding chair hadn’t given her somewhere to say the truth out loud to someone willing to listen.",
      },
      {
        type: "paragraph",
        text: "We were just a group of women who kept showing up on the same corner, ready to listen to whoever sat down. Most of what we heard stayed exactly where it belonged—funny, forgettable, or theirs alone.",
      },
      {
        type: "paragraph",
        text: "But every once in a while, the advice stand did something we never advertised it could do.",
      },
      {
        type: "quote",
        text: "It gave someone a doorway.",
      },
      {
        type: "paragraph",
        text: "You don’t always get to choose the moment your presence will matter. Sometimes you just have to show up—and be willing to listen when it does.",
      },
      {
        type: "paragraph",
        text: "This is one of many stories from the years the Adventure Girls spent finding each other, one strange and wonderful stunt at a time—a thread that runs through *The Whistler’s Daughter*, available October 1.",
      },
    ],
  },
  {
    slug: "are-you-tied-in",
    title: "Are You Tied In?",
    excerpt:
      "A thousand feet above the ground, I discovered that skill means very little when attention quietly slips away.",
    date: "August 13, 2026",
    category: "Lessons from the Wall",
    readTime: "3 min read",
    image: "/images/dark-shadows.jpg",
    imageAlt:
      "Kippy Hoene standing on a tiny ledge high on the Dark Shadows climbing route, surrounded by sheer rock and a vast drop below.",
    imageCaption:
      "Look closely and you can see the tiny ledge—and me, standing where I realized I was not tied in.",
    content: [
      {
        type: "paragraph",
        text: "Look closely at the photograph and you can see the tiny ledge—and me, standing where I realized I was not tied in.",
      },
      {
        type: "paragraph",
        text: "I was a thousand feet up a route called Dark Shadows when John’s voice cut through the wind.",
      },
      {
        type: "quote",
        text: "Kippy, you’re not tied into anything.",
      },
      {
        type: "paragraph",        text: "For one strange moment, I felt completely calm. My hands were on the rock. My feet were secure. Nothing had changed—except that somewhere along the way, operating on autopilot, I had unclipped from the one thing keeping me alive.",
      },
      {
        type: "paragraph",
        text: "I hadn’t slipped or lost my ability to climb. I had simply stopped paying attention, and my body had continued moving as if the safety line were still there.",
      },
      {
        type: "paragraph",
        text: "For years, I thought the lesson was obvious: check your gear, respect the height, and never become complacent. But eventually, I realized it wasn’t only about climbing.",
      },
      {
        type: "heading",
        text: "It was about attention.",
      },
      {
        type: "paragraph",
        text: "How often are we physically present while our minds are somewhere else? We nod through warnings we aren’t really hearing. We trust what we assume is secure without checking the line. Most of our mistakes don’t begin with a dramatic fall. They begin with a quiet, ordinary unclipping we fail to notice.",
      },
      {
        type: "paragraph",
        text: "That day taught me to ask myself a simple question:",
      },
      {
        type: "quote",
        text: "Am I tied in right now?",
      },
      {
        type: "paragraph",
        text: "Am I fully here—present, attentive, and connected to what I’m doing and to the people around me?",
      },
      {
        type: "paragraph",
        text: "Showing up isn’t enough. We have to show up fully, tied into the moment and ready for whatever move comes next.",
      },
      {
        type: "paragraph",
        text: "*This story is one small piece of* The Whistler’s Daughter, *available October 1. It’s a memoir about learning a new sport nearly every year—and what all that climbing, falling, and getting back up taught me about what truly matters.*",
      },
    ],
  },
  {
    slug: "when-i-stopped-being-embarrassed",
    title: "When I Stopped Being Embarrassed",
    excerpt:
      "What learning alongside much younger athletes taught me about belonging, pride, and being willing to begin again.",
    date: "August 10, 2026",
    category: "Always a Beginner",
    readTime: "2 min read",
    image: "/images/pole-vault-students.jpg",
    imageAlt:
      "Kippy Hoene smiling with four younger pole-vaulting students, each holding a vaulting pole.",
    imageCaption: "My fellow pole vaulters and me—different ages, but all learning together.",
    content: [
      {
        type: "paragraph",
        text: "When I first tried fencing alongside grade-school students, I felt painfully self-conscious. I worried about how ridiculous I must look—a middle-aged woman learning a new sport beside kids.",
      },
      {
        type: "paragraph",
        text: "By the time I took up pole vaulting at fifty-five, something had changed.",
      },
      {
        type: "paragraph",
        text: "My fellow students were much younger, and most of them barely reached my shoulder. But this time, I wasn’t embarrassed. I was proud to be there, using my body, learning something difficult, and sharing the experience with athletes from a completely different generation.",
      },
      {
        type: "paragraph",
        text: "We were all beginners. We all missed jumps, misunderstood instructions, and celebrated when one small piece finally clicked. The age difference no longer separated me from the group—it became part of what made the experience special.",
      },
      {
        type: "image",
        text: "Kippy holding her pole and wearing a medal after a pole-vaulting competition.",
        image: "/images/pole-vault-medal.jpg",
        imageAlt: "Kippy Hoene smiling with a pole-vaulting pole and a medal around her neck.",
        imageCaption: "Still learning, still showing up—and no longer trying to hide.",
      },
      {
        type: "paragraph",
        text: "I took photographs with my fellow vaulters and posted them proudly. That may sound like a small thing, but it marked a real change in me. I had stopped worrying about whether I looked as though I belonged and started appreciating the fact that I had shown up.",
      },
      {
        type: "paragraph",
        text: "That photograph reminds me that belonging doesn’t require everyone to look alike or arrive at the same stage of life. Sometimes you belong simply because you are willing to learn, encourage others, and celebrate alongside them.",
      },
      {
        type: "paragraph",
        text: "*The complete pole-vaulting story appears in* The Whistler’s Daughter.",
      },
    ],
  },
  {
    slug: "the-climb-that-didnt-make-the-book-mt-whitneys-east-face",
    title: "The Climb That Didn’t Make the Book: Mt. Whitney’s East Face",
    excerpt:
      "A fifty-two-pound pack, thirteen pitches of Sierra granite, and the Mt. Whitney climb that never found room in the book.",
    date: "August 9, 2026",
    category: "Beyond the Book",
    readTime: "4 min read",
    image: "/images/mt-whitney-approach.jpg",
    imagePortrait: true,
    imageAlt:
      "Kippy Hoene carrying a large red expedition backpack during the Mt. Whitney approach.",
    imageCaption: "The fifty-two-pound pack: same weight for everyone.",
    content: [
      {
        type: "paragraph",
        text: "Years later, I decided to cash in all that practice on a bigger canvas: the East Face of Mt. Whitney, the highest peak in the lower 48. The plan mixed climbing and mountaineering—thirteen pitches after a load-bearing approach, high, cold, and honest. Our guide, Jeff, issued the standard gear and a pack that hit fifty-two pounds. “Same weight for everyone,” he said. “We adapt as we go.” In my experience, *adapt* is a theory that dies at the first steep section, but I saved that speech for a memoir I’d apparently one day write.",
      },
      {
        type: "image",
        text: "Kippy climbing the exposed granite of Mt. Whitney’s East Face.",
        image: "/images/mt-whitney-east-face.jpeg",
        imageAlt: "Kippy Hoene climbing the exposed granite of Mt. Whitney’s East Face while secured by a rope.",
        imageCaption: "Climbing straight up the side of Mt. Whitney.",
      },
      {
        type: "paragraph",
        text: "The approach was a study in contrasts—wildflowers and willows giving way to talus and ledges that felt like walking a curb on the edge of the sky. Statistics say only a tiny fraction of Whitney climbers die each year, which is comforting right up until you remember that most of them took the easier route. We camped at Iceberg Lake, 12,621 feet up: bitterly cold, nose-to-toes in a tent with a stranger named Don, and not a minute of sleep despite some pharmaceutical optimism.",
      },
      {
        type: "image",
        text: "Climbers crossing an exposed granite ledge on Mt. Whitney.",
        image: "/images/mt-whitney-ledge.jpg",
        imageAlt: "Three climbers wearing backpacks carefully cross a narrow granite ledge high above the valley.",
        imageCaption: "The approach included ledges that felt like walking a curb on the edge of the sky.",
      },
      {
        type: "paragraph",
        text: "Morning brought sticky Sierra granite—white, grippy, perfect. Jeff led, Don followed, I cleaned gear behind them. Pitch 7’s “Fresh Air Traverse” was a postcard of exposure. I loved it. Don froze. To prove the rope would hold, I did the dumbest smart thing I’ve ever done: pushed off into open air, swung out on the line, and chirped, “See? Safe!” Don turned the color of printer paper. Lesson learned—sometimes words are better than demonstrations.",
      },
      {
        type: "paragraph",
        text: "Pitch 8 handed us a run of chimneys: back pressed one way, feet braced the other, hauling the pack up ahead of you like a disobedient suitcase. Each one was its own riddle to solve with your whole body. We topped out into a chorus of startled hikers—most people arrive at that summit by trail, not by climbing straight up the side of it. “Where did you come from?” someone asked. “The side,” I grinned.",
      },
      {
        type: "paragraph",
        text: "By then we were spent, the tent felt impossibly small, and the idea of another sleepless night at altitude sounded worse than just heading down in the dark. Jeff argued for safety and rest. Don and I argued for headlamps and momentum. Two against one won out. Night hiking tasted different up there—pine, cold air, and a sky so star-stamped it felt almost generous, like it knew we’d earned the view. We made it down fine: legs empty, spirits full.",
      },
      {
        type: "paragraph",
        text: "This one didn’t end up in the book—there simply wasn’t room for every mountain. But it’s one of the climbs I think about most, so it felt right to give it a home here instead.",
      },
    ],
  },
  {
    slug: "the-chalkboard-by-the-beach-walkway",
    title: "The Chalkboard by the Beach Walkway: Where the Book’s Quotes Really Came From",
    excerpt:
      "Long before the chapter epigraphs, there was a beat-up sandwich board, a piece of chalk, and a weekly love letter to strangers walking toward the ocean.",
    date: "August 8, 2026",
    category: "Behind the Book",
    readTime: "4 min read",
    image: "/images/chalkboard-audrey-hepburn.jpeg",
    imagePortrait: true,
    imageAlt:
      "A colorful chalkboard featuring the Audrey Hepburn quote: Nothing is impossible, the word itself says I’m possible.",
    imageCaption: "One of the weekly quotes that greeted people on their walk to the beach.",
    content: [
      {
        type: "paragraph",
        text: "Every chapter of *The Whistler’s Daughter* opens with a quote. Readers who get an early copy sometimes ask if I sat down with a book of famous quotations and picked the best twenty-six. I didn’t. They came from a sandwich board on a sidewalk.",
      },
      {
        type: "paragraph",
        text: "For a while, I lived along a walkway that fed straight onto the beach. Every day, a steady stream of people passed by—dog walkers, joggers, moms pushing strollers, tourists still blinking in the sun, people clearly having a rough morning who needed the ocean more than the rest of us. I watched that parade go by for weeks before it occurred to me that I could do something small for it.",
      },
      {
        type: "paragraph",
        text: "So I bought a big chalkboard—the kind restaurants put out front to advertise the soup of the day—and set it up right where the walkway met the sidewalk. Once a week, I’d chalk up a quote. Nothing fancy. Just something that had stuck with me, something that felt like it might land on the right person on the right morning.",
      },
      {
        type: "image",
        text: "A chalkboard near the beach featuring an Isaac Newton quote about the ocean.",
        image: "/images/chalkboard-isaac-newton.jpeg",
        imageAlt: "A colorful chalkboard reading: What I know is a drop. What I don’t know is an ocean.",
        imageCaption: "A little perspective for the walk to the water.",
      },
      {
        type: "paragraph",
        text: "I picked quotes the way you’d pick a song for a friend having a hard week—less about being profound, more about being *useful*. Something to chew on during the walk to the water. Something to carry back.",
      },
      {
        type: "paragraph",
        text: "I never expected anyone to notice. But people did. Neighbors started timing their walks around it. Someone told me once that she changed her whole morning route just to see what the board said that week. A few people started sending me quotes they liked, hoping I’d chalk them up next.",
      },
      {
        type: "paragraph",
        text: "It became this strange, low-key ritual—equal parts creative outlet and love letter to strangers. I was choosing new sports every year by then, chasing that same restless “one more thing” energy in the rest of my life. The chalkboard was quieter than wing-walking or ice climbing, but it scratched the same itch: give people something small and unexpected that might change their day, even a little.",
      },
      {
        type: "image",
        text: "A colorful Winnie-the-Pooh quote on the beach walkway chalkboard.",
        image: "/images/chalkboard-winnie-the-pooh.jpeg",
        imageAlt: "A colorful chalkboard reading: You are braver than you believe, stronger than you seem, smarter than you think.",
        imageCaption: "The board became a quiet weekly encouragement for neighbors and strangers.",
      },
      {
        type: "paragraph",
        text: "When it came time to write the book, and I got to the end of each chapter, I kept circling back to that stack of favorite quotes—some from the board, some I’d collected since. It felt right to let each chapter open the way each week on the walkway used to: with one sentence, meant to set the tone for what came next.",
      },
      {
        type: "paragraph",
        text: "So if a chapter epigraph ever feels like it’s speaking directly to you—that’s not an accident. That’s the whole point. It’s the same thing I was going for with a piece of chalk and a beat-up sandwich board, years before any of this was a book at all.",
      },
    ],
  },
  {
    slug: "the-year-the-mountain-said-no",
    title: "The Year the Mountain Said No: What the Appalachian Trail Taught the Adventure Girls",
    excerpt:
      "Eight friends, a fourteen-year plan, and the New Hampshire storm that taught me the difference between hearing a warning and receiving it.",
    date: "August 6, 2026",
    category: "Adventure Girls",
    readTime: "6 min read",
    image: "/images/adventure-girls-appalachian-trail.jpg",
    imageAlt:
      "The eight Adventure Girls gathered together on a wooded section of the Appalachian Trail.",
    imageCaption: "The Adventure Girls on the Appalachian Trail.",
    content: [
      {
        type: "paragraph",
        text: "It started, like most of my worst and best ideas, in the middle of the Meramec River.",
      },
      {
        type: "paragraph",
        text: "Julie, Beth, and I were floating along on our paddleboards, pretending we were people with endless free time, when I finally said the thing I’d been carrying around for years: “You know what I really want to do someday? Hike the Appalachian Trail.”",
      },
      {
        type: "paragraph",
        text: "Blame Bill Bryson. A Walk in the Woods had planted that idea in my head like a splinter—2,000 miles, fourteen states, thru-hikers who disappear into the woods for six months. With three kids and a business, that version wasn’t happening. But the dream didn’t leave, either.",
      },
      {
        type: "paragraph",
        text: "Julie was the one who cracked it open. “Why don’t you just do part of it?”",
      },
      {
        type: "paragraph",
        text: "I remember sighing. Doing one tiny chunk felt anticlimactic.",
      },
      {
        type: "paragraph",
        text: "Then Beth said, “What if you did different parts? A little each year?”",
      },
      {
        type: "paragraph",
        text: "And just like that, the impossible got small enough to be possible. One section a year. Fourteen years. Fourteen states. I pitched it to the Adventure Girls, and without hesitation, everyone said yes.",
      },
      {
        type: "paragraph",
        text: "I was in heaven. Planning is my love language—I drew maps, built spreadsheets, researched shuttles, studied elevation charts, and pictured us decades later as old women telling these stories from rocking chairs like we’d done something mythic.",
      },
      {
        type: "paragraph",
        text: "Once a year, we weren’t moms or bosses or wives. We were a band of eight hikers with messy buns, blister tape, and snack bags, walking toward the next white blaze and letting everything else fall away for a few days.",
      },
      {
        type: "paragraph",
        text: "On the first night of our very first year, I pulled out a stack of small journals and suggested we each keep one—write down what we were learning, what was changing in our lives.",
      },
      {
        type: "paragraph",
        text: "They looked at me like I’d suggested matching tattoos.",
      },
      {
        type: "paragraph",
        text: "“Statistically,” I told them, “stuff is going to happen to us. We should write it down.”",
      },
      {
        type: "paragraph",
        text: "No one wrote a word that weekend. Or ever. We were standing in the middle of lives that felt strong and solid. We weren’t ready to imagine them cracking.",
      },
      {
        type: "paragraph",
        text: "We were wrong. By our sixth year, the trail would prove just how quickly a strong, solid plan could crack.",
      },
      {
        type: "heading",
        text: "The year the mountain said no",
      },
      {
        type: "paragraph",
        text: "By our sixth year, we’d gotten confident. Maybe too confident. At the New Hampshire trailhead, a sign stopped us cold:",
      },
      {
        type: "quote",
        text: "STOP. The area ahead has the worst weather in America. Many have died there from exposure, even in the summer. Turn back now if the weather is bad.",
      },
      {
        type: "paragraph",
        text: "We read it, nodded, and kept walking. It was summer. It was only drizzling. We were experienced. Famous last words.",
      },
      {
        type: "paragraph",
        text: "By the next morning, at Greenleaf Hut, the young hut host gave us the forecast in that careful, measured way people talk when they’re used to being ignored. “We’re advising most people to stay put.”",
      },
      {
        type: "paragraph",
        text: "We negotiated with her anyway. We don’t mind hiking in rain, we said. She looked at a group of Midwestern women in summer gear and chose her words slowly: “If you leave now, you should be able to make it and take shelter there.”",
      },      {
        type: "paragraph",
        text: "I heard her. I didn’t receive her. I took the one sentence that supported my plan and used it as a permission slip.",
      },
      {
        type: "paragraph",
        text: "The trail that followed wasn’t a trail so much as a mountain range tolerating one. At one point, we hit a chute where water poured straight down over the rocks.",
      },
      {
        type: "paragraph",
        text: "“This can’t be the trail,” I said. “It’s a waterfall.”",
      },
      {
        type: "paragraph",
        text: "Diana climbed up into it anyway to check, waved from above, and—one by one—we followed her up the waterfall, because apparently that was the day now.",
      },
      {
        type: "paragraph",
        text: "By late morning, the group split. Five turned back. Deb, Diana, and I kept climbing.",
      },
      {
        type: "paragraph",
        text: "Above treeline, the weather stopped being miserable and started being dangerous. The wind—we later learned it hit close to hurricane force—turned my raincoat to shreds. Visibility dropped to nothing. A thru-hiker in a kilt appeared out of the fog like a Scottish ghost, yelled, “You’ll be fine, less than an hour!” and vanished back downhill.",
      },
      {
        type: "paragraph",
        text: "That hour became two. At three hours, we realized we’d walked right past the hut, blind in the whiteout.",
      },
      {
        type: "paragraph",
        text: "The plan shrank to something simpler: get below treeline; don’t stop moving. We bushwhacked down through the storm—not what you’re supposed to do, but staying up there was worse—grabbing branches and using headlamps as it got dark.",
      },
      {
        type: "paragraph",
        text: "Sixteen hours after we’d left that morning, we stumbled onto a road and screamed and hugged like we’d summited Everest.",
      },
      {
        type: "heading",
        text: "The part nobody puts on a postcard",
      },
      {
        type: "paragraph",
        text: "Here’s the thing about survival stories: the reunion in your head is all tears and gratitude. The real one was just…human.",
      },
      {
        type: "paragraph",
        text: "We were starving. The other five had already eaten dinner and hadn’t saved us anything.",
      },
      {
        type: "paragraph",
        text: "“I can’t believe you didn’t save us food,” I snapped.",
      },
      {
        type: "paragraph",
        text: "“We thought you were at the hut,” Lisa said.",
      },
      {
        type: "paragraph",
        text: "Voices rose. Everyone had fear stored up like pressure, and it finally had somewhere to go. Our “celebration dinner” the next night didn’t fix it—the jokes stayed barbed for a while.",
      },
      {
        type: "paragraph",
        text: "The trail didn’t kill us. But that trip put a real dent in the fourteen-year plan.",
      },
      {
        type: "paragraph",
        text: "What I’ve come to understand, writing this book, is that the mountain wasn’t really the lesson. The lesson was smaller and less cinematic than that: calm isn’t a feeling you wait around for on a good day. It’s something you practice—listening, noticing, adjusting, staying kind even when your body wants to armor up and push harder. I didn’t have that skill yet at treeline in New Hampshire. I had a stubborn refusal to hear the word no.",
      },
      {
        type: "paragraph",
        text: "I’m still working on it. That’s more or less what this whole book is about.",
      },
      {
        type: "paragraph",
        text: "The full story—this hike and thirty-some other ways I’ve tried to learn something new—is in The Whistler’s Daughter, out September 22 from Avocet Books.",
      },
    ],
  },
  {
    slug: "why-i-keep-beginning",
    title: "Why I Keep Beginning",
    excerpt:
      "Being a beginner is uncomfortable, humbling, and—if you let it be—one of the most expansive ways to move through life.",
    date: "August 6, 2026",
    category: "Always a Beginner",
    readTime: "3 min read",
    paragraphs: [
      "For nearly three decades, I chose one new sport each year. Some came naturally. Most did not. I fell, froze, got lost, laughed at myself, and occasionally wondered what on earth I had been thinking.",
      "The point was never to become the best. It was to keep meeting the part of myself that was still curious, especially when it would have been easier to make my world smaller.",
      "Beginning again taught me that courage rarely arrives before the first step. More often, it catches up somewhere in the middle: after the awkward lesson, the failed attempt, or the moment when turning back would be easier.",
      "This blog is a place for those stories—the adventures, the misadventures, the people I met along the way, and the lessons that followed me home.",
      "Whatever your age or ability, I hope these stories leave you curious about what might still be possible.",
    ],
  },
]

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}
