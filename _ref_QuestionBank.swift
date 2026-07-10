import Foundation

enum QuestionBank {
    static let topics = [
        "Anatomy",
        "Goat Parts",
        "Breeds",
        "Care",
        "Equipment",
        "Health",
        "Nutrition",
        "Showmanship"
    ]

    static let allQuestions: [QuizQuestion] = buildQuestions()

    static func sampleQuestions(for difficulty: Difficulty, limit: Int = 6) -> [QuizQuestion] {
        let matching = allQuestions.filter { $0.difficulty == difficulty }
        return Array(matching.prefix(limit))
    }

    static func categories(for difficulty: Difficulty) -> [String] {
        let categories = allQuestions
            .filter { $0.difficulty == difficulty }
            .map(\.category)
        return Array(Set(categories)).sorted()
    }

    static func questions(forCategory category: String, limit: Int = 6) -> [QuizQuestion] {
        guard limit > 0 else { return [] }

        let groupedByDifficulty = Difficulty.allCases.map { difficulty in
            allQuestions.filter { $0.category == category && $0.difficulty == difficulty }
        }

        var questions: [QuizQuestion] = []
        var questionIndex = 0

        while questions.count < limit {
            var addedQuestion = false

            for group in groupedByDifficulty where questionIndex < group.count {
                questions.append(group[questionIndex])
                addedQuestion = true

                if questions.count == limit {
                    break
                }
            }

            if !addedQuestion {
                break
            }

            questionIndex += 1
        }

        return questions
    }

    static func questions(for difficulty: Difficulty, category: String, limit: Int = 6) -> [QuizQuestion] {
        let matching = allQuestions.filter { $0.difficulty == difficulty && $0.category == category }
        return Array(matching.prefix(limit))
    }

    private static func buildQuestions() -> [QuizQuestion] {
        Difficulty.allCases.flatMap { difficulty in
            topics.flatMap { topic in
                seeds(for: topic, difficulty: difficulty).enumerated().map { offset, seed in
                    seed.makeQuestion(
                        id: "\(difficulty.rawValue)-\(slug(topic))-\(offset + 1)",
                        difficulty: difficulty,
                        category: topic,
                        imageKind: imageKind(for: topic),
                        correctSlot: (offset + difficulty.rawValue.count + topic.count) % 4
                    )
                }
            }
        }
    }

    private static func slug(_ value: String) -> String {
        value.lowercased().replacingOccurrences(of: " ", with: "-")
    }

    private static func imageKind(for topic: String) -> QuestionImageKind {
        switch topic {
        case "Anatomy": .anatomy
        case "Goat Parts": .goatParts
        case "Breeds": .breeds
        case "Care": .water
        case "Equipment": .equipment
        case "Health": .health
        case "Nutrition": .feed
        case "Showmanship": .showmanship
        default: .health
        }
    }

    private static func seeds(for topic: String, difficulty: Difficulty) -> [QuestionSeed] {
        baseSeeds(for: topic, difficulty: difficulty) + supplementalSeeds(for: topic, difficulty: difficulty)
    }

