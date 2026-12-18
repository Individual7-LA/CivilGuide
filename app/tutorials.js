// Level 1-10 item tutorials. Level 1 is the simplest; level 10 is the hardest and gives the best result.
// Each step: [title, what to do]. Images: put a picture at img/<item>-<level>-<step>.jpg
// (for example img/water-4-2.jpg) and it shows up in that step automatically.
// Each step also shows a ready-made prompt you can paste into an image generator.

const TUTORIALS = {
  meat: {
    name: "Meat",
    from: "Steak",
    color: "#e0604a",
    icon: "food",
    levels: [
      {
        t: "Hand-line fishing",
        needs: ["Fishing line", "Small hooks", "Worms or bait", "A stick to wind the line"],
        steps: [
          [
            "Find bait",
            "Dig in damp soil under logs and rocks for worms. Keep them in a can with a little wet soil.",
          ],
          [
            "Tie on the hook",
            "Thread the line through the hook eye, wrap it around itself five times, pass it back through the small loop and pull tight.",
          ],
          [
            "Bait and cast",
            "Thread a worm onto the hook. Drop it near weeds, logs or deep pools, where fish hide. Early morning and evening work best.",
          ],
          [
            "Set the hook",
            "When you feel a tug, pull up firmly once, then bring the fish in with steady hand-over-hand pulls.",
          ],
          [
            "Clean the fish",
            "Scrape off the scales, cut the belly open from the vent to the gills, pull out the guts and rinse. Keep it cold until you cook it.",
          ],
        ],
        safety: "Check your local fishing rules. Many places need a license.",
      },
      {
        t: "Catching crayfish",
        needs: ["A bucket", "A small net", "String", "Bait (fish scraps or bacon)"],
        steps: [
          [
            "Find a creek",
            "Look for slow, clear creeks with lots of flat rocks. Crayfish hide under them in the day.",
          ],
          [
            "Bait a string",
            "Tie bait to a string and lower it near the rocks. Wait a few minutes for a crayfish to grab on.",
          ],
          [
            "Lift slowly",
            "Lift the string very slowly and slide the net under the crayfish before it lets go.",
          ],
          [
            "Keep them alive",
            "Put them in a bucket of cool creek water in the shade until you are ready to cook.",
          ],
          [
            "Cook them",
            "Drop them into boiling salted water. They are done when the shells turn bright red and the tail meat is white all the way through.",
          ],
        ],
        safety: "Only take crayfish from clean water, and check local catch rules.",
      },
      {
        t: "Building a fish trap",
        needs: ["A large plastic bottle", "Knife", "Cord or wire", "Stones", "Bait"],
        steps: [
          [
            "Cut the bottle",
            "Cut the top third off a large bottle, just where it starts to narrow.",
          ],
          [
            "Make the funnel",
            "Turn the top piece around and push it into the bottle, so the neck points inside. Fish swim in but cannot find the way out.",
          ],
          [
            "Tie it together",
            "Poke holes through both pieces and tie them with cord or wire. Add a few small holes so water flows through.",
          ],
          [
            "Bait and sink it",
            "Put bait inside, add stones so it sinks, and tie a cord to the bank.",
          ],
          ["Check it often", "Check the trap at least twice a day so the catch stays fresh."],
        ],
        safety:
          "Fish traps are banned or limited in many areas. Check the rules where you live first.",
      },
      {
        t: "Raising chickens",
        needs: ["A coop and run", "Chicks", "Heat lamp", "Feeder and waterer", "Chick feed"],
        steps: [
          [
            "Build a safe coop",
            "Give each bird about 4 square feet inside. Cover every opening with hardware cloth, because raccoons and foxes can tear through chicken wire.",
          ],
          [
            "Brood the chicks",
            "Keep chicks under a heat lamp at about 95°F (35°C) for the first week, then lower it about 5°F each week.",
          ],
          [
            "Feed and water",
            "Give chick starter feed and fresh water every day. Switch to grower feed around 6 to 8 weeks.",
          ],
          [
            "Collect eggs",
            "Hens start laying at about 5 to 6 months. Collect eggs every day and keep the nest boxes clean.",
          ],
          [
            "Plan for meat",
            "Fast-growing meat breeds are ready in about 8 weeks. Heritage breeds take 4 to 6 months but have more flavor.",
          ],
        ],
      },
      {
        t: "Raising rabbits",
        needs: [
          "Hutch raised off the ground",
          "Hay",
          "Rabbit pellets",
          "Water bottle",
          "A buck and two does",
        ],
        steps: [
          ["Set up hutches", "Keep each rabbit in its own hutch, in shade, out of wind and rain."],
          [
            "Feed every day",
            "Give unlimited hay, a measured cup of pellets and fresh water. Add greens slowly.",
          ],
          [
            "Breed",
            "Bring the doe to the buck's hutch. Kits are born about 31 days later. Add a nest box at day 28.",
          ],
          ["Wean the kits", "Kits leave their mother at about 6 to 8 weeks."],
          ["Ready for the table", "Meat rabbits reach good weight at about 10 to 12 weeks."],
        ],
      },
      {
        t: "Processing a chicken",
        needs: [
          "Very sharp knife",
          "Killing cone",
          "Big pot of water at 145-150°F (63-66°C)",
          "Ice water",
          "Clean table",
        ],
        steps: [
          [
            "Prepare",
            "Take feed away 12 hours before, so the gut is empty. Set up everything in a clean, shaded place.",
          ],
          [
            "Dispatch quickly",
            "Place the bird head down in the cone. It calms down. Make one quick, deep cut to the side of the neck.",
          ],
          [
            "Scald and pluck",
            "Dip the bird in the hot water for 30 to 60 seconds until a wing feather pulls out easily, then pluck.",
          ],
          [
            "Remove the insides",
            "Cut carefully around the vent and pull out the organs in one piece. Do not cut the intestines.",
          ],
          [
            "Chill",
            "Put the bird straight into ice water and keep it below 40°F (4°C). Rest it in the fridge for a day before cooking.",
          ],
        ],
      },
      {
        t: "Cooking meat safely over fire",
        needs: ["Fire pit", "Hardwood", "Grill grate", "Meat thermometer", "Salt"],
        steps: [
          [
            "Build a coal bed",
            "Burn hardwood down to glowing coals. Push most coals to one side for a hot zone and a cooler zone.",
          ],
          ["Prepare the meat", "Pat it dry and salt it well. Dry meat browns better."],
          [
            "Sear, then move",
            "Sear over the hot side to brown, then move to the cool side to cook through without burning.",
          ],
          [
            "Check the temperature",
            "Steaks, chops and roasts: 145°F (63°C), then rest 3 minutes. Ground meat: 160°F (71°C). Chicken: 165°F (74°C).",
          ],
          [
            "Rest and slice",
            "Rest the meat a few minutes, then slice across the grain so it is tender.",
          ],
        ],
      },
      {
        t: "Making jerky (drying meat)",
        needs: [
          "Lean beef or venison",
          "Salt and spices",
          "Dehydrator, smoker or oven",
          "Thermometer",
        ],
        steps: [
          [
            "Trim and slice",
            "Cut away all fat, which goes rancid. Partly freeze the meat, then slice it 1/4 inch (6 mm) thick across the grain.",
          ],
          ["Season", "Coat with salt and spices and leave in the fridge overnight."],
          [
            "Heat first",
            "Heat the strips to 160°F (71°C) in the oven before drying. This kills germs that drying alone may not.",
          ],
          [
            "Dry",
            "Dry at 130 to 140°F (54 to 60°C) until a piece bends and cracks but does not snap.",
          ],
          [
            "Store",
            "Keep it in airtight jars in a cool, dark place and eat it within a month or two.",
          ],
        ],
      },
      {
        t: "Hunting deer",
        needs: [
          "Hunter education card",
          "License and tags",
          "Rifle or bow you practiced with",
          "Knife and gloves",
          "Cooler",
        ],
        steps: [
          [
            "Get certified",
            "Take a hunter education course and buy the license and tags for your area and season.",
          ],
          [
            "Scout",
            "Find trails, feeding spots and bedding areas before the season. Learn where deer move at dawn and dusk.",
          ],
          [
            "Make an ethical shot",
            "Only shoot at ranges you have practiced. Aim for the heart and lungs, just behind the front shoulder.",
          ],
          [
            "Field dress quickly",
            "Open the belly from the pelvis to the breastbone without cutting the gut, and remove the organs.",
          ],
          [
            "Cool the meat",
            "Tag the deer as the law requires and get the carcass below 40°F (4°C) quickly. Hang it or quarter it into a cooler.",
          ],
        ],
        safety:
          "Hunting laws differ by state and country. Always follow them and wear blaze orange where required.",
      },
      {
        t: "Raising beef cattle for steak",
        needs: [
          "Good pasture and strong fencing",
          "Year-round water",
          "Hay and minerals",
          "A vet",
          "A licensed butcher",
        ],
        steps: [
          [
            "Plan the land",
            "A cow often needs 1.5 to 2 acres of good pasture, more on poor land or dry years.",
          ],
          ["Rotate pastures", "Move the herd between fenced paddocks so grass can regrow."],
          [
            "Care all year",
            "Provide hay in winter, salt and minerals, clean water and regular vet checks.",
          ],
          [
            "Finish and process",
            "Beef cattle are usually ready at 18 to 24 months. Use a licensed butcher, and an inspected one if you sell meat.",
          ],
          [
            "Age and cut",
            "Dry-age the beef 14 to 21 days at 34 to 38°F (1 to 3°C), then cut ribeye, strip and sirloin steaks about 1 to 1.5 inches thick.",
          ],
        ],
      },
    ],
  },

  cloth: {
    name: "Cloth",
    from: "Towel",
    color: "#b9a68c",
    icon: "tools",
    levels: [
      {
        t: "Twisting plant cordage",
        needs: ["Dry plant stalks (nettle, dogbane) or inner tree bark", "Your hands"],
        steps: [
          [
            "Gather fiber",
            "Collect dry, dead stalks in fall, or strips of inner bark from a fallen basswood or willow.",
          ],
          [
            "Free the fibers",
            "Crush the stalks and peel the stringy outer fibers away from the woody core.",
          ],
          [
            "Reverse-wrap",
            "Take a bundle, fold it in two, twist each half away from you, then wrap them around each other toward you. Repeat.",
          ],
          [
            "Add more fiber",
            "Before a strand runs out, lay in new fiber so the joins are staggered.",
          ],
        ],
      },
      {
        t: "Weaving a grass mat",
        needs: ["Long grass or reeds", "Cordage", "Knife"],
        steps: [
          [
            "Dry the reeds",
            "Cut long reeds or grass and let them dry a few days so they do not shrink later.",
          ],
          ["Lay the warp", "Stretch several cords side by side on the ground, about a hand apart."],
          [
            "Twine",
            "Lay a reed across the cords. Take two strands of cord and twist them around each reed, one over and one under.",
          ],
          ["Finish the edges", "Trim the ends straight and tie off every cord tightly."],
        ],
      },
      {
        t: "Tanning a rabbit hide",
        needs: ["Fresh rabbit hide", "Salt", "Alum", "Bucket", "Dull scraping blade"],
        steps: [
          ["Scrape", "Scrape every bit of fat and flesh off the skin side."],
          ["Salt and dry", "Rub in plenty of salt and leave it 1 to 2 days to pull out moisture."],
          [
            "Soak in alum",
            "Soak the hide in water with alum and salt for several days, stirring daily.",
          ],
          [
            "Rinse and stretch",
            "Rinse, then keep pulling and stretching the skin as it dries so it stays soft.",
          ],
          [
            "Soften",
            "Rub in a little oil and work the hide over a board edge until it feels like cloth.",
          ],
        ],
        safety: "Wear gloves and keep alum away from food.",
      },
      {
        t: "Felting wool",
        needs: ["Clean wool", "Hot water", "Soap", "Bamboo mat or bubble wrap", "Towel"],
        steps: [
          ["Prepare the wool", "Wash and comb (card) the wool so the fibers are fluffy and loose."],
          [
            "Lay thin layers",
            "Lay thin wisps in one direction, then another layer crossways. Use 3 or 4 layers.",
          ],
          ["Wet and press", "Sprinkle with hot soapy water and press gently with flat hands."],
          [
            "Roll",
            "Roll it up in the mat and roll back and forth a few hundred times, turning it often.",
          ],
          [
            "Full",
            "Throw it on the table and rinse in cold water. It shrinks and becomes strong felt.",
          ],
        ],
      },
      {
        t: "Spinning yarn on a drop spindle",
        needs: ["Carded wool (roving)", "Drop spindle (a stick with a weight near the end)"],
        steps: [
          [
            "Tie a leader",
            "Tie a short piece of yarn to the spindle shaft and hook it over the top.",
          ],
          [
            "Spin and draft",
            "Spin the spindle clockwise and gently pull fibers out of the roving so the twist runs up into them.",
          ],
          [
            "Wind on",
            "When the spindle nears the floor, stop it and wind the new yarn onto the shaft.",
          ],
          ["Ply", "Spin two finished strands together counterclockwise to make strong, even yarn."],
          ["Set the twist", "Soak the yarn in warm water and hang it to dry with a light weight."],
        ],
      },
      {
        t: "Growing and processing flax",
        needs: [
          "Flax seed",
          "A sunny field",
          "Rippling comb",
          "Flax break",
          "Hackle (comb of nails)",
        ],
        steps: [
          ["Sow thickly", "Sow seed thickly in spring, so stems grow tall and straight."],
          [
            "Pull, do not cut",
            "After about 100 days, when the stems turn yellow, pull the plants up by the roots.",
          ],
          ["Ripple", "Comb off the seed heads. Save seed for next year."],
          [
            "Ret",
            "Spread the stalks on grass for 2 to 4 weeks, turning them, until the fibers loosen from the stem.",
          ],
          [
            "Break and hackle",
            "Dry the stalks, crush them on the break, scrape away the woody bits, and comb the fiber smooth for spinning.",
          ],
        ],
      },
      {
        t: "Weaving on a frame loom",
        needs: ["Wooden frame with nails top and bottom", "Yarn", "Flat stick", "Comb or fork"],
        steps: [
          [
            "Warp the frame",
            "Wind yarn back and forth between the nails, keeping it evenly tight. This is the warp.",
          ],
          [
            "Weave plain weave",
            "Pass the weft yarn over one warp thread and under the next, all the way across.",
          ],
          ["Alternate", "On the way back, go under the threads you went over before."],
          ["Beat it down", "Push each new row down with a comb or fork so the cloth is even."],
          [
            "Keep straight edges",
            "Lay the weft in a loose arc before beating so the edges do not pull in. Tie off when done.",
          ],
        ],
      },
      {
        t: "Weaving on a rigid heddle loom",
        needs: ["Rigid heddle loom", "Warp yarn", "Weft yarn", "Shuttle"],
        steps: [
          [
            "Measure the warp",
            "Measure warp threads a bit longer than the cloth you want, plus waste for tying.",
          ],
          [
            "Thread the heddle",
            "Thread alternating slots and holes in the heddle, then tie the ends to the front rod.",
          ],
          ["Tension evenly", "Wind the warp onto the back beam with even tension."],
          ["Weave", "Lift the heddle, pass the shuttle, beat. Lower the heddle, pass back, beat."],
          ["Advance", "Wind finished cloth onto the front beam as you go."],
        ],
      },
      {
        t: "Dyeing with plants",
        needs: [
          "Wool or cotton yarn",
          "Alum",
          "Dye plants (onion skins, madder, indigo)",
          "A pot used only for dyeing",
        ],
        steps: [
          ["Scour", "Wash the fiber in hot soapy water to remove oils."],
          [
            "Mordant",
            "Simmer the fiber with alum (about a tenth of the fiber's dry weight) so the color sticks.",
          ],
          ["Make the dye", "Simmer the plant material in water for an hour, then strain it."],
          [
            "Dye",
            "Add the wet fiber and keep it hot, not boiling, until the color is deep enough.",
          ],
          ["Rinse and dry", "Let it cool, rinse until clear and dry it in the shade."],
        ],
        safety: "Never use dye pots for cooking.",
      },
      {
        t: "Weaving and finishing a towel",
        needs: ["Cotton or linen yarn", "Loom", "Scissors", "Needle and thread"],
        steps: [
          [
            "Plan the size",
            "Plan about 20 by 30 inches, plus 10 to 15 percent for shrinking when washed.",
          ],
          [
            "Warp closely",
            "Warp at a close spacing, about 20 threads per inch for fine cotton, so the towel is dense and absorbent.",
          ],
          [
            "Weave with hems",
            "Weave a few inches of thinner weft at each end for hems, and the full body between.",
          ],
          ["Wet finish", "Wash hot and dry hot. The threads swell and lock together."],
          ["Hem and press", "Fold the ends twice, sew the hems and press flat."],
        ],
      },
    ],
  },

  water: {
    name: "Water",
    from: "Glass of Water",
    color: "#4ea8ff",
    icon: "water",
    levels: [
      {
        t: "Collecting rainwater",
        needs: ["Tarp or plastic sheet", "Cord", "Buckets with lids"],
        steps: [
          ["Hang the tarp", "Tie the tarp between trees at an angle, with one low corner."],
          [
            "Let the first rain run off",
            "Let the first few minutes of rain rinse dust off the tarp before you collect.",
          ],
          ["Catch the water", "Set a bucket under the low corner."],
          ["Cover it", "Put a lid on full buckets to keep out leaves, bugs and animals."],
          [
            "Treat before drinking",
            "Rainwater can still carry germs. Use any method from level 4 up before you drink it.",
          ],
        ],
      },
      {
        t: "Finding water",
        needs: ["Containers", "Cloth", "Your eyes and ears"],
        steps: [
          [
            "Head downhill",
            "Water collects in valleys and low ground. Animal trails that join up often lead to it.",
          ],
          ["Look for green", "Bright green plants, willows and cattails grow near water."],
          [
            "Find a spring",
            "Springs that come straight out of rock are usually the cleanest source.",
          ],
          [
            "Dig in dry streams",
            "Dig on the outside bend of a dry streambed. Water may seep into the hole.",
          ],
          ["Collect dew", "At dawn, wipe a cloth over wet grass and wring it into a container."],
        ],
        safety: "Water from any natural source should be treated before drinking.",
      },
      {
        t: "Settling and cloth filtering",
        needs: ["Two containers", "Clean cotton cloth"],
        steps: [
          ["Let it settle", "Leave muddy water still for 12 to 24 hours so dirt sinks."],
          [
            "Pour off the top",
            "Slowly pour the clear top water into another container, leaving the mud behind.",
          ],
          [
            "Strain through cloth",
            "Fold clean cotton cloth into 4 to 8 layers and pour the water through it.",
          ],
          [
            "Then disinfect",
            "Clear water is easier to disinfect, but it is not safe yet. Boil or treat it next.",
          ],
        ],
      },
      {
        t: "Boiling water",
        needs: ["Metal pot", "Fire or stove", "Clean container with a lid"],
        steps: [
          ["Filter first", "If the water is cloudy, settle and strain it first."],
          ["Bring to a rolling boil", "Heat until big bubbles roll continuously."],
          ["Keep it boiling", "Boil for 1 minute. Above 6,500 feet (2,000 m), boil for 3 minutes."],
          ["Cool covered", "Let it cool with a lid on so nothing falls in."],
          ["Improve the taste", "Pour it back and forth between clean containers to add air."],
        ],
      },
      {
        t: "Solar disinfection (SODIS)",
        needs: ["Clear plastic bottles, 2 liters or smaller", "Sunny spot", "Metal roof or foil"],
        steps: [
          ["Use clear bottles", "Use clean, clear plastic bottles with labels removed."],
          [
            "Check clarity",
            "If you cannot read large print through the full bottle, filter the water first.",
          ],
          [
            "Fill and shake",
            "Fill three quarters, shake for 20 seconds to add air, then fill to the top.",
          ],
          [
            "Lay in the sun",
            "Lay bottles flat on a metal roof or foil in full sun for 6 hours, or 2 days if cloudy.",
          ],
          ["Drink from the bottle", "Drink straight from the bottle to keep it clean."],
        ],
        safety: "SODIS does not work on days of constant rain. Boil instead.",
      },
      {
        t: "Treating with bleach",
        needs: ["Plain unscented household bleach (5 to 9 percent)", "Dropper", "Clean container"],
        steps: [
          [
            "Check the label",
            "Use plain bleach with no scent or additives. Check the strength on the label.",
          ],
          [
            "Measure",
            "For 6 percent bleach, add 2 drops per liter (8 drops per gallon). Double it for cloudy or very cold water.",
          ],
          ["Stir and wait", "Stir and wait 30 minutes."],
          [
            "Smell test",
            "It should smell slightly of chlorine. If not, add the same dose again and wait 15 more minutes.",
          ],
        ],
        safety: "Too much bleach is harmful. Measure carefully.",
      },
      {
        t: "Sand and charcoal filter",
        needs: [
          "Bucket or large bottle with a hole at the bottom",
          "Cloth",
          "Gravel",
          "Coarse sand",
          "Fine sand",
          "Crushed charcoal",
        ],
        steps: [
          ["Cover the outlet", "Put a piece of cloth over the hole at the bottom."],
          [
            "Add layers",
            "From the bottom up: small gravel, crushed charcoal, coarse sand, fine sand, then a thin layer of gravel to protect the sand when you pour.",
          ],
          [
            "Rinse",
            "Rinse each material well before adding it, and throw away the first few batches of water.",
          ],
          ["Pour slowly", "Pour water in gently and collect what drips out."],
          [
            "Disinfect after",
            "This filter clears water and improves taste, but it does not make it safe alone. Boil or treat after.",
          ],
        ],
      },
      {
        t: "Slow sand (biosand) filter",
        needs: [
          "Large container with an outlet pipe",
          "Washed fine sand",
          "Gravel",
          "Diffuser plate with small holes",
        ],
        steps: [
          [
            "Build the layers",
            "Put gravel at the bottom around the outlet, then a deep layer of fine sand.",
          ],
          [
            "Add a diffuser",
            "Set a plate with small holes above the sand so pouring does not dig into it.",
          ],
          [
            "Keep water above the sand",
            "The outlet must keep about 5 cm of water standing over the sand at all times.",
          ],
          [
            "Let it mature",
            "A living layer forms on top of the sand in 2 to 3 weeks and eats germs. Use it every day.",
          ],
          [
            "Clean gently",
            "When flow gets slow, swirl the top water and scoop it out. Disinfecting after filtering adds extra safety.",
          ],
        ],
      },
      {
        t: "Ceramic pot filter",
        needs: [
          "Clay",
          "Sawdust or rice husks",
          "Pot mold or press",
          "Kiln",
          "Colloidal silver",
          "Bucket with a tap",
        ],
        steps: [
          [
            "Mix",
            "Mix clay with fine sawdust or rice husks, roughly half and half by volume, and water.",
          ],
          ["Shape", "Press the mix into a pot shape about 1.5 cm thick."],
          ["Dry slowly", "Dry in shade for 1 to 2 weeks so it does not crack."],
          [
            "Fire",
            "Fire in a kiln at about 850 to 900°C. The sawdust burns away and leaves tiny pores.",
          ],
          [
            "Test and coat",
            "Check that it drips 1 to 3 liters per hour, then paint it with colloidal silver to kill germs.",
          ],
          ["Use and clean", "Set it in a bucket with a tap. Scrub the inside when it slows down."],
        ],
        safety:
          "Ceramic filters stop most bacteria and parasites but not all viruses. Disinfect too when viruses are a risk.",
      },
      {
        t: "Village water treatment",
        needs: [
          "Large tanks",
          "Alum",
          "Rapid sand filter",
          "Chlorine",
          "Covered storage",
          "Test kits",
        ],
        steps: [
          [
            "Coagulate",
            "Add alum to raw water and mix fast. It makes tiny dirt particles stick together.",
          ],
          ["Flocculate", "Stir slowly so the particles grow into fluffy clumps called floc."],
          ["Settle", "Let the floc sink in a settling tank."],
          ["Filter", "Run the clear water through sand and gravel filters."],
          [
            "Disinfect",
            "Add measured chlorine and keep a small amount left in the water so it stays safe in the pipes.",
          ],
          ["Store and test", "Store it covered and test it regularly for chlorine and bacteria."],
        ],
      },
    ],
  },
};

// Which table objects open which tutorial.
const OBJ_TUTORIAL = {
  steak: "meat",
  plate: "meat",
  towel: "cloth",
  glass: "water",
  bottle: "water",
};
