/* Ferdinand free AI assessment: business types, the estimate model and the setup guides.
   Shared by assess.html and setup.html. Every figure is a typical starting point the owner can change on the page.
   The website reader (Supabase function "assessment") classifies the business, reads the brand and runs the free site check;
   all time and money maths happens here, from these figures, so nothing on the page is a model's guess. */
(function () {
  // Set to the deployed function URL, e.g. "https://<project>.supabase.co/functions/v1/assessment". Empty = website reading off.
  var ENDPOINT = "https://ugjefntptgncvhvlmdpr.supabase.co/functions/v1/assessment";

  var EMP = {
    core: { name: "Ferdinand", role: "Your assistant", price: 0 },
    sales: { name: "AI Sales Outbound", role: "Finds and follows up new business", price: 0, usage: true, price_label: "R5,000<small> a month, plus one month to set up</small>", addon: "Part of the Sales CRM team add-on." },
    bookkeeper: { name: "AI Bookkeeper", role: "Invoices, receipts and chasing payments", price: 0, usage: true, price_label: "Coming soon", addon: "Part of Accounting and finance." },
    marketer: { name: "AI Marketer", role: "Posts, reviews and newsletters in your brand", price: 0, usage: true, price_label: "R5,000<small> a month, plus one month to set up</small>", addon: "Part of the Marketing desk." },
    custom: { name: "Your own AI bot", role: "Any computer task you show it once", price: 0, usage: true, price_label: "R5,000<small> a month, plus one month to set up</small>", addon: "Part of AI admin." }
  };

  // hours: admin hours per person per week. rate: value of an hour of the owner's time (rand).
  // job: average value of a won job or sale (rand). enq: enquiries per person per month.
  // miss: share of enquiries that go unanswered or too late. win: share of answered enquiries that become work.
  var TYPES = {
    field_sales: {
      label: "Field sales and distribution", eg: "reps, wholesalers, medical and industrial sales",
      hours: 12, rate: 900, job: 55000, enq: 15, miss: 0.15, win: 0.15,
      hire: ["sales", "marketer", "bookkeeper"],
      tasks: {
        core: ["Talk after every customer meeting: logged in under a minute", "Follow-ups and quotes drafted the same day", "Managers see every rep's day"],
        sales: ["Find new accounts overnight in each rep's area", "Follow up every quote until it's won or lost"],
        marketer: ["Product posts checked before they go out"],
        bookkeeper: ["Statements and payments chased"]
      },
      say: ["Just left Meridian. Thandi wants a proposal by Tuesday.", "Who should I see this week?", "Send Craig the price list.", "What's overdue on my quotes?"]
    },
    trades: {
      label: "Trades and home services", eg: "plumbers, electricians, builders, cleaners",
      hours: 10, rate: 800, job: 10000, enq: 30, miss: 0.27, win: 0.3,
      hire: ["bookkeeper", "marketer", "sales"],
      tasks: {
        core: ["Talk after each job: notes, photos and the next visit saved", "Quote follow-ups drafted the same day"],
        bookkeeper: ["Invoice the job you just finished", "Chase unpaid invoices politely every week"],
        marketer: ["Turn finished jobs into before-and-after posts", "Ask happy clients for Google reviews"],
        sales: ["Find property managers and builders who need your trade"]
      },
      say: ["Finished at the Patels'. Two hours plus the valve. Send the quote.", "Which quotes are still open?", "Book the Smith quote for Monday morning.", "Remind me to order the parts tomorrow."]
    },
    property: {
      label: "Property and estate agency", eg: "estate agents, rentals, property managers",
      hours: 14, rate: 1100, job: 100000, enq: 25, miss: 0.2, win: 0.05,
      hire: ["marketer", "sales", "bookkeeper"],
      tasks: {
        core: ["Talk after every viewing: feedback and next steps saved", "A weekly update to every seller, ready for your tap"],
        marketer: ["Write listings from a spoken walk-through", "Launch and just-sold posts in your brand"],
        sales: ["Find owners in your area who may sell this year", "Follow up every show-day visitor"],
        bookkeeper: ["Chase documents and paperwork until they're in"]
      },
      say: ["Just showed Oak Lane to the Kims. They loved the garden.", "Send every seller their Friday update.", "Who came to Sunday's show day?", "Book a second viewing Thursday morning."]
    },
    professional: {
      label: "Professional services", eg: "consultants, accountants, lawyers, agencies",
      hours: 12, rate: 1600, job: 45000, enq: 10, miss: 0.15, win: 0.25,
      hire: ["sales", "bookkeeper", "marketer"],
      tasks: {
        core: ["Meeting notes and next steps written for you", "Proposals and follow-ups drafted in your voice"],
        sales: ["Find companies that fit your best clients", "Follow up every proposal until you get an answer"],
        bookkeeper: ["Send invoices on time and chase late payers"],
        marketer: ["Turn your expertise into weekly posts and a newsletter"]
      },
      say: ["Good call with Lena at Northwind. Proposal by Friday.", "Block two hours tomorrow to write it.", "What's still open from this week?", "Draft a thank-you to everyone I met today."]
    },
    retail: {
      label: "Shops and e-commerce", eg: "boutiques, online stores, showrooms",
      hours: 8, rate: 550, job: 1500, enq: 60, miss: 0.2, win: 0.2,
      hire: ["marketer", "bookkeeper", "sales"],
      tasks: {
        core: ["Supplier and customer emails drafted for you", "A morning briefing on orders and stock questions"],
        marketer: ["New-stock posts and a monthly newsletter", "Review requests after every order"],
        bookkeeper: ["Receipts and supplier invoices filed"],
        sales: ["Find shops and companies for wholesale orders"]
      },
      say: ["Tell everyone on the list the new range is in.", "Reply to the lady asking about size 8.", "What sold best this week?", "Remind me to reorder the candles."]
    },
    hospitality: {
      label: "Restaurants and hospitality", eg: "restaurants, cafes, guesthouses, venues",
      hours: 8, rate: 550, job: 2000, enq: 80, miss: 0.2, win: 0.3,
      hire: ["marketer", "bookkeeper", "sales"],
      tasks: {
        core: ["Supplier orders and staff notes by voice", "A morning briefing on bookings and events"],
        marketer: ["Specials and events posted in your brand", "Reply to every review"],
        bookkeeper: ["Supplier invoices and receipts filed"],
        sales: ["Find companies for year-end functions and catering"]
      },
      say: ["Post tonight's special.", "Who's booked for Saturday?", "Order more coffee beans from Bean Co.", "Reply to yesterday's reviews."]
    },
    health_beauty: {
      label: "Salons, spas and wellness", eg: "hair, beauty, spas, gyms, therapists",
      hours: 8, rate: 600, job: 1200, enq: 60, miss: 0.25, win: 0.5,
      hire: ["marketer", "bookkeeper", "sales"],
      tasks: {
        core: ["Client notes saved after each appointment", "Reminders for clients who are due back"],
        marketer: ["Show your work in posts, in your brand", "Ask happy clients for reviews"],
        bookkeeper: ["Daily takings and supplier invoices filed"],
        sales: ["Find local companies for staff wellness days"]
      },
      say: ["Sarah's colour was 7.3 with a gloss.", "Who's due back this month?", "Fill tomorrow's 2pm gap.", "Post today's best before-and-after."]
    },
    recruitment: {
      label: "Recruitment and staffing", eg: "recruiters, staffing and placement agencies",
      hours: 14, rate: 1000, job: 70000, enq: 20, miss: 0.2, win: 0.05,
      hire: ["sales", "marketer", "bookkeeper"],
      tasks: {
        core: ["Candidate and client notes after every call", "Interview bookings and follow-ups drafted"],
        sales: ["Find companies that are hiring in your niche", "Follow up every client and candidate"],
        marketer: ["Job posts in your brand"],
        bookkeeper: ["Invoice placements and chase fees"]
      },
      say: ["Great call with Priya. Strong for the Cape Town role.", "Book her second interview Thursday.", "Who haven't I updated this week?", "Send the shortlist to Mark."]
    },
    coaching: {
      label: "Coaches, trainers and tutors", eg: "coaches, personal trainers, tutors, courses",
      hours: 10, rate: 1100, job: 10000, enq: 15, miss: 0.2, win: 0.2,
      hire: ["marketer", "sales", "bookkeeper"],
      tasks: {
        core: ["Session notes and homework sent after each session", "A morning briefing on who's booked"],
        marketer: ["Weekly tips as posts and a newsletter in your brand"],
        sales: ["Follow up everyone who enquired but didn't book"],
        bookkeeper: ["Invoices and payment reminders"]
      },
      say: ["Great session with Tom. Send him this week's plan.", "Who hasn't paid for November?", "Post a tip about morning routines.", "Book Jane's next three sessions."]
    },
    automotive: {
      label: "Car sales and motor trade", eg: "dealerships, used cars, workshops",
      hours: 12, rate: 800, job: 25000, enq: 40, miss: 0.2, win: 0.08,
      hire: ["sales", "marketer", "bookkeeper"],
      tasks: {
        core: ["Talk after every test drive: notes and next step saved", "Finance and trade-in follow-ups drafted"],
        sales: ["Follow up every enquiry until they buy or say no"],
        marketer: ["New-stock posts in your brand"],
        bookkeeper: ["Invoices and paperwork chased"]
      },
      say: ["Just did a test drive with Ahmed. He wants the white one.", "Send him the finance options.", "Who enquired this week and hasn't come in?", "Book the Polo in for a service Friday."]
    },
    other: {
      // pick: what the choice is called in a list, the same words as the home page and the app. label: how a sentence names it.
      label: "Another kind of business", pick: "Something else", eg: "anything else with customers",
      hours: 10, rate: 800, job: 9000, enq: 20, miss: 0.2, win: 0.2,
      hire: ["sales", "bookkeeper", "marketer"],
      tasks: {
        core: ["Talk after anything: emails, tasks and notes done for you", "A morning briefing on what matters today"],
        sales: ["Find and follow up new customers"],
        bookkeeper: ["Invoices, receipts and chasing payments"],
        marketer: ["Posts and reviews in your brand"]
      },
      say: ["Just met with a new client. Send a thank-you.", "What's still open?", "Remind me to call the supplier.", "Who still owes me money?"]
    }
  };

  var SEAT = 1199;         // rand a person a month, Teams (9 Dec 2026). Add-ons R5,000 a month each; AI use on the company's own card.
  var SAVE_SHARE = 0.45;   // share of admin time Ferdinand takes on
  var ANSWERED = 0.6;      // share of missed enquiries a rep could still follow up (example figure)
  var PROSPECTS = 100;     // new prospects the AI Sales Outbound contacts a month (about 5 a working day)
  var REPLY = 0.05;        // prospects who reply and want to talk

  function estimate(typeKey, people, overrides) {
    var t = Object.assign({}, TYPES[typeKey] || TYPES.other, overrides || {});
    var n = Math.max(1, Math.round(people || 1));
    var hoursWeek = n * t.hours * SAVE_SHARE;
    var hoursMonth = hoursWeek * 52 / 12;
    var timeValue = hoursMonth * t.rate;
    var recovered = n * t.enq * t.miss * ANSWERED;
    var recoveredValue = recovered * t.win * t.job;
    var conversations = PROSPECTS * REPLY;
    // Every AI employee for this kind of business, in the order it is added. Each sits in an add-on.
    var hires = t.hire.slice();
    var hireCost = hires.reduce(function (a, k) { return a + EMP[k].price * (EMP[k].perPerson ? n : 1); }, 0);
    var cost = SEAT * n + hireCost;
    var gain = timeValue + recoveredValue;
    return {
      type: t, key: typeKey in TYPES ? typeKey : "other", people: n,
      hoursWeek: hoursWeek, hoursMonth: hoursMonth, timeValue: timeValue,
      recovered: recovered, recoveredValue: recoveredValue, conversations: conversations,
      hires: hires, cost: cost, gain: gain, multiple: gain / cost
    };
  }

  window.FERDINAND_ASSESS = { ENDPOINT: ENDPOINT, EMP: EMP, TYPES: TYPES, estimate: estimate,
    assumptions: { SEAT: SEAT, SAVE_SHARE: SAVE_SHARE, ANSWERED: ANSWERED, PROSPECTS: PROSPECTS, REPLY: REPLY } };
})();