    private static func baseSeeds(for topic: String, difficulty: Difficulty) -> [QuestionSeed] {
        switch (topic, difficulty) {
        case ("Anatomy", .easy):
            [
                QuestionSeed("What is the rumen?", "A stomach compartment", ["A hoof part", "A horn cover", "A type of brush"], "The rumen is one compartment of a goat's digestive system.", "Rumen starts with R, like ruminant."),
                QuestionSeed("Where are a goat's withers?", "At the top of the shoulders", ["Under the chin", "At the tail head", "Inside the hoof"], "The withers are the high point between the shoulders.", "Withers are where the shoulders rise."),
                QuestionSeed("What do goats use hooves for?", "Walking and balance", ["Chewing hay", "Cooling milk", "Growing wool"], "Healthy hooves help goats stand, move, and balance.", "Hooves are the goat's shoes.")
            ]
        case ("Anatomy", .medium):
            [
                QuestionSeed("What does the reticulum help do?", "Move feed in digestion", ["Pump blood", "Filter sunlight", "Grow horns"], "The reticulum works with the rumen during digestion.", "Reticulum and rumen work as a team."),
                QuestionSeed("Which part is the pastern?", "Area above the hoof", ["Top of the head", "Back of the ear", "Center of the belly"], "The pastern is between the hoof and fetlock area.", "Pastern is past the hoof on the way up."),
                QuestionSeed("What is cud?", "Regurgitated feed chewed again", ["A vaccine", "A hoof disease", "A grooming tool"], "Ruminants bring feed back up to chew it more.", "Cud comes back up to chew.")
            ]
        case ("Anatomy", .hard):
            [
                QuestionSeed("Which chamber is called the true stomach?", "Abomasum", ["Rumen", "Reticulum", "Omasum"], "The abomasum is the glandular true stomach.", "A-bo-masum acts like acid stomach."),
                QuestionSeed("What does the omasum mainly do?", "Absorb water and nutrients", ["Make horns grow", "Store ear tags", "Pump milk"], "The omasum helps absorb fluid and nutrients from digesta.", "Omasum sounds like 'oh my, absorb'."),
                QuestionSeed("Why is rumen movement important?", "It helps digestion stay active", ["It trims hooves", "It creates ear wax", "It cools horns"], "Rumen contractions mix feed and move gas and digesta.", "Moving rumen means moving digestion.")
            ]
        case ("Goat Parts", .easy):
            goatPartSeeds([
                .poll,
                .withers,
                .rump
            ], difficulty: difficulty)
        case ("Goat Parts", .medium):
            goatPartSeeds([
                .heartGirth,
                .barrel,
                .flank
            ], difficulty: difficulty)
        case ("Goat Parts", .hard):
            goatPartSeeds([
                .foreUdderAttachment,
                .rearUdderAttachment,
                .medialSuspensoryLigament
            ], difficulty: difficulty)
        case ("Breeds", .easy):
            [
                QuestionSeed("Which breed is famous for meat production?", "Boer", ["Saanen", "Alpine", "Toggenburg"], "Boer goats are widely used as meat goats.", "Boer and burger both begin with B."),
                QuestionSeed("Which breed is known as a dairy goat?", "Saanen", ["Boer", "Kiko", "Spanish"], "Saanens are popular dairy goats.", "Saanen sounds smooth, like milk."),
                QuestionSeed("What are Nubians known for?", "Long ears", ["Tiny horns", "Curly wool", "Blue hooves"], "Nubian goats are easy to spot by their long, floppy ears.", "Nubian ears are noticeable.")
            ]
        case ("Breeds", .medium):
            [
                QuestionSeed("Which dairy breed often has upright ears and many coat colors?", "Alpine", ["Boer", "Myotonic", "Kiko"], "Alpines are dairy goats with upright ears and varied markings.", "Alpine goats stand alert like mountain goats."),
                QuestionSeed("Which breed is known for very small or absent external ears?", "LaMancha", ["Nubian", "Saanen", "Spanish"], "LaManchas are recognized by their tiny ear types.", "LaMancha means little ear clue."),
                QuestionSeed("Which breed is often selected for hardiness in meat herds?", "Kiko", ["Toggenburg", "Oberhasli", "Saanen"], "Kikos are known for hardiness and meat production traits.", "Kiko keeps going.")
            ]
        case ("Breeds", .hard):
            [
                QuestionSeed("Which Swiss dairy breed is usually chamoisee colored?", "Oberhasli", ["Boer", "Kiko", "Myotonic"], "Oberhaslis are known for a reddish bay chamoisee pattern.", "Oberhasli often has that warm red-brown look."),
                QuestionSeed("Which breed is known for stiffening or fainting when startled?", "Myotonic", ["Saanen", "Alpine", "Nubian"], "Myotonic goats can stiffen because of a genetic muscle condition.", "Myo means muscle."),
                QuestionSeed("Which dairy breed is usually light fawn to dark chocolate with white markings?", "Toggenburg", ["Spanish", "Boer", "Kiko"], "Toggenburgs are a Swiss dairy breed with distinct markings.", "Toggenburg has tidy dairy markings.")
            ]
        case ("Care", .easy):
            [
                QuestionSeed("How often should clean water be available?", "All the time", ["Only at night", "Twice a week", "Only after shows"], "Goats need fresh water available throughout the day.", "Water is an always chore."),
                QuestionSeed("Why should bedding stay dry?", "To reduce health problems", ["To make horns shiny", "To color the coat", "To replace feed"], "Dry bedding helps reduce odor, hoof issues, and illness risk.", "Dry bed, healthier herd."),
                QuestionSeed("What should you check daily?", "Feed, water, and attitude", ["Only ear tags", "Only paint color", "Only ribbons"], "Daily checks help you catch problems early.", "Look for food, water, and feelings.")
            ]
        case ("Care", .medium):
            [
                QuestionSeed("Why is quarantine useful for new goats?", "It helps prevent disease spread", ["It makes goats taller", "It changes breed type", "It removes horns"], "Separating new animals gives time to watch for illness.", "New goat, short timeout."),
                QuestionSeed("Why trim hooves regularly?", "To prevent overgrowth and lameness", ["To improve milk flavor", "To make ears longer", "To stop chewing"], "Overgrown hooves can hurt movement and soundness.", "Hoof care keeps steps square."),
                QuestionSeed("What does good shelter provide?", "Dryness, shade, and wind protection", ["Candy storage", "Unlimited grain", "A swimming pool"], "Shelter protects goats from weather stress.", "Shelter blocks wet, wind, and too much sun.")
            ]
        case ("Care", .hard):
            [
                QuestionSeed("Why keep health records?", "To track treatments and patterns", ["To decorate pens", "To replace feed labels", "To count clouds"], "Records support better care decisions and show requirements.", "Records remember what people forget."),
                QuestionSeed("What is biosecurity?", "Steps that reduce disease entry or spread", ["A showmanship pose", "A feed scoop size", "A coat pattern"], "Biosecurity includes cleaning, isolation, and limiting exposure.", "Biosecurity means block bugs."),
                QuestionSeed("Why avoid overcrowding?", "It reduces stress and disease risk", ["It makes goats louder", "It shortens tails", "It changes ear shape"], "Crowding can increase stress, fighting, parasites, and illness.", "More space means less stress.")
            ]
        case ("Equipment", .easy):
            [
                QuestionSeed("What is a collar used for?", "Leading and control", ["Measuring milk", "Trimming horns", "Mixing minerals"], "A collar helps guide a goat safely.", "Collar means control."),
                QuestionSeed("Which tool can loosen dirt and hair?", "Curry comb", ["Stapler", "Paint brush", "Socket wrench"], "A curry comb helps with grooming.", "Curry comb circles through the coat."),
                QuestionSeed("What should equipment be after use?", "Clean and stored safely", ["Hidden in feed", "Left in mud", "Thrown in water"], "Clean equipment lasts longer and prevents problems.", "Clean tools are ready tools.")
            ]
        case ("Equipment", .medium):
            [
                QuestionSeed("Why use hoof trimmers carefully?", "To avoid cutting too deep", ["To remove ear tags", "To weigh hay", "To test milk"], "Cutting too deep can cause pain and bleeding.", "Trim little by little."),
                QuestionSeed("What does a show chain help with?", "Presentation and control", ["Vaccination timing", "Milk cooling", "Feed mixing"], "Show chains help handlers present goats neatly.", "Chain guides, handler decides."),
                QuestionSeed("Why should syringes and needles be handled safely?", "They can injure or spread disease", ["They groom hair", "They measure height", "They cool water"], "Sharps need careful handling and disposal.", "Sharps need smart hands.")
            ]
        case ("Equipment", .hard):
            [
                QuestionSeed("Why disinfect shared equipment?", "To reduce germ transfer", ["To increase horn length", "To improve ribbon color", "To sweeten feed"], "Shared tools can move germs between animals.", "Shared tool, clean rule."),
                QuestionSeed("What is a stanchion useful for?", "Holding a goat steady", ["Counting rumen chambers", "Changing breed", "Cooling vaccines"], "A stanchion can help with milking, trimming, or grooming.", "Stanchion means stand still."),
                QuestionSeed("Why calibrate a scale?", "To get accurate weights", ["To sharpen clippers", "To wash buckets", "To train ears"], "Accurate weights support feeding, dosing, and records.", "Scale truth starts with calibration.")
            ]
        case ("Health", .easy):
            [
                QuestionSeed("What is one sign a goat may be sick?", "Not eating normally", ["Bright eyes", "Chewing cud", "Walking calmly"], "Loss of appetite can be an early warning sign.", "If appetite drops, pay attention."),
                QuestionSeed("Why observe goats every day?", "To notice changes early", ["To count clouds", "To make horns grow", "To color bedding"], "Early changes can help you respond sooner.", "Daily eyes catch little lies."),
                QuestionSeed("Who should help with serious health problems?", "A veterinarian", ["A scoreboard", "A weather app", "A ribbon judge"], "Veterinarians diagnose and treat serious issues.", "Vet for health threats.")
            ]
        case ("Health", .medium):
            [
                QuestionSeed("What is a normal adult goat temperature range?", "101.5-103.5 F", ["95-97 F", "106-108 F", "110-112 F"], "Goats normally run warmer than humans.", "Goat temps start just over 101."),
                QuestionSeed("What does FAMACHA help monitor?", "Anemia risk", ["Horn length", "Milk flavor", "Ear tag color"], "FAMACHA uses lower eyelid color as a parasite anemia tool.", "FAMACHA checks the face near the eye."),
                QuestionSeed("What is CDT commonly used for?", "Clostridial disease and tetanus protection", ["Hoof coloring", "Breed registration", "Grooming hair"], "CDT is a common vaccine category for goats.", "The T can remind you of tetanus.")
            ]
        case ("Health", .hard):
            [
                QuestionSeed("Why follow medication withdrawal times?", "To keep food products safe", ["To make goats sleep", "To improve ear tags", "To change breeds"], "Withdrawal times help prevent unsafe residues.", "Withdrawal means wait."),
                QuestionSeed("What can pale eyelids suggest?", "Possible anemia", ["Perfect hydration", "Longer horns", "Extra milk"], "Pale membranes may indicate anemia and need attention.", "Pale can point to parasite problems."),
                QuestionSeed("Why avoid underdosing dewormer?", "It can encourage resistance", ["It changes coat color", "It trims hooves", "It cools water"], "Incorrect dosing can contribute to parasite resistance.", "Right dose helps keep tools useful.")
            ]
        case ("Nutrition", .easy):
            [
                QuestionSeed("What is forage?", "Plants goats eat, like hay or pasture", ["A grooming spray", "A hoof tool", "A show ribbon"], "Forage is a key part of goat diets.", "Forage is food from fields."),
                QuestionSeed("Why introduce feed changes slowly?", "To protect digestion", ["To lengthen ears", "To grow horns", "To clean buckets"], "Sudden changes can upset the rumen.", "Slow feed changes keep rumens steady."),
                QuestionSeed("What should minerals be made for?", "Goats", ["Cats", "Fish", "Parrots"], "Goats have specific mineral needs.", "Goat minerals are for goats.")
            ]
        case ("Nutrition", .medium):
            [
                QuestionSeed("Which mineral is especially important but must be balanced?", "Copper", ["Caffeine", "Table sugar", "Cocoa"], "Goats need copper, but amounts should fit local guidance.", "Copper supports condition."),
                QuestionSeed("What does body condition scoring estimate?", "Fat and muscle cover", ["Exact age", "Horn strength", "Ear tag number"], "Condition scoring helps judge if a goat is thin, ideal, or heavy.", "Condition is cover you can feel."),
                QuestionSeed("Why is roughage important?", "It supports rumen function", ["It sharpens horns", "It colors eyes", "It replaces water"], "Roughage helps keep the rumen working.", "Roughage runs the rumen.")
            ]
        case ("Nutrition", .hard):
            [
                QuestionSeed("Why balance calcium and phosphorus?", "To support urinary and bone health", ["To change ear shape", "To clean hooves", "To count kids"], "Mineral balance matters, especially for growing and male goats.", "Ca:P is a balance pair."),
                QuestionSeed("What can too much grain cause?", "Digestive upset", ["Longer horns", "Better ear tags", "Cleaner buckets"], "Excess grain can disrupt rumen health.", "More grain is not always more gain."),
                QuestionSeed("Why test hay when possible?", "To know nutrient quality", ["To choose ribbon color", "To measure horns", "To wash collars"], "Hay tests help match feed to animal needs.", "Test hay, feed smarter.")
            ]
        case ("Showmanship", .easy):
            [
                QuestionSeed("Where should your attention be in the ring?", "On the judge", ["On your phone", "On the exit gate", "On the crowd"], "Good showmanship means watching the judge and your goat.", "Judge first, goat ready."),
                QuestionSeed("How should you move with your goat?", "Calmly and smoothly", ["By running fast", "By dragging", "By spinning"], "Calm movement helps the goat show well.", "Smooth steps show confidence."),
                QuestionSeed("What should your goat look like?", "Clean and prepared", ["Muddy", "Untouched", "Hidden"], "A clean, prepared goat helps show care and effort.", "Clean goat, clear pride.")
            ]
        case ("Showmanship", .medium):
            [
                QuestionSeed("Why set the goat's feet?", "To present balance and structure", ["To make it sleep", "To count teeth", "To change breed"], "Proper foot placement helps the judge evaluate the goat.", "Feet frame the goat."),
                QuestionSeed("What should you do when the judge moves?", "Adjust so the judge can see the goat", ["Block the view", "Leave the ring", "Stop watching"], "Handlers should keep the goat presented from the judge's view.", "Move with the judge's view."),
                QuestionSeed("Why practice at home?", "To build calm habits", ["To skip feeding", "To avoid grooming", "To hide questions"], "Practice helps both handler and goat feel prepared.", "Practice makes the ring familiar.")
            ]
        case ("Showmanship", .hard):
            [
                QuestionSeed("What does bracing mean in meat goat showmanship?", "Teaching the goat to push lightly against pressure", ["Letting it sleep", "Feeding grain", "Washing hooves"], "Bracing can help present muscle and structure when done correctly.", "Brace means balanced pressure."),
                QuestionSeed("Why switch sides around the judge?", "To avoid blocking the judge's view", ["To confuse the goat", "To hide the collar", "To count steps"], "Good handlers stay aware of sight lines.", "Never be the wall between judge and goat."),
                QuestionSeed("What should answers to judge questions be?", "Clear and respectful", ["Silent and hidden", "Random guesses", "Only jokes"], "Knowledge and respect both matter in showmanship.", "Answer like you practiced.")
            ]
        default:
            []
        }
    }

    private static func supplementalSeeds(for topic: String, difficulty: Difficulty) -> [QuestionSeed] {
        switch (topic, difficulty) {
        case ("Anatomy", .easy):
            [
                QuestionSeed("A younger member says goats chew hay once and swallow it for good. What correction helps most?", "Goats bring feed back up and rechew cud", ["Goats digest like chickens", "Goats only digest grain", "Goats do not need forage"], "Goats are ruminants, so rechewing cud is part of normal digestion.", "Cud comes back so feed can be chewed better."),
                QuestionSeed("During a hoof check, which area most affects whether a goat stands and walks comfortably?", "The hoof and pastern area", ["The poll and ears", "The tail and rump", "The muzzle and lips"], "Hooves and pasterns support movement, balance, and soundness.", "Feet first: sound hooves help sound steps.")
            ]
        case ("Anatomy", .medium):
            [
                QuestionSeed("A goat looks full on the left side after a sudden feed change. Which system should you think about first?", "Digestive system", ["Respiratory system", "Reproductive system", "Nervous system"], "The rumen sits on the goat's left side and can show digestive trouble.", "Left-side fullness points your mind to the rumen."),
                QuestionSeed("Why does knowing body parts help during skill-a-thon and showmanship?", "It helps you explain structure and answer judge questions", ["It replaces daily care", "It guarantees a blue ribbon", "It lets you skip grooming"], "Body-part knowledge helps handlers understand what they are seeing and communicate clearly.", "Name the part, explain the purpose.")
            ]
        case ("Anatomy", .hard):
            [
                QuestionSeed("A question asks which stomach chamber is glandular. What reasoning points to the answer?", "The abomasum works most like the true stomach", ["The rumen stores ear tags", "The omasum grows horns", "The reticulum pumps blood"], "The abomasum uses glandular digestion, so it is often called the true stomach.", "Abomasum acts acidy, like a true stomach."),
                QuestionSeed("Why can a goat that stops chewing cud be worth watching closely?", "It can signal rumen upset or illness", ["It means the goat is finished growing", "It proves the goat needs no water", "It always means the goat is sleeping"], "Cud chewing is normal rumen behavior, so a change can be an early warning sign.", "No cud can mean the rumen needs attention.")
            ]
        case ("Goat Parts", .easy):
            goatPartSeeds([
                .brisket,
                .pastern
            ], difficulty: difficulty)
        case ("Goat Parts", .medium):
            goatPartSeeds([
                .chine,
                .loin
            ], difficulty: difficulty)
        case ("Goat Parts", .hard):
            goatPartSeeds([
                .hock,
                .stifle
            ], difficulty: difficulty)
        case ("Breeds", .easy):
            [
                QuestionSeed("A dairy-type goat has long, pendulous ears. Which breed clue fits best?", "Nubian", ["Saanen", "LaMancha", "Boer"], "Nubians are dairy goats commonly recognized by long, floppy ears.", "Nubian ears are noticeable."),
                QuestionSeed("A white dairy goat is described as strong in milk production. Which breed should you consider first?", "Saanen", ["Kiko", "Spanish", "Myotonic"], "Saanens are a major dairy breed and are commonly white or light colored.", "Saanen sounds smooth, like milk.")
            ]
        case ("Breeds", .medium):
            [
                QuestionSeed("Why should you avoid judging a goat only by its breed name?", "Individuals can vary a lot within a breed", ["Breed names never matter", "All goats in one breed are identical", "Only coat color matters"], "Breed traits are useful clues, but individual quality and health still matter.", "Breed is a clue, not the whole answer."),
                QuestionSeed("If your project goal is milk, which group should you compare first?", "Dairy breeds", ["Fiber breeds", "Pack goats only", "Companion goats only"], "Breed purpose should match the project goal before you compare individual animals.", "Milk goal, dairy group.")
            ]
        case ("Breeds", .hard):
            [
                QuestionSeed("A skill-a-thon station asks for an example of a fiber goat breed. Which one fits?", "Angora", ["Boer", "Saanen", "Kiko"], "Angora goats are known for fiber production.", "Angora adds fiber to the answer."),
                QuestionSeed("Why compare a breed's purpose before choosing a project animal?", "Breed strengths should match the project goal", ["It makes feed unnecessary", "It removes the need for records", "It makes every goat show the same"], "A meat, dairy, fiber, or showmanship project may need different breed strengths.", "Pick purpose before picking breed.")
            ]
        case ("Care", .easy):
            [
                QuestionSeed("You notice the water bucket is empty at noon. What is the best first action?", "Refill it with clean water right away", ["Wait until tomorrow", "Add grain instead", "Ignore it if hay is available"], "Clean water should be available throughout the day.", "Water is an always chore."),
                QuestionSeed("Why check attitude along with feed and water each day?", "Behavior changes can show problems early", ["It changes the goat's breed", "It replaces hoof care", "It makes bedding dry"], "A goat acting dull, separate, or unusual may need closer attention.", "Know normal so changes stand out.")
            ]
        case ("Care", .medium):
            [
                QuestionSeed("A new goat arrives before fair season. What first management step protects the rest of the herd?", "Keep it separated and observe it", ["Put it straight into the main pen", "Share all equipment immediately", "Skip health checks if it looks friendly"], "Isolation gives time to watch for illness before exposing the herd.", "New arrivals get a watch period."),
                QuestionSeed("Why clean feeders instead of only adding more feed?", "Dirty feeders can reduce intake and spread germs", ["It makes horns grow", "It replaces minerals", "It changes coat color"], "Clean feeding areas support appetite and reduce avoidable health risks.", "Clean feeder, cleaner eating.")
            ]
        case ("Care", .hard):
            [
                QuestionSeed("Records show hoof problems keep happening in wet pens. What management link should you make?", "Moisture and hoof health are connected", ["Wet pens improve hoof strength", "Hoof issues are only about breed", "Records do not help care"], "Damp conditions can contribute to hoof trouble, so pen management matters.", "Wet ground can mean sore feet."),
                QuestionSeed("Why write down treatments instead of trusting memory?", "Records support safe withdrawal times and care decisions", ["Records replace the veterinarian", "Records make goats eat less", "Records change the medicine"], "Treatment records help track dates, doses, patterns, and food-safety timing.", "Records remember what people forget.")
            ]
        case ("Equipment", .easy):
            [
                QuestionSeed("Before grooming a dusty goat, which tool would you reach for to loosen surface dirt?", "Curry comb", ["Milk strainer", "Ear tagger", "Feed scoop"], "A curry comb helps loosen dirt and hair before finer grooming.", "Curry comb circles through the coat."),
                QuestionSeed("Why put clippers, combs, and collars away clean?", "They stay safer and ready for the next use", ["They turn into show ribbons", "They replace feed", "They sharpen hooves"], "Clean, stored equipment lasts longer and is easier to use safely.", "Clean tools are ready tools.")
            ]
        case ("Equipment", .medium):
            [
                QuestionSeed("A goat resists hoof trimming. Which setup can make the job safer?", "Use a steady stand or a calm helper", ["Trim while running", "Use dull trimmers", "Stand in loose mud"], "Safe restraint helps protect both the goat and the handler.", "Steady goat, safer trim."),
                QuestionSeed("Why choose a collar that fits correctly?", "It improves control without unsafe pressure", ["It changes the goat's breed", "It measures body temperature", "It replaces a feed pan"], "A good fit helps handlers guide the goat while avoiding discomfort or slipping.", "Fit matters for control and comfort.")
            ]
        case ("Equipment", .hard):
            [
                QuestionSeed("Why disinfect shared equipment between animals at a clinic or show?", "To reduce disease transfer", ["To increase milk butterfat", "To grow longer ears", "To make feed sweeter"], "Shared tools can carry germs from one animal to another.", "Shared tool, clean rule."),
                QuestionSeed("A scale gives a different weight each time for the same goat. What should you check first?", "Calibration and level surface", ["Coat color", "Ear shape", "Show chain color"], "Accurate weights depend on a properly set scale and stable surface.", "Level scale, better numbers.")
            ]
        case ("Health", .easy):
            [
                QuestionSeed("A goat stands away from the group and skips feed. What should you do first?", "Observe closely and ask for help if it continues", ["Assume it is training", "Give extra candy", "Ignore it for a week"], "Changes in appetite or behavior can be early signs of illness.", "Quiet plus no appetite deserves attention."),
                QuestionSeed("Why learn what your goat acts like on normal days?", "Changes are easier to spot", ["It replaces clean water", "It makes vaccines unnecessary", "It proves the goat cannot get sick"], "Knowing normal behavior helps you notice when something is off.", "Normal is your comparison.")
            ]
        case ("Health", .medium):
            [
                QuestionSeed("Why does FAMACHA focus on lower eyelid color?", "It helps estimate anemia risk", ["It measures horn length", "It predicts milk flavor", "It identifies every disease"], "Lower eyelid color can help trained users screen for anemia risk linked with barber pole worms.", "Eye color can hint at anemia."),
                QuestionSeed("A goat coughs once but eats and acts normally. What is a sensible response?", "Monitor for repeated signs or other symptoms", ["Panic immediately", "Stop all water", "Ignore every future cough"], "One mild sign may simply need observation, but patterns or added symptoms matter.", "Watch for patterns, not panic.")
            ]
        case ("Health", .hard):
            [
                QuestionSeed("Why can treating every goat the same for parasites be a problem?", "It can encourage drug resistance", ["It makes goats too clean", "It prevents record keeping", "It changes breed traits"], "Targeted parasite decisions help preserve treatment effectiveness.", "Treat smart to keep treatments working."),
                QuestionSeed("Why connect pale eyelids with parasite risk in goats?", "Blood-feeding worms can cause anemia", ["Parasites always change horn shape", "Pale eyelids mean perfect health", "Parasites only affect coat color"], "Barber pole worms can cause blood loss, and pale membranes may reflect anemia.", "Pale can point to parasite pressure.")
            ]
        case ("Nutrition", .easy):
            [
                QuestionSeed("A goat has hay but no clean water. What is missing from basic nutrition?", "Fresh water", ["A show chain", "A ribbon", "A curry comb"], "Water is essential and should be part of daily nutrition checks.", "Feed and water go together."),
                QuestionSeed("Why is hay or pasture more than just filler in a goat diet?", "Forage supports rumen function", ["It replaces all minerals", "It makes hooves trim themselves", "It changes the goat's breed"], "Forage keeps the rumen working and is a key part of goat nutrition.", "Forage fuels the rumen.")
            ]
        case ("Nutrition", .medium):
            [
                QuestionSeed("Why should grain increases be gradual?", "The rumen needs time to adapt", ["It makes ears longer", "It removes the need for hay", "It guarantees faster showing"], "Sudden feed changes can upset digestion, especially in the rumen.", "Slow changes keep rumens steady."),
                QuestionSeed("A goat is thin even though it eats. What should you check besides feed amount?", "Parasites, teeth, and feed quality", ["Only collar color", "Only ribbon history", "Only horn shape"], "Thin condition can come from health, dental, parasite, or diet-quality issues.", "Thin goat: check more than the scoop.")
            ]
        case ("Nutrition", .hard):
            [
                QuestionSeed("Why can too much grain be risky even when a goat needs more energy?", "It can upset rumen balance", ["It always improves hoof shape", "It prevents parasites", "It replaces clean water"], "High grain amounts or sudden changes can disrupt normal rumen function.", "More grain is not always more gain."),
                QuestionSeed("Why match feed to age, pregnancy, growth, or milk production?", "Nutrient needs change by class", ["Every goat needs the exact same ration", "Class only affects ear tags", "Feed never changes with production"], "Different classes of goats have different nutrient demands.", "Life stage changes the feed plan.")
            ]
        case ("Showmanship", .easy):
            [
                QuestionSeed("A judge walks around your goat. What should you keep doing?", "Keep the goat set and the judge's view clear", ["Turn away from the judge", "Block the goat with your body", "Leave the ring"], "Good handlers stay aware of the judge while keeping the animal presented.", "Show the goat, do not hide it."),
                QuestionSeed("Why practice leading before the show?", "Calm habits make the ring smoother", ["Practice replaces feeding", "It changes the goat's breed", "It guarantees no questions"], "Regular practice helps both handler and goat stay calmer during showmanship.", "Practice makes the ring familiar.")
            ]
        case ("Showmanship", .medium):
            [
                QuestionSeed("Your goat steps out of position. What is better than yanking the lead?", "Calmly reset the feet", ["Drag the goat sideways", "Stop watching the judge", "Drop the lead"], "Calm corrections help maintain control and presentation.", "Reset, do not wrestle."),
                QuestionSeed("Why learn project knowledge for showmanship?", "Judges may ask care and management questions", ["It replaces grooming", "It makes equipment optional", "It lets you ignore rules"], "Showmanship includes both animal presentation and understanding your project.", "Good handlers know and show.")
            ]
        case ("Showmanship", .hard):
            [
                QuestionSeed("You are standing between the judge and your goat. What is the main problem?", "You are blocking the judge's view", ["You are improving the view", "You are checking minerals", "You are weighing the goat"], "Advanced handlers move so the judge can see the goat clearly.", "Never become the judge's wall."),
                QuestionSeed("Why should hard judge questions be answered honestly?", "Good showmanship includes respect and knowledge", ["A wild guess is always better", "Silence earns more points", "Wrong answers cannot matter"], "Clear, respectful answers show maturity even when you are not completely sure.", "Honesty shows confidence and care.")
            ]
        default:
            []
        }
    }

    private static func goatPartSeeds(_ parts: [GoatPart], difficulty: Difficulty) -> [QuestionSeed] {
        parts.map { part in
            QuestionSeed(
                goatPartPrompt(for: difficulty),
                part.displayName,
                goatPartDistractors(for: part, difficulty: difficulty),
                "\(part.displayName) is the labeled part on the dairy goat diagram.",
                part.memoryClue,
                visualPrompt: GoatPartVisualPrompt(targetPart: part)
            )
        }
    }

    private static func goatPartPrompt(for difficulty: Difficulty) -> String {
        switch difficulty {
        case .easy:
            "Which goat part is the arrow pointing to?"
        case .medium:
            "Study the dairy goat diagram. Which labeled body part is being pointed out?"
        case .hard:
            "On this dairy goat diagram, which more specific structural term matches the pointer?"
        }
    }

    private static func goatPartDistractors(for part: GoatPart, difficulty: Difficulty) -> [String] {
        let easyPool = [
            GoatPart.poll,
            .withers,
            .rump,
            .brisket,
            .pastern
        ]
        let mediumPool = [
            GoatPart.chine,
            .loin,
            .heartGirth,
            .barrel,
            .flank,
            .withers,
            .rump
        ]
        let hardPool = [
            GoatPart.foreUdderAttachment,
            .rearUdderAttachment,
            .medialSuspensoryLigament,
            .hock,
            .stifle,
            .pastern,
            .flank
        ]

        let pool: [GoatPart]
        switch difficulty {
        case .easy:
            pool = easyPool
        case .medium:
            pool = mediumPool
        case .hard:
            pool = hardPool
        }

        return pool
            .filter { $0 != part }
            .prefix(3)
            .map(\.displayName)
    }
}

