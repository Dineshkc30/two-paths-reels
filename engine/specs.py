"""21 reel specs for week 1. Order = posting order (7am money/life, 12pm life/love, 7pm love/money mix)."""
NOTE_INV = "Illustration only. Growth assumed 7% a year, not guaranteed. Not financial advice."

S = []
def add(**k): S.append(k)

# ---------------- MONEY ----------------
add(id="m01", hook1="SAME £3,000 BONUS.", hook2="10 years later...", start="envelope",
    counter=dict(kind="money", label="LEFT"), timeline=("YEAR", 0, 10),
    A=dict(label="SPENT IT", val=(3000, 0), act="bags", end="wallet"),
    B=dict(label="INVESTED IT", val=(3000, 5901), act="chart", end="jar", fill=(0.2, 1.0), vlabel="WORTH"),
    end1="ONE BOUGHT THINGS.", end2="ONE BOUGHT FREEDOM.", note=NOTE_INV,
    caption="Same £3,000 bonus. 10 years later: £0 vs £5,901. 💷\nWhat would you do with yours? 👇\n#moneytips #investing #savingmoney #ukmoney #twopaths")
add(id="m02", hook1="SAME £300 PAY RISE.", hook2="5 years later...", start="envelope", start_kw=dict(label="+£300"),
    counter=dict(kind="money", label="TOTAL"), timeline=("YEAR", 0, 5),
    A=dict(label="UPGRADED LIFE", val=(0, 18000), vlabel="SPENT", act="car", end="wallet"),
    B=dict(label="SAVED THE RISE", val=(0, 18000), vlabel="SAVED", act="jar", fill=(0.05, 1.0), end="keys"),
    end1="A PAY RISE ISN'T WEALTH.", end2="KEEPING IT IS.",
    caption="Same £300 pay rise. One upgraded their lifestyle. One saved it. 5 years: £18,000 gone vs £18,000 saved. 🏠\nWhich one are you? 👇\n#payrise #savingmoney #moneytips #firsthome #twopaths")
add(id="m03", hook1="SAME £5 A DAY.", hook2="10 years later...", start="coffee",
    counter=dict(kind="money", label="TOTAL"), timeline=("YEAR", 0, 10),
    A=dict(label="COFFEE RUN", val=(0, 18250), vlabel="SPENT", act="coffee", end="wallet"),
    B=dict(label="INVESTED IT", val=(0, 25215), vlabel="WORTH", act="chart", end="jar", fill=(0.1, 1.0)),
    end1="SMALL HABITS.", end2="BIG NUMBERS.", note=NOTE_INV,
    caption="£5 a day for 10 years: £18,250 on coffee… or ~£25,000 invested. ☕📈\nWould you swap it? 👇\n#latte #savingmoney #investing #moneyhabits #twopaths")
add(id="m04", hook1="SAME £1,000 ON A CARD.", hook2="25% interest...", start="card",
    counter=dict(kind="money", label="TOTAL PAID"),
    timeline=("MONTH", 0, 87),
    A=dict(label="MINIMUM ONLY", val=(0, 2172), act="card", end="wallet", vlabel="PAID £25/MONTH"),
    B=dict(label="PAID IT FAST", val=(0, 1133), act="jar", fill=(1.0, 0.1), end="trophy", end_kw=dict(label="DEBT FREE"), vlabel="PAID £100/MONTH"),
    end1="MINIMUM PAYMENTS", end2="ARE THE MAXIMUM TRAP.", note="Illustration: £1,000 at 25% APR. A: 87 months. B: 12 months.",
    caption="£1,000 on a credit card at 25%. Minimum payments: 7 years and £2,172. £100 a month: 1 year and £1,133. 💳\nDid you know this? 👇\n#debtfree #creditcard #moneytips #ukmoney #twopaths")
add(id="m05", hook1="SAME CAR. SAME £800 BILL.", hook2="One was ready...", start="wrench",
    counter=dict(kind="money", label=""),
    A=dict(label="NO SAVINGS", val=(0, 800), vlabel="NEW DEBT", act="card", end="wallet"),
    B=dict(label="EMERGENCY FUND", val=(1000, 200), vlabel="FUND LEFT", act="jar", fill=(1.0, 0.2), end="wrench", end_kw=dict(ok=True)),
    end1="EMERGENCIES WILL COME.", end2="BE READY BEFORE THEY DO.",
    caption="Same broken car. Same £800 bill. One reached for the credit card. One reached for the emergency fund. 🚗\nDo you have one? 👇\n#emergencyfund #savingmoney #moneytips #ukmoney #twopaths")
