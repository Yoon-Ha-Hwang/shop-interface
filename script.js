class Products {
    constructor(name, info, price, image) {
        this.name = name;
        this.info = info;
        this.price = price;
        this.count = 0;
        this.image = image;
    }

    remove() {
        if(this.count != 0) {
            console.log("Removed " + this.name + " from the cart.");
            this.count = 0;
        } else {
            console.log("You don't have any " + this.name + " in your cart.");
        }
    }

    getPrice() {
        return this.price;
    }

    getInfo() {
        return this.info;
    }

    getName() {
        return this.name;
    }

    getCount() {
        return this.count;
    }

    getImage() {
        return this.image;
    }

    setQuantity(quantity) {
        this.count = quantity;
        console.log("Quantity of " + this.name + " is set to " + quantity);
    }
}

//Reminder, this is name-info-price-image
const inventory = [ 
    new Products( //0
        "Vibe Coding OS (1 year licence)",
        "This OS will generate code beyond human comprehension.<br><br>Included with purchase (99 years licences):<ul><li>Job Hunt OS</li><li>Burning Tokens like Papiermarks OS</li><li>Windows 11 :( no money to buy MacOS</li><li>Computer Assisted Foreclosure OS</li><li>Electric stove computer expansion CAD set</li></ul>", 
        300000,
        "OS.png"
    ),
    new Products( //1
        "Big Red Button", 
        "This button will instantly make all Claude users wait 5 hours to use Claude AI again, no matter the subscription level.<br><br><strong>100% functionality guaranteed!</strong><br>How do I know? Because a customer is using an autoclicker on the button right now.", 
        5000,
        "Big Red Button.png"
    ),
    new Products( //2
        "Radon Medicine Bottle", 
        "Volume: 28.3mL (1 ounce)<br>Potency: 1 sievert<br>Energy: a lot of kilojoules<br>Proteins: 0mg<br>Carbohydrates: 0mg<br>Fat: 0mg<br>Functionality: I don't know, you tell me.", 
        40,
        "Radon.png"
    ),
    new Products( //3
        "Hot Cross Bun", 
        "Good luck trying to eat it...", 
        3,
        "Hot Cross Bun.png"
    ),
    new Products( //4
        "Hamburger", 
        "Ham not included. Neither is Hamburg.",
        17,
        "Hamburger.png"
    ),
    new Products( //5
        "An Hour of Time",
        "STACKABLE work hours for sale ($65 per hour)<br><br>Sure, money can't buy time...<br>... but it <strong>DOES</strong> buy someone else's.<br><br>It's so OP that nature forced us to limit sales to 24 hours per day.",
        65,
        "No Image.png"
    ),
    new Products( //6
        "CS Research Grant (10 USD)",
        "Although why would you spend money to buy a grant, when you can just pay yourself?", 
        12,
        "Grant.png"
    ),
    new Products( //7
        "Random Altcoin",
        "Trust me bro, forget about the tech people who say it's not even worth $10<sup>-5</sup>, they are just losers. I promise you, they gonna cry when this coin is worth $10<sup>5</sup>!1!1!1<sup>*</sup><br><br><small>* Previous successes do not guarantee future successes. Claims presented have not yet been verified by the FTC.</small>",
        1,
        "Altcoin.png"
    ),
    new Products( //8
        "Certificate of Entitlement", 
        "You need it to complete the 5Cs<br><br>(ERP and Touch n' Go not included)", 
        120000,
        "COE.png"
    ),
    new Products( //9
        "1000 Kudos", 
        "You can trade it for 1000 upvotes/likes/thumbs ups/5 stars/etc. on any social media platform.<br><br>Examples (not exhaustive): Google Maps, Reddit, Instagram, Facebook, Twitter, YouTube, LinkedIn, WeChat, Douyin, Xiaohongshu, etc.<br><br><small>We cannot be held liable if they get revoked or your account is suspended.</small>", 
        40,
        "Kudos.png"
    ),
    new Products( //10
        "English-Claudish Translator OS", 
        "Limited time deal! Buy 1 Get 3: <ul><li>English-English Translator OS [FREE]</li><li>Claudish-Claudish Translator OS [FREE]</li><li>English-Claudish Translator OS is AI-powered, so it's still rate-limited.</li></ul>", 
        70,
        "No Image.png"
    ),
    new Products( //11
        "Random Altcoin (Short Option)",
        "Great choice, you gonna make trillions more than the normal version<sup>*</sup>. Forget about what the disclaimer says, they are just hallucinating.<br><br><small>* Previous successes do not guarantee future successes. Claims presented have not yet been verified by the FTC. This investment product involves high risks and the potential to lose more than what was invested.</small>",
        1,
        "Altcoin.png"
    ),
    new Products( //12
        "Vacation (1 day, stackable)",
        "The good thing is that it's on discount.<br><br>The down side is that you don't know where it is.<br><br>But hey, life is a game of luck, no?",
        500,
        "No Image.png"
    ),
    new Products( //13
        "Joke",
        "It takes longer to generate than to ship, honestly...<br><br>Non-tranferrable. Any reproduction of the joke is strictly prohibited.",
        9,
        "Joke.png"
    ),
    new Products( //14
        "Microslop",
        "This software will change the ACTIVATE WIDOWS watermark to 100% vw and 100% vh. Use it against your arch-enemies (100% anonymous).<br><br> To remove they must prove that they are a widow by uploading her husband's death certificate. To help them out we will also send them this guide: <ol><li>Go to tkinter (that one app where singles swipe dating profiles) and buy a husband</li><li>Read <i>\"A Good Girl's Guide to Murder\"</i></li><li>Get death certificate from gov website</li></ol>It will also ship unskippable <s>Apple Advocacy Ads</s> software updates every 5 minutes until you call off the attack, but why would you? You already crossed the Ruby-con.",
        42,
        "Microslop.png"
    ),
    new Products( //15
        "Megaslop",
        "Microslop too weak for you?<br>Introducing Megaslop a.k.a. Microslop 2.0.<br><br>Features:<ol><li>If the user opens the Microslop clone of Google Sheets (a.k.a. \"Excel\", a.k.a. \"Google Sheets but 100x more confusing\"), they will be sentenced to Blue Screen of Death and Death By a Thousand Cuts (I mean in real life, not the song because then it's not a retribution)</li><li>Their computer can only use Comic Sans, mojibake, and Command Line Interface</li><li>Everything in the Microslop clone of iCloud account will be replaced by a single OG <i>Oregon Trail</i> game file, even though it's only runnable on an Apple II</li></ol>",
        666,
        "Megaslop.png"
    ),
    new Products( //16
        "Real e-state",
        "A digital copy of an authentic U.S. state<br><br><small>Drop Rates:<br>CA: 0.001% [Triple Ultra Super Duper Hyper Legend Rare]<br>NY: 0.001% [Triple Ultra Super Duper Hyper Legend Rare]<br>TX: 0.001% [Triple Ultra Super Duper Hyper Legend Rare]<br>Hmm I didn't know that state existed: 99.997% [common asf]</small>",
        1400000,
        "Real e-state.png"
    ),
    new Products( //17
        "100plus (24 cans)",
        "Probably eligible for 10c refund scheme<br><br>If it <i>is</i> eligible, make sure you do <u><strong>NOT</u></strong> crush the cans. Also please rinse your cans before submitting",
        19,
        "100plus.png"
    ),
    new Products( //18
        "Oldpaper",
        "It's anything BUT new",
        22,
        "oldpaper.png"
    ),
    new Products( //19
        "Google Subtracts",
        "NO MORE ADDS LESS GO",
        22,
        "Google Subtracts.png"
    ),
    new Products( //20
        "Computer Monitor",
        "By purchasing this item you agree to international cross-border data transfer and storage. You also waive the seller from regulations like PDPA and GDPR. If you disagree then why were you thinking of buying it in the first place? It's a monitor that monitors in the first place.",
        10,
        "Computer Monitor.png"
    ),
    new Products( //21
        "Red Flag",
        "Bro, it's literally a red flag. I warned you so DON'T BLAME ME",
        1,
        "Red flag.png"
    ),
    new Products( //22
        "White Flag",
        "A perfect gift for your Parisian friends in 1940",
        1,
        "White flag.png"
    ),
    new Products( //23
        "Hoover Flag",
        "A perfect gift for your American friends in 1930",
        1,
        "Hoover flag.png"
    ),
    new Products( //24
        "Time Machine to 1989 CE",
        "Good luck surviving Millennium Age, no internet for you (Wi-Fi password will not save you)<br><br>Also, enjoy the 50cm cube computers and 100kg radioactive TVs",
        1989,
        "Time Machine.png"
    ),
    new Products( //25
        "Social Contract",
        "I mean, sure, if you want a printed copy of it...",
        300,
        "Social contract.png"
    ),
    new Products( //26
        "Digital Citizenship",
        "Obtain citizenship in the digital world to access the Internet<br><br><small>Limit 1 per person. Meatpuppets and Sockpuppets will result in your digital citizenship being revoked.</small>",
        0,
        "Digital Citizenship.png"
    ),
    new Products( //27
        "Blessing",
        "Please use it wisely, I sacrificed 1000 Karma points for it",
        88888888,
        "Blessing.png"
    ),
    new Products( //28
        "Partner (Business Relations)",
        "OK. So here's the plan. If our partnership generates $10, you get $4 and I get $4. The other $2 is lost to \"taxes\" EVEN THOUGH TAX COLLECTORS DIDN'T DO ANYTHING IN THIS PARTNERSHIP",
        99,
        "No Image.png"
    ),
    new Products( //29
        "Partner (Foreign Relations)",
        "Prerequisite Required!<br><br>Position 1 in the [Executive Power Ranking] leaderboard in your country",
        10000000,
        "No Image.png"
    ),
    new Products( //30
        "Partner (Intimate Relations)",
        "I swear, someone is hoarding a lot of them in the open market to create artificial scarcity",
        521,
        "No Image.png"
    ),
    new Products( //31
        "Sonion Rings",
        "Included in product: <ul><li>Onion Rings</li><li>Face paint (yellow and blue)</li><li>Paint brush</li><li>Artificial teardrops</li><li>Makeup artist (YouTube grade, 10 min)</li></ul>",
        140,
        "No Image.png"
    ),
    new Products( //32
        "Brotato Chips",
        "It's just normal chips, what else do you want",
        3,
        "No Image.png"
    ),
    new Products( //33
        "Berlin Wall",
        "Just a thought, it feels like celebrating a failure. A wall is supposed to stand up, not get crumbled into pieces. What an engineering oversight.",
        1600,
        "No Image.png"
    ),
    new Products( //34
        "Great Wall",
        "It defends against the northern invaders",
        30000,
        "No Image.png"
    ),
    new Products( //35
        "Great Green Wall",
        "It defends against de-forestation and desertification",
        2000000000,
        "No Image.png"
    ),
    new Products( //36
        "Great Fire Wall",
        "It defends against dangerous things from the west",
        1,
        "No Image.png"
    ),
    new Products( //37
        "Wall Mart",
        "Our biggest customers include people in the government",
        100,
        "No Image.png"
    ),
    new Products( //38
        "Ultraslop",
        "You need something more potent than Megaslop? Well...<br><br>The moment the user types \"exe\", it will autocomplete the /execute command, meaning we will dispatch hitmen to /execute them. We will use the computer's cookies to collect information about the user and IP address to track their location.<br><br>We can't really offer anything better because what else can we give you?",
        25000,
        "No Image.png"
    ),
    new Products( //39
        "Lock In Coffee",
        "Got to grind until you admit \"Midnights become my afternoons\" and get admitted to University and National University Hospital",
        10,
        "Lockin.png"
    ),
    new Products( //40
        "Me 学",
        "Erm, does soft ice cream synergise with study sessions?",
        1,
        "Mexue.png"
    ),
    new Products( //41
        "Gemini's Sibling",
        "I mean, Gemini means twin so there's probably another Gemini",
        7200000,
        "Doppelganger.png"
    ),
    new Products( //42
        "<small>Someone else's API key (NOT myki)</small>",
        "Ever wanted the joy of shopping spree on someone else's dime? Well, now you can!<br><br>TIME TO BURN 200 BILLION TOKENS!!! BURN, BURN, BURN",
        10000,
        "API.png"
    ),
    new Products( //43
        "ABCs",
        "You need at least C to do cybersecurity<br><br>What, you thought a D or Bash was enough?",
        3500,
        "ABCs.png"
    ),
    new Products( //44
        "Question (quiz show)",
        "Am I even allowed to sell this?",
        90000,
        "QuestionQuiz.png"
    ),
    new Products( //45
        "Question (homework)",
        "But it's the same one from the quiz show!",
        1,
        "QuestionHomework.png"
    ),
    new Products( //46
        "Halloween costume (U.S. Edition)",
        "Unfortunately it doesn't work outside the U.S.<br><br>Although I really do wonder, how does a car run on 87 fuel?",
        22,
        "No Image.png"
    ),
    new Products( //47
        "Halloween costume (International)",
        "Unfortunately it doesn't work in the U.S.",
        22,
        "No Image.png"
    )
];