private struct QuestionSeed {
    let prompt: String
    let answer: String
    let distractors: [String]
    let explanation: String
    let memoryTip: String
    let visualPrompt: GoatPartVisualPrompt?

    init(
        _ prompt: String,
        _ answer: String,
        _ distractors: [String],
        _ explanation: String,
        _ memoryTip: String,
        visualPrompt: GoatPartVisualPrompt? = nil
    ) {
        self.prompt = prompt
        self.answer = answer
        self.distractors = distractors
        self.explanation = explanation
        self.memoryTip = memoryTip
        self.visualPrompt = visualPrompt
    }

    func makeQuestion(
        id: String,
        difficulty: Difficulty,
        category: String,
        imageKind: QuestionImageKind,
        correctSlot: Int
    ) -> QuizQuestion {
        var choices = refinedDistractors(for: difficulty, category: category)
        let slot = min(max(correctSlot, 0), choices.count)
        choices.insert(answer, at: slot)

        return QuizQuestion(
            id: id,
            difficulty: difficulty,
            category: category,
            prompt: prompt,
            choices: choices,
            correctAnswerIndex: slot,
            explanation: explanation,
            memoryTip: memoryTip,
            imageKind: imageKind,
            visualPrompt: visualPrompt
        )
    }

    private func refinedDistractors(for difficulty: Difficulty, category: String) -> [String] {
        guard difficulty != .easy else { return distractors }

        var refined: [String] = []
        var fallbackIndex = 0
        let fallback = plausibleDistractorPool(for: category, difficulty: difficulty)

        for distractor in distractors {
            let candidate = isObviouslyWrong(distractor)
                ? nextFallback(from: fallback, startIndex: &fallbackIndex, excluding: refined + [answer])
                : distractor

            if !refined.contains(candidate), candidate != answer {
                refined.append(candidate)
            }
        }

        while refined.count < 3 {
            refined.append(nextFallback(from: fallback, startIndex: &fallbackIndex, excluding: refined + [answer]))
        }

        return Array(refined.prefix(3))
    }