add(id="m06", hook1="SAME FREE EVENINGS.", hook2="One year later...", start="none",
    counter=dict(kind="money", label="EARNED"), timeline=("WEEK", 1, 52),
    A=dict(label="ONE MORE EPISODE", val=(0, 0), act="tv", end="wallet"),
    B=dict(label="SIDE HUSTLE", val=(0, 5200), act="laptop", end="trophy", end_kw=dict(label="+£5,200")),
    end1="SAME HOURS.", end2="DIFFERENT YEAR.",
    caption="Same evenings. One watched “one more episode”. One built a side hustle: +£100 a week = £5,200 a year. 💻\nWhat would you build? 👇\n#sidehustle #extraincome #motivation #moneytips #twopaths")
add(id="m07", hook1="SAME OLD CAR.", hook2="4 years later...", start="car", start_kw=dict(shiny=False),
    counter=dict(kind="money", label=""), timeline=("YEAR", 0, 4),
    A=dict(label="NEW CAR ON FINANCE", val=(0, 16800), vlabel="PAID", act="car", end="wallet"),
    B=dict(label="KEPT THE OLD ONE", val=(0, 16800), vlabel="SAVED", act="car", act_kw=dict(shiny=False), end="keys"),
    end1="ONE DROVE STATUS.", end2="ONE DROVE HOME.",
    caption="£350 a month for 4 years. One paid it on a new car. One kept the old car and saved it. £16,800 either way. 🚗🏠\nWhich would you choose? 👇\n#carfinance #savingmoney #moneytips #firsthome #twopaths")

# ---------------- LOVE ----------------
add(id="l01", hook1="SAME ARGUMENT.", hook2="Two ways to handle it...", couple=True, start="none",
    counter=dict(kind="pct", label="CLOSENESS"),
    A=dict(label="SHOUTING", val=(60, 5), act="heart", act_kw=dict(broken=True), end="heart", end_kw=dict(broken=True), end_pose="sad",
           bubbles=[("him", 3.0, 5.5, "YOU ALWAYS DO THIS!"), ("her", 6.0, 8.5, "YOU NEVER LISTEN!")]),
    B=dict(label="LISTENING", val=(60, 95), act="heart", end="heart",
           bubbles=[("her", 3.0, 5.5, "I'M UPSET..."), ("him", 6.0, 8.5, "I HEAR YOU. TELL ME.")]),
    end1="WIN THE ARGUMENT,", end2="OR WIN EACH OTHER.",
    caption="Same argument. One tried to win it. One tried to understand. ❤️\nWhich one are you in a fight? 👇\n#relationships #love #couplegoals #communication #twopaths")
add(id="l02", hook1="SAME ANNIVERSARY.", hook2="Two gifts...", couple=True, start="none",
    counter=dict(kind="pct", label="REMEMBERED"),
    A=dict(label="EXPENSIVE GIFT", val=(60, 20), act="gift", end="gift", end_kw=dict(dusty=True), end_pose="stand_sad"),
    B=dict(label="HANDWRITTEN LETTER", val=(60, 100), act="letter", end="letter",
           bubbles=[("her", 8.5, 11.5, "I'M KEEPING THIS FOREVER.")]),
    end1="THEY FORGET THE PRICE.", end2="THEY KEEP THE WORDS.",
    caption="Same anniversary. One bought something expensive. One wrote a letter. Guess which one is still in the drawer. 💌\nTag someone who'd love a letter 👇\n#anniversary #love #relationships #couplegoals #twopaths")
add(id="l03", hook1="SAME BUSY WEEK.", hook2="One year later...", couple=True, start="none",
    counter=dict(kind="count", label="MINUTES TOGETHER"), timeline=("DAY", 1, 365),
    A=dict(label="\"NO TIME\"", val=(0, 0), act="phone", end="heart", end_kw=dict(broken=True)),
    B=dict(label="10-MIN WALK DAILY", val=(0, 3650), act="heart", end="heart"),
    end1="LOVE ISN'T TIME YOU FIND.", end2="IT'S TIME YOU MAKE.",
    caption="Same busy life. One couple had “no time”. One took a 10-minute walk every day: 3,650 minutes together a year. 🚶‍♂️🚶‍♀️\nTag your walking partner 👇\n#relationships #love #couplegoals #qualitytime #twopaths")
add(id="l04", hook1="SAME SMALL THINGS.", hook2="Every day for a year...", couple=True, start="none",
    counter=dict(kind="count", label="THANK YOUS"), timeline=("DAY", 1, 365),
    A=dict(label="TOOK IT FOR GRANTED", val=(0, 0), act="phone", end="heart", end_kw=dict(broken=True)),
    B=dict(label="SAID THANK YOU", val=(0, 365), act="heart", end="heart",
           bubbles=[("him", 4.0, 6.5, "THANK YOU FOR TODAY.")]),
    end1="WHAT YOU APPRECIATE,", end2="APPRECIATES.",
    caption="Same small things every day. One never noticed. One said thank you 365 times. ❤️\nWho do you need to thank today? 👇\n#gratitude #love #relationships #marriage #twopaths")
add(id="l05", hook1="SAME MONEY WORRIES.", hook2="Two couples...", couple=True, start="card",
    counter=dict(kind="pct", label="TRUST"),
    A=dict(label="HID THE SPENDING", val=(80, 10), act="card", end="heart", end_kw=dict(broken=True)),
    B=dict(label="TALKED ABOUT IT", val=(80, 98), act="jar", fill=(0.1, 0.8), end="heart",
           bubbles=[("him", 4.0, 6.5, "CAN WE TALK ABOUT MONEY?")]),
    end1="SECRETS COST MORE", end2="THAN ANY BILL.",
    caption="Same money worries. One hid the spending. One said “can we talk about money?” 💬\nDo you and your partner talk money? 👇\n#couplesfinance #relationships #moneytalk #trust #twopaths")
add(id="l06", hook1="AFTER THE SAME FIGHT.", hook2="Two ways to end it...", couple=True, start="none",
    counter=dict(kind="count", label="HOURS OF SILENCE"),
    A=dict(label="SILENT TREATMENT", val=(0, 72), act="phone", end="heart", end_kw=dict(broken=True), end_pose="sit"),
    B=dict(label="\"SORRY. LET'S TALK.\"", val=(0, 0), act="heart", end="heart",
           bubbles=[("him", 4.0, 6.5, "SORRY. LET'S TALK.")]),
    end1="SILENCE DOESN'T FIX IT.", end2="TALKING DOES.",
    caption="Same fight. One chose 3 days of silence. One said “sorry, let’s talk” in 10 minutes. 🕊️\nWhich one are you? 👇\n#relationships #love #communication #marriage #twopaths")
add(id="l07", hook1="SAME 6PM. SAME PHONE.", hook2="One year later...", start="phone",
    counter=dict(kind="count", label="CALLS TO MUM"), timeline=("WEEK", 1, 52),
    A=dict(label="SCROLLING", val=(0, 0), act="phone", end="phone"),
    B=dict(label="CALLED MUM", val=(0, 52), act="phone", end="heart",
           bubbles=[("him", 5.0, 7.5, "HI MUM! HOW ARE YOU?")]),
    end1="SHE WON'T BE A CALL AWAY", end2="FOREVER. CALL HER.",
    caption="Same phone. Same 6pm. One scrolled. One called Mum every week. 📞❤️\nWhen did you last call yours? 👇\n#family #mum #love #lifelessons #twopaths")

# ---------------- LIFE ----------------
add(id="f01", hook1="SAME 1 HOUR A DAY.", hook2="One year later...", start="phone",
    counter=dict(kind="count", label="HOURS"), timeline=("DAY", 1, 365),
    A=dict(label="SCROLLING", val=(0, 365), vlabel="SCROLLED", act="phone", end="phone"),
    B=dict(label="LEARNING A SKILL", val=(0, 365), vlabel="LEARNED", act="book", end="trophy", end_kw=dict(label="NEW JOB")),
    end1="SAME 365 HOURS.", end2="ONE CHANGED A LIFE.",
    caption="Same 1 hour a day. One scrolled. One learned a skill. 365 hours either way. 📱📚\nWhat would you learn? 👇\n#selfimprovement #motivation #discipline #learning #twopaths")
