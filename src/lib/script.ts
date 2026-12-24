export const SLIDE_TITLES = [
  "The hook",
  "The problem",
  "The big idea",
  "Returnload AI",
  "One truck, three businesses",
  "How it works",
  "The business model",
  "The numbers",
  "Impact and future",
  "The close",
] as const;

export type Note = {
  presenter: "Presenter 1" | "Presenter 2";
  minutes: string;
  paragraphs: string[];
  cue?: string;
};

export const NOTES: Note[] = [
  {
    presenter: "Presenter 1",
    minutes: "1:10",
    paragraphs: [
      "Good evening. I am Presenter One, and with me is Presenter Two.",
      "Before markets or margins, look at the road. That is a freight truck on a Pakistani highway — the kind of vehicle that keeps this country supplied. Food, fabric, spare parts, factory output. The economy moves on wheels like these.",
      "Loadshare 360 starts with one question. What if every truck could earn on its journey back?",
      "Too often, it cannot. It delivers the outbound load, turns around, and the trailer is empty. The diesel is not empty. The tolls are not empty. The driver's day is not empty. Only the revenue is.",
      "We are here at Dream to Reality because that waste is a design problem. Don't move empty. Move smart.",
      "Tonight: the gap, the network, and a business that partners with trucks instead of buying them.",
    ],
  },
  {
    presenter: "Presenter 1",
    minutes: "1:20",
    paragraphs: [
      "Let me split the journey in two.",
      "On the left, a truck leaves Karachi for Lahore with cargo on board. Someone paid for that space. The trip has a purpose.",
      "On the right, the same truck heads back. The box is hollow. Every kilometre home is a cost with no invoice attached.",
      "And while that empty trailer is rolling, a business in Lahore is trying to send goods toward Karachi. They need a truck. A suitable truck is already on the road. The two sides simply do not meet.",
      "Three things follow. Empty trucks waste earning opportunities for the people who own and drive them. Unused capacity increases transportation costs, because an empty return still burns fuel. And businesses struggle to find suitable transport when the search is phone calls, brokers, and luck.",
      "Pakistan is not short of metal on the highway. It is short of a way to see the space that is about to go unused.",
    ],
  },
  {
    presenter: "Presenter 1",
    minutes: "1:10",
    paragraphs: [
      "So we built the meeting point.",
      "Loadshare 360 is an intelligent freight-sharing network. On one side, businesses with cargo — a mill, a distributor, a supplier who does not need, or cannot fill, an entire trailer.",
      "On the other side, available trucks. Trucks with a free bay. Trucks that have just unloaded. Trucks whose next profitable kilometre has not been found yet.",
      "In the centre, the platform. Demand comes in. Capacity comes in. Loadshare matches them.",
      "Please hear the line we want this room to remember: we don't need more trucks. We need smarter use of existing trucks.",
      "We are not asking anyone to fund a yard. We are asking the trucks already licensed, already insured, already moving, to stop wasting the return.",
    ],
  },
  {
    presenter: "Presenter 1",
    minutes: "1:30",
    paragraphs: [
      "This is Returnload AI. I will label it plainly: what you are watching is a simulated platform concept. It is a demonstration of the logic, not a live dispatch from the motorway.",
      "Follow the truck. It runs Karachi to Lahore and completes the delivery. In the old world, the story ends there.",
      "In our world, the moment the load is off, the system goes to work. Scanning routes. Matching available cargo. Checking truck capacity — because a match is not a pin on a map. The weight has to fit. The dimensions have to fit. The handling has to be safe. The schedule has to agree.",
      "Match found. Now watch the same truck take a paid shipment back toward Karachi.",
      "Turn empty journeys into earning opportunities. That is the product. A coordinator that treats the return leg as inventory, not as an afterthought.",
    ],
  },
  {
    presenter: "Presenter 1",
    minutes: "1:15",
    cue: "Hand to Presenter 2.",
    paragraphs: [
      "Sharing is not only about the way back. It is also about the space inside a single departure.",
      "One truck. Three businesses. Business A needs about forty percent of the trailer. Business B, thirty-five. Business C, twenty-five. None of them, alone, may have justified the whole vehicle. Together, the trailer leaves full.",
      "Pay for the space you need. Not the entire truck.",
      "This only works with discipline. Cargo must be compatible in weight, dimensions, handling, and delivery schedule. We do not put conflicting goods in the same box to chase a higher fill rate. If the physics or the timing do not agree, the match is refused.",
      "That is how sharing stays trustworthy. I will hand the second half to Presenter Two — how a shipment moves, how we earn, and why the numbers are a model, not a promise.",
    ],
  },
  {
    presenter: "Presenter 2",
    minutes: "1:20",
    paragraphs: [
      "Thank you. Forget the flowchart. A shipment on Loadshare is a journey with five beats, and the truck does not stop being useful at the end of it.",
      "First, a business requests transportation. Where, when, how much, and how it must be handled.",
      "Second, the platform finds suitable trucks — including vehicles about to finish a job nearby.",
      "Third, the system matches compatible cargo. If another shipper can share the trailer safely, the load is built that way. If not, it stays a dedicated move.",
      "Fourth, the transporter accepts the booking. A human still says yes. We coordinate. We do not seize the steering wheel.",
      "Fifth, delivery is tracked, and as the truck unloads, return cargo is identified. The loop closes. The journey that used to die at the dock becomes the start of the next invoice.",
    ],
  },
  {
    presenter: "Presenter 2",
    minutes: "1:15",
    paragraphs: [
      "Here is how Loadshare 360 earns, and how much metal we need to own. None.",
      "Five streams. A freight booking commission of eight to twelve percent. Shared-load coordination fees, because assembling compatible shippers is real work. Fleet subscriptions for transporters who want steady matched freight. Premium tracking for shippers who want a closer view. And, as trust grows, corporate logistics contracts.",
      "Our proposed startup investment is thirty-five point five lakh rupees.",
      "Read that against the model: we initially partner with existing truck owners instead of purchasing our own fleet. Capital is for the platform, onboarding, the pilot corridor, and the team that makes the first matches undeniable. Not for a parking yard.",
    ],
  },
  {
    presenter: "Presenter 2",
    minutes: "1:30",
    paragraphs: [
      "Now the numbers. I will say this twice, because you should hold us to it. These are illustrative assumptions. They are not guaranteed results.",
      "Picture one operating month after the pilot has density. Three hundred completed shipments. Average freight value, one hundred thousand rupees. Thirty million rupees of freight transaction value passes through Loadshare.",
      "That thirty million is not our revenue. It is the value of other people's cargo, on other people's trucks. We coordinate it. We do not own it.",
      "Commission, inside the eight-to-twelve range, is modelled at three million. Other revenue — fees, subscriptions, tracking — four hundred thousand. Total company revenue: three point four million. Operating expenses: one point six million. Estimated operating profit: one point eight million.",
      "The chart deliberately leaves out the thirty million, so you can see the business we actually keep. Freight transaction value and platform revenue are different things. We will not blur them.",
    ],
  },
  {
    presenter: "Presenter 2",
    minutes: "1:15",
    paragraphs: [
      "If the pilot works, the impact is concrete. Fewer avoidable empty journeys. Better use of truck capacity. More earning opportunities for transporters. Potentially lower transport costs, because a shared or return load spreads a trip that was going to happen anyway. More efficient logistics — fewer wasted kilometres for the same economy.",
      "We are ambitious about the map, and realistic about the sequence.",
      "Year one is a pilot operation. One corridor. Real shippers. Real truck owners. Proof that return loads and shared bays close.",
      "Year two, we expand the business and transporter network. More lanes, more density, the same asset-light rule.",
      "Year three, a wider national freight network. Not a claim that every road is covered in thirty-six months. A direction: win the corridor, then earn the right to widen it.",
    ],
  },
  {
    presenter: "Presenter 2",
    minutes: "1:00",
    cue: "Stop. Invite questions.",
    paragraphs: [
      "We began in the dark, with one truck and a question. We end at sunrise, with a fleet that does not have to roll home hollow.",
      "Loadshare 360. Don't move empty. Move smart.",
      "One truck. Multiple opportunities. Smarter transportation.",
      "We are not building another trucking company. We are building a smarter way to move the world.",
      "Thank you. We welcome your questions.",
    ],
  },
];