    private func isObviouslyWrong(_ value: String) -> Bool {
        let lowercased = value.lowercased()
        let obviousFragments = [
            "horn",
            "ear tag",
            "ribbon",
            "cloud",
            "candy",
            "swimming",
            "paint",
            "breed type",
            "coat color",
            "bucket",
            "phone",
            "jokes",
            "sleep",
            "shortens tails",
            "cools",
            "scoop size",
            "grooming hair",
            "count steps",
            "guarantees",
            "exact same",
            "every goat",
            "skip"
        ]
        return obviousFragments.contains { lowercased.contains($0) }
    }

    private func plausibleDistractorPool(for category: String, difficulty: Difficulty) -> [String] {
        switch category {
        case "Anatomy":
            [
                "It supports normal rumen fill",
                "It helps evaluate body structure",
                "It describes another digestive chamber",
                "It relates to hoof and leg soundness",
                "It affects how feed moves through the gut"
            ]
        case "Breeds":
            [
                "Alpine",
                "LaMancha",
                "Toggenburg",
                "Oberhasli",
                "Nubian"
            ]
        case "Care":
            [
                "It lowers stress during handling",
                "It helps spot health changes sooner",
                "It keeps pens drier and cleaner",
                "It supports safer feeding routines",
                "It reduces avoidable exposure"
            ]
        case "Equipment":
            [
                "It improves handling safety",
                "It keeps measurements consistent",
                "It reduces contamination between animals",
                "It helps restrain the goat calmly",
                "It protects both handler and goat"
            ]
        case "Health":
            [
                "Respiratory irritation",
                "Digestive upset",
                "Parasite pressure",
                "Dehydration risk",
                "Pain or lameness"
            ]
        case "Nutrition":
            [
                "Rumen balance",
                "Body condition",
                "Forage quality",
                "Mineral balance",
                "Life-stage nutrient needs"
            ]
        case "Showmanship":
            [
                "It keeps the judge's sight line open",
                "It presents balance and structure",
                "It keeps the goat calm and controlled",
                "It shows project knowledge",
                "It supports a cleaner ring pattern"
            ]
        default:
            difficulty == .hard
                ? ["A closely related structural term", "A nearby body region", "A similar dairy conformation term"]
                : ["A nearby body part", "A related goat term", "Another labeled region"]
        }
    }

    private func nextFallback(from values: [String], startIndex: inout Int, excluding excluded: [String]) -> String {
        guard !values.isEmpty else { return "Another similar answer" }

        for offset in 0..<values.count {
            let candidate = values[(startIndex + offset) % values.count]
            if !excluded.contains(candidate) {
                startIndex = startIndex + offset + 1
                return candidate
            }
        }

        startIndex += 1
        return values[(startIndex - 1) % values.count]
    }
}