//Start of AI-enhanced code segment
const savedData = JSON.parse(localStorage.getItem("rawCart"));

function checkout() {
    saveCart();
    window.location.href = 'payment.html';
}

function restoreCart() {
    if (savedData !== null && Array.isArray(savedData)) {
        for (let i = 0; i < inventory.length; i++) {
            if (savedData[i]) {
                inventory[i].count = savedData[i].count;
            }
        }
    }
}

function saveCart() {
    const rawCart = [];
    
    for (let i = 0; i < inventory.length; i++) {
        rawCart.push({
            count: inventory[i].count
        });
    }
    localStorage.setItem("rawCart", JSON.stringify(rawCart));
}

restoreCart();
//End of AI-enhanced code segment

function renderProducts() {
    for(let i = 0; i < inventory.length; i++) { //Label naming format is name#, info#, price# (e.g. name1, info2, price3)
        document.getElementById("name" + i).innerHTML = inventory[i].getName();
        let priceDisplay = '<img src = "Custom Currency Icon.png" alt = "$" width="12px" height="19.2px"></img>' + inventory[i].getPrice();
        document.getElementById("price" + i).innerHTML = priceDisplay;
    }
}

function addOne(index) {
    setProductQuantity(index, inventory[index].getCount() + 1);
}

function removeOne(index) {
    if(inventory[index].getCount() != 0) {
        setProductQuantity(index, inventory[index].getCount() - 1);
    }
}

/* This part AI enhanced */
function setProductQuantity(index, quantity) {
    if(index == 5 && quantity > 24) { //Hour item
        alert("... we just explained why we can't offer you more than 24 hours a day even if we wanted to...");
        return;
    }

    if (!Number.isSafeInteger(quantity) || quantity < 0 || quantity > 1000000000) {
        alert("Enter a whole number within 0 to 1,000,000,000.");
        return;
    }

    inventory[index].setQuantity(quantity);
    updateQuantity(index);
}
/* End of enhanced code */

function removeProduct(index) {
    inventory[index].remove();
    updateQuantity(index);
}

function renderReceipt() {
    let receipt = "";
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            if(receipt != "") {
                receipt += "<br>";
            }
            receipt += inventory[i].getCount() + "x " + inventory[i].getName() + " (" 
            receipt += '<img src = "Custom Currency Icon.png" alt = "$" width="12px" height="19.2px"></img>' + inventory[i].getPrice() + " each)";
        }
    }
    document.getElementById("receipt").innerHTML = receipt;
}

function totalBill() {
    let totalBill = 0;
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            totalBill += inventory[i].getCount() * inventory[i].getPrice();
        }
    }
    document.getElementById("totalBill").innerHTML = totalBill;
}

function totalBillwithIcon() {
    let totalBillwithIcon = 0;
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            totalBillwithIcon += inventory[i].getCount() * inventory[i].getPrice();
        }
    }
    totalBillwithIcon = '<img src = "Custom Currency Icon.png" alt = "$" width="12px" height="19.2px"></img>' + totalBillwithIcon.toString();
    document.getElementById("totalBillwithIcon").innerHTML = totalBillwithIcon;
}

function reset() {
    for(let i = 0; i < inventory.length; i++) {
        inventory[i].count = 0;
    }
    saveCart();
    window.location.href = 'payment.html';
    alert("Cart has been reset!");
}

function goBack() {
    saveCart();
    window.location.href = 'index.html';
}

function confirm() {
    let isEmpty = 1;
    for(let i = 0; i < inventory.length; i++) {
        if(inventory[i].getCount() != 0) {
            isEmpty = 0;
            break;
        }
    }
    if(isEmpty == 0) {
        saveCart();
        window.location.href = 'stripe.html';
    } else {
        alert("Your cart is empty.");
    }
}

/* So here I was working on making the borders change over time and I thought using the code from the personal website project was enough */

/* 

This code inspired by personal website project
function updateTime() {
    let ms = new Date().getMilliseconds();
    let header = document.querySelector("#header");

    if (!header) {
        return;
    }

I thought, hey 1000 doesn't divide evenly into 6 how am I supposed to % 6 it? Until I thought out this idea instead
    let frame = "--zero";

    if (ms >= 167) {
        frame = "--one";
    } else if (ms >= 334) {
        frame = "--two";
    } else if (ms >= 500) {
        frame = "--three";
    } else if(ms >= 667) {
        frame = "--four";
    } else if (ms >= 834) {
        frame = "--five";
    } 

    header.style.backgroundImage = `linear-gradient(white, white) padding-box, var(${frame}) border-box`;
}

setInterval(updateTime, 16);

*/