add(id="f02", hook1="SAME GOAL: GET FIT.", hook2="One year later...", start="calendar",
    counter=dict(kind="count", label="WORKOUTS"), timeline=("WEEK", 1, 52),
    A=dict(label="\"FROM MONDAY\"", val=(0, 0), act="calendar", end="calendar"),
    B=dict(label="STARTED TODAY", val=(0, 156), act="dumbbell", end="trophy", end_kw=dict(label="FIT")),
    end1="MONDAY NEVER COMES.", end2="TODAY ALWAYS DOES.",
    caption="Same goal. One waited for Monday. One started today: 3 workouts a week = 156 in a year. 💪\nWhen are you starting? 👇\n#fitness #motivation #discipline #starttoday #twopaths")
add(id="f03", hook1="SAME REJECTION EMAIL.", hook2="Two reactions...", start="email",
    counter=dict(kind="count", label="APPLICATIONS"),
    A=dict(label="GAVE UP", val=(1, 1), act="email", end="email", end_pose="sit"),
    B=dict(label="TRIED AGAIN", val=(1, 300), act="email", end="trophy", end_kw=dict(label="HIRED")),
    end1="REJECTION ISN'T THE END.", end2="QUITTING IS.",
    caption="Same rejection email. One gave up. One sent 299 more applications… and got hired. 📩\nKeep going. Tag someone job hunting 👇\n#jobsearch #motivation #neverquit #career #twopaths")
add(id="f04", hook1="SAME BAD DAY.", hook2="Two mindsets...", start="none",
    counter=dict(kind="pct", label="PROGRESS"),
    A=dict(label="BLAMED EVERYONE", val=(10, 10), act="phone", end="none", end_pose="sit",
           bubbles=[("him", 4.0, 6.5, "IT'S NOT MY FAULT!")]),
    B=dict(label="OWNED IT", val=(10, 90), act="steps", end="flag",
           bubbles=[("him", 4.0, 6.5, "WHAT CAN I DO BETTER?")]),
    end1="BLAME KEEPS YOU STUCK.", end2="OWNERSHIP MOVES YOU.",
    caption="Same bad day. One blamed everyone. One asked “what can I do better?” 🧠\nWhich one are you today? 👇\n#mindset #motivation #selfimprovement #responsibility #twopaths")
add(id="f05", hook1="SAME BIG DREAM.", hook2="One year later...", start="none",
    counter=dict(kind="count", label="STEPS TAKEN"), timeline=("DAY", 1, 365),
    A=dict(label="WAITED TO FEEL READY", val=(0, 0), act="calendar", act_kw=dict(text="SOMEDAY"), end="calendar", end_kw=dict(text="SOMEDAY"), end_pose="sit"),
    B=dict(label="STARTED SCARED", val=(0, 365), act="steps", end="flag"),
    end1="YOU WON'T FEEL READY.", end2="START ANYWAY.",
    caption="Same dream. One waited to feel ready. One started scared and took one step a day. 🚩\nWhat are you waiting for? 👇\n#motivation #dreambig #starttoday #mindset #twopaths")
add(id="f06", hook1="SAME FEED. SAME SCROLL.", hook2="Two comparisons...", start="phone",
    counter=dict(kind="pct", label="HAPPINESS"),
    A=dict(label="VS OTHERS", val=(60, 15), act="phone", end="phone", end_pose="sit"),
    B=dict(label="VS YESTERDAY", val=(60, 92), act="steps", end="flag"),
    end1="COMPARE TO YESTERDAY,", end2="NOT TO SOMEONE ELSE.",
    caption="Same feed. One compared themselves to everyone. One compared themselves to yesterday. 📱\nWho do you compare yourself to? 👇\n#mindset #selfgrowth #mentalhealth #motivation #twopaths")
add(id="f07", hook1="SAME 6:00 AM ALARM.", hook2="One year later...", start="bed",
    counter=dict(kind="count", label="HOURS"), timeline=("DAY", 1, 365),
    A=dict(label="SNOOZE", val=(0, 365), vlabel="SNOOZED", act="bed", end="bed", end_pose="sit"),
    B=dict(label="GOT UP", val=(0, 365), vlabel="USED", act="sunrise", end="flag"),
    end1="1 HOUR A DAY =", end2="15 FULL DAYS A YEAR.",
    caption="Same 6am alarm. One hit snooze. One got up. 365 hours a year either way. ⏰\nBe honest: snooze or get up? 👇\n#morningroutine #discipline #motivation #5amclub #twopaths")

ORDER = ["m01", "l01", "f03", "m03", "l02", "f01", "m02", "l07", "f02", "m05", "l03", "f05", "m04", "l05", "f07",
         "m06", "l06", "f04", "m07", "l04", "f06"]
BY_ID = {s["id"]: s for s in S}
