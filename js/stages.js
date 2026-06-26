/* ============================================================
   stages.js — the six choices that make up one life.
   Each choice carries deltas to four quantities:
     facility  the Body's physical facility (Suvidha) — decays over time
     self      the 'I's happiness (Sukh) — continuous, does not decay
     health    the Body's remaining life — only ever falls
     trust     relationship capital, folded into the ending
   Design note: the "Body" option is written to feel rewarding in the
   moment. The weight is meant to accumulate, not arrive as a jump-scare.
   ============================================================ */
window.UHV = window.UHV || {};

window.UHV.STAGES = [
  { age:17, title:"The First Earning",
    prompt:"Your first real money is in your hands. No one is watching how you spend it.",
    L:{ tag:"Feed the Body", text:"Buy everything you've always wanted.", feed:"+ Physical facility",
        line:"The room fills. For one week, it is enough. Then the room is just a room again.",
        d:{facility:+28, self:-6, health:0, trust:-2} },
    R:{ tag:"Feed the 'I'", text:"Take it home. Thank the ones who got you here.", feed:"+ Trust · Gratitude",
        line:"Your mother forgets what you bought. She remembers, for years, that you came.",
        d:{facility:+4, self:+16, health:0, trust:+12} } },

  { age:24, title:"The Offer",
    prompt:"A job pays triple — in a city where you know no one. The other one keeps you near the people who love you.",
    L:{ tag:"Feed the Body", text:"Take the money. They'll understand.", feed:"+ Physical facility",
        line:"The number in your account climbs. One by one, the chairs at dinner go empty.",
        d:{facility:+30, self:-12, health:-4, trust:-8} },
    R:{ tag:"Feed the 'I'", text:"Stay close. Earn less.", feed:"+ Relationship",
        line:"You never get rich. But no one you love grows up, or grows old, without you there.",
        d:{facility:+8, self:+14, health:0, trust:+12} } },

  { age:31, title:"The Body Speaks",
    prompt:"You're tired in a way that sleep no longer fixes. The body is asking for something money cannot buy.",
    L:{ tag:"Feed the Body", text:"Push through. Buy convenience, skip the rest.", feed:"+ Output  − Health",
        line:"Every deadline met. The asking gets louder — until, quietly, you stop being able to hear it.",
        d:{facility:+18, self:-6, health:-22, trust:-2} },
    R:{ tag:"Harmony of I & Body", text:"Practise Sanyam — rest, eat, move, restrain.", feed:"+ Health · Self-regulation",
        line:"Nothing to post. Nothing to show. But the body and the 'I' finally stop fighting each other.",
        d:{facility:-2, self:+10, health:+18, trust:+2} } },

  { age:40, title:"Enough",
    prompt:"You already have more than you need. Everything around you insists you need more. A bigger house. A newer everything.",
    L:{ tag:"Feed the Body", text:"Upgrade. There is always a next thing.", feed:"+ Physical facility",
        line:"You get all of it. The wanting does not stop. It was never really about the thing.",
        d:{facility:+34, self:-14, health:-6, trust:-4} },
    R:{ tag:"Feed the 'I'", text:"This is enough. Give the rest away. Go deeper, not wider.", feed:"+ Happiness · Prosperity",
        line:"You stop chasing the horizon. For the first time in your life, you have actually arrived somewhere.",
        d:{facility:+6, self:+20, health:+2, trust:+10} } },

  { age:52, title:"The Crack",
    prompt:"Someone who trusted you completely feels forgotten. You could repair it — with time you're certain you don't have.",
    L:{ tag:"Feed the Body", text:"Send money. Say you're busy. You are busy.", feed:"+ Facility  − Trust",
        line:"The argument ends. So does something quieter underneath it, that does not come back.",
        d:{facility:+10, self:-18, health:-4, trust:-22} },
    R:{ tag:"Feed the 'I'", text:"Cancel everything. Show up. Rebuild the trust.", feed:"+ Trust · Respect",
        line:"It takes weeks. But trust, once mended by hand, is the only wealth that quietly compounds.",
        d:{facility:-6, self:+22, health:0, trust:+24} } },

  { age:64, title:"The Reckoning",
    prompt:"There is less time ahead now than behind. You can spend what remains gathering — or being present.",
    L:{ tag:"Feed the Body", text:"Build the fortune. Leave them something.", feed:"+ Physical facility",
        line:"The estate grows large. They only ever wanted you. In the end, you left them things.",
        d:{facility:+26, self:-16, health:-8, trust:-6} },
    R:{ tag:"Feed the 'I'", text:"Spend it present, grateful, near them.", feed:"+ Happiness",
        line:"You give them the one thing they asked for from the very beginning: you, here, awake to them.",
        d:{facility:0, self:+22, health:+2, trust:+14} } }
];
