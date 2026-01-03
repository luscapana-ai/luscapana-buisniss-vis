
import React from 'react';
import { ExternalLink, Building2, BookOpen, Truck, Anchor, Map, AtSign, Ship, Warehouse, Gamepad2 } from 'lucide-react';

const resources = [
  {
    category: "Luscapana Official Channels",
    icon: <AtSign className="text-purple-600" aria-hidden="true" />,
    links: [
      { name: "Instagram (@luscapana_oxford)", url: "https://instagram.com/luscapana_oxford", desc: "Visual updates on new hobby arrivals, latte art, and daily specials." },
      { name: "TikTok (@luscapana)", url: "https://tiktok.com/@luscapana", desc: "Behind the scenes, quick tutorials, and community highlights." },
      { name: "Discord Community", url: "https://discord.gg/luscapana", desc: "Join the Oxford hub for game matchmaking, tournament signups, and chat." },
      { name: "Facebook Page", url: "https://facebook.com/luscapana", desc: "Official events calendar, workshop dates, and community announcements." }
    ]
  },
  {
    category: "Esports & Tournament Platforms",
    icon: <Gamepad2 className="text-cyan-600" aria-hidden="true" />,
    links: [
      { name: "Battlefy", url: "https://battlefy.com/", desc: "Leading platform for organizing brackets for LoL, Valorant, and more." },
      { name: "Start.gg (Smash.gg)", url: "https://www.start.gg/", desc: "Essential for fighting game tournaments (Street Fighter, Tekken)." },
      { name: "Faceit", url: "https://www.faceit.com/", desc: "Competitive platform for CS:GO/CS2 and TF2 leagues." },
      { name: "Toornament", url: "https://www.toornament.com/", desc: "Professional tournament engine for leagues and seasons." },
      { name: "Twitch.tv", url: "https://twitch.tv/", desc: "Primary streaming platform for broadcasting your events." },
      { name: "Discord Developers", url: "https://discord.com/developers/docs/intro", desc: "Resources for setting up tournament bots and community servers." }
    ]
  },
  {
    category: "Oxford Commercial Property & Land",
    icon: <Warehouse className="text-emerald-600" aria-hidden="true" />,
    links: [
      { name: "VSL & Partners", url: "https://www.vslandp.com/", desc: "Leading commercial property agents in Oxford. Good for industrial units." },
      { name: "Rightmove Commercial Oxford", url: "https://www.rightmove.co.uk/commercial-property-for-sale/Oxford.html", desc: "Search engine for warehouse, retail, and land listings." },
      { name: "Carter Jonas Oxford", url: "https://www.carterjonas.co.uk/estate-agents/oxford-commercial", desc: "Premium commercial agents handling larger estates and developments." },
      { name: "Oxford City Council - Property", url: "https://www.oxford.gov.uk/commercial-property", desc: "Council-owned commercial properties available to let." }
    ]
  },
  {
    category: "Marine & Waterway Services",
    icon: <Ship className="text-cyan-600" aria-hidden="true" />,
    links: [
      { name: "Environment Agency - River Thames Conditions", url: "https://www.gov.uk/guidance/river-thames-current-river-conditions", desc: "CRITICAL: Check for 'Red Boards' (Strong Stream Advice) before trading on the river." },
      { name: "Canal & River Trust - Notices", url: "https://canalrivertrust.org.uk/notices", desc: "Check for lock closures and stoppages on the Oxford Canal." },
      { name: "Bossoms Boatyard (Binsey)", url: "https://bossoms.com/", desc: "Historic boatyard near Port Meadow. Repairs, moorings, and specialist marine services." },
      { name: "College Cruisers (Jericho)", url: "https://www.collegecruisers.com/", desc: "Located at Combe Road. Pump-out services, diesel, and gas in the heart of Oxford." },
      { name: "Oxford Cruisers (Eynsham)", url: "https://www.oxford-cruisers.co.uk/", desc: "Craneage, welding, and hull blacking services just outside the city." },
      { name: "Tooley's Boatyard (Banbury)", url: "https://tooleysboatyard.co.uk/", desc: "Historic dry dock for major hull repairs north of Oxford." }
    ]
  },
  {
    category: "Regulatory & Legal",
    icon: <Building2 className="text-blue-500" aria-hidden="true" />,
    links: [
      { name: "Oxford City Council - Business Rates", url: "https://www.oxford.gov.uk/business-rates", desc: "Calculate your rates liability." },
      { name: "Oxford Licensing", url: "https://www.oxford.gov.uk/licensing", desc: "Alcohol, entertainment, and late-night refreshment licenses." },
      { name: "UK Gov - Set up a limited company", url: "https://www.gov.uk/set-up-limited-company", desc: "Official Companies House registration." },
      { name: "Food Standards Agency", url: "https://www.food.gov.uk/business-guidance", desc: "Hygiene ratings and safety management packs." }
    ]
  },
  {
    category: "Oxfordshire Fishing Suppliers",
    icon: <Map className="text-teal-600" aria-hidden="true" />,
    links: [
      { name: "State Fishing Tackle (Witney)", url: "https://statefishingtackle.co.uk/", desc: "Local Oxfordshire specialist. Potential partner or competitor." },
      { name: "Top Tackle (Oxford)", url: "http://www.toptackle.co.uk/", desc: "Long-standing local Oxford retailer." },
      { name: "Go Outdoors (Oxford)", url: "https://www.gooutdoors.co.uk/stores/oxford", desc: "Local branch of national outdoor retailer (Penhall Road)." },
      { name: "Predator Angling (Kidlington)", url: "https://www.predatorangling.co.uk/", desc: "Specialist predator and carp tackle nearby." }
    ]
  },
  {
    category: "National UK Tackle Shop Directory",
    icon: <Anchor className="text-blue-600" aria-hidden="true" />,
    links: [
      { name: "Angling Direct", url: "https://www.anglingdirect.co.uk/", desc: "UK's largest fishing tackle retailer. Huge stock of all major brands." },
      { name: "Total Fishing Tackle", url: "https://www.total-fishing-tackle.com/", desc: "Essex-based giant, massive online presence for high-end carp gear." },
      { name: "Fishing Republic", url: "https://www.fishingrepublic.co.uk/", desc: "Part of the JD Sports group, covers all disciplines nationwide." },
      { name: "Glasgow Angling Centre", url: "https://www.fishingmegastore.com/", desc: "One of Europe's largest superstores, serving Scotland and the UK." },
      { name: "The Tackle Box", url: "https://www.tacklebox.co.uk/", desc: "Dartford-based, legendary status in the carp fishing world." },
      { name: "Johnson Ross Tackle", url: "https://johnsonrosstackle.co.uk/", desc: "Premier specialist retailer known for high-end custom gear." },
      { name: "Bristol Angling Centre", url: "https://www.bristolangling.com/", desc: "Key supplier for the South West, extensive showroom." },
      { name: "Veals Mail Order", url: "https://www.veals.co.uk/", desc: "The UK's #1 specialist for sea fishing tackle and bait." },
      { name: "Fosters of Birmingham", url: "https://www.fostersofbirmingham.co.uk/", desc: "Midlands superstore, excellent for match and coarse fishing." },
      { name: "Eric's Angling Centre", url: "https://ericsangling.co.uk/", desc: "Leeds-based major retailer, linked to Farlows Lake." },
      { name: "Hinders of Swindon", url: "https://hinders.co.uk/", desc: "Famous for bait development and specialist tackle." },
      { name: "Ted Carter (Preston)", url: "https://www.tedcarter.co.uk/", desc: "Historic northern retailer serving all disciplines." },
      { name: "BobCo Tackle", url: "https://www.bobcotackle.co.uk/", desc: "Leeds superstore, massive range for match and carp." },
      { name: "Chapmans Angling", url: "https://www.chapmansangling.co.uk/", desc: "Huge inventory, based in Scunthorpe and Hull." },
      { name: "Nathans of Derby", url: "https://www.nathansofderby.com/", desc: "Trusted Midlands retailer serving all disciplines." },
      { name: "Yateley Angling Centre", url: "https://www.yateleyangling.co.uk/", desc: "Historic specialist shop near the famous lakes." },
      { name: "Poingdestres", url: "https://www.poingdestres.co.uk/", desc: "Southampton based, serving anglers since 1970." },
      { name: "Walkers of Trowell", url: "https://www.walkersoftrowell.com/", desc: "Premier Midlands tackle dealer, expert advice." },
      { name: "Specialist Tackle", url: "https://www.specialist-tackle.co.uk/", desc: "Romford based, high-end carp and predator gear." },
      { name: "Wickford Angling", url: "https://www.wickfordangling.co.uk/", desc: "Essex specialist with large showroom." },
      { name: "Danson Angling", url: "https://www.dansonangling.co.uk/", desc: "Kent based, extensive coarse and match range." },
      { name: "Tackleuk", url: "https://www.tackleuk.co.uk/", desc: "Yeovil based, huge online catalogue." }
    ]
  },
  {
    category: "Specialist & Regional Tackle Shops",
    icon: <Map className="text-indigo-500" aria-hidden="true" />,
    links: [
      { name: "Tackle Fanatics", url: "https://www.tacklefanatics.co.uk/", desc: "London based. Huge range of new and pre-owned premium tackle." },
      { name: "Todber Manor", url: "https://www.todbermanor.co.uk/", desc: "Dorset's premier tackle shop, located on a fishery complex." },
      { name: "Gerry's Fishing", url: "https://www.gerrysfishing.com/", desc: "Morecambe based. One of the UK's leading sea fishing specialists." },
      { name: "Uttings", url: "https://www.uttings.co.uk/", desc: "Norwich based. Major stockist for shooting and fishing clothing/footwear." },
      { name: "Mullarkeys", url: "https://www.mullarkeys.co.uk/", desc: "Burton-on-Trent. Family run, huge stock of coarse and match gear." },
      { name: "Fishing Tackle and Bait", url: "https://www.fishingtackleandbait.co.uk/", desc: "Northern Ireland's largest tackle shop, shipping UK wide." },
      { name: "Bennetts Angling Store", url: "https://www.bennettsangling.co.uk/", desc: "Sheffield. 'Mount Zion'. Historic shop with massive inventory." },
      { name: "Future Fishing", url: "https://futurefishing.co.uk/", desc: "Newark. Modern superstore with a huge predator and carp range." },
      { name: "Stapeley Angling Center", url: "https://stapeleyangling.co.uk/", desc: "Nantwich. Comprehensive range for the specimen angler." },
      { name: "Lathams Fishing", url: "https://www.lathams-fishing.co.uk/", desc: "Potter Heigham. Specialist for the Norfolk Broads angler." }
    ]
  },
  {
    category: "Local Support & Networking",
    icon: <BookOpen className="text-green-500" aria-hidden="true" />,
    links: [
      { name: "Oxfordshire LEP", url: "https://www.oxfordshirelep.com/", desc: "Local Enterprise Partnership for grants and growth support." },
      { name: "Experience Oxfordshire", url: "https://www.experienceoxfordshire.org/partner/", desc: "Tourism and visitor economy partnership." },
      { name: "Indie Oxford", url: "https://independentoxford.com/", desc: "Community of independent businesses in Oxfordshire." }
    ]
  },
  {
    category: "General Suppliers & Logistics",
    icon: <Truck className="text-orange-500" aria-hidden="true" />,
    links: [
      { name: "Oxford City Farm", url: "https://www.oxfordcityfarm.org.uk/", desc: "Potential local produce partner for the cafe." },
      { name: "Kingdom Coffee", url: "https://www.kingdomcoffee.co.uk/", desc: "UK based wholesale coffee supplier (popular in region)." },
      { name: "Esdevium Games (Asmodee UK)", url: "https://www.asmodee.co.uk/", desc: "Major UK distributor for board games and hobby supplies." }
    ]
  }
];

const ResourceHub: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-indigo-900 text-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-2">Oxford Resource Directory</h2>
        <p className="text-indigo-200">Curated links for Luscapana's operational needs, suppliers, and legal compliance.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {resources.map((res, idx) => (
          <div key={idx} className={`bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow ${res.category.includes('National') || res.category.includes('Specialist') ? 'md:col-span-2' : ''}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-slate-50 rounded-lg" aria-hidden="true">
                {res.icon}
              </div>
              <h3 className="font-bold text-slate-800">{res.category}</h3>
            </div>
            <ul className={`grid gap-4 ${res.category.includes('National') || res.category.includes('Specialist') ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {res.links.map((link, lIdx) => (
                <li key={lIdx} className="group">
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="block p-2 rounded hover:bg-slate-50 transition-colors"
                    aria-label={`${link.name}: ${link.desc}. Opens in a new tab.`}
                  >
                    <div className="flex items-center justify-between text-indigo-600 font-medium mb-1 group-hover:underline">
                      {link.name}
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-slate-500">{link.desc}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourceHub;