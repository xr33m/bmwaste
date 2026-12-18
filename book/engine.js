/* B.M Waste booking engine. Built by booking/build.py from booking/src; do not edit here. */
(function(){
"use strict";
const ITEMS=[{"id":"rubbish-bag","n":"Rubbish bag","c":["bags","popular"],"p":6,"i":0,"st":2.5,"v":0.0083,"o":668,"ic":"trash","al":["bin bag","black bag","black bin bag","bin liner","refuse sack","rubbish sack","trash bag","garbage bag","general waste","household waste","rubbish","junk","waste","bag"],"b":0.8,"u":"per bag"},{"id":"flattened-box","n":"Flattened box","c":["bags","popular"],"p":2.5,"i":0,"st":1,"v":0.005,"o":252,"ic":"box","al":["box","boxes","carton","cardboard","cardboard box","cardboard boxes","packaging","moving box","moving boxes","flattened box","flat box","flat boxes"],"b":0.3,"u":"each"},{"id":"double-mattress","n":"Double mattress","c":["beds","popular"],"p":55,"i":0,"st":10,"v":0.0385,"o":796,"ic":"x:mattress","al":["mattress","double bed mattress"],"tg":"bedroom","b":6},{"id":"dining-chair","n":"Dining chair","c":["sofas","furniture"],"p":9.5,"i":0,"d":2.5,"st":0,"v":0.01,"o":202,"ic":"chair-02","al":["chair","kitchen chair","wooden chair","dining chairs"],"tg":"kitchen|dining","b":1.5},{"id":"3-seater-sofa","n":"3-seater sofa","c":["sofas","popular"],"p":89,"i":0,"d":10,"st":10,"v":0.1429,"o":526,"ic":"x:sofa3","al":["sofa","couch","settee","three seater","3 seater","large sofa","chesterfield","leather sofa"],"tg":"living room|lounge","b":15},{"id":"2-seater-sofa","n":"2-seater sofa","c":["sofas","popular"],"p":69,"i":0,"d":10,"st":10,"v":0.1,"o":467,"ic":"x:sofa2","al":["sofa","couch","settee","two seater","2 seater","loveseat","love seat","small sofa"],"tg":"living room|lounge","b":11},{"id":"quarter-van","n":"¼ load","c":["loads"],"p":150,"i":0,"d":25,"st":25,"v":0.25,"o":456,"ic":"van25","al":["quarter load","quarter van","1/4 load","small load","small van load","van load","few bags","small clearance","bedroom clearance","one room"],"tg":"clearance","b":25,"cap":250,"spec":"Up to 250 kg"},{"id":"double-bed-frame","n":"Double bed frame","c":["beds","popular"],"p":30,"i":0,"d":10,"st":10,"v":0.02,"o":430,"ic":"bed-double","al":["bed","double bed","bed frame","bedframe","wooden bed","metal bed"],"tg":"bedroom","b":4},{"id":"king-size-mattress","n":"King-size mattress","c":["beds","popular"],"p":59,"i":0,"st":10,"v":0.0435,"o":356,"ic":"x:mattress","al":["mattress","king mattress","queen mattress","kingsize mattress","king size mattress"],"tg":"bedroom","b":7.5},{"id":"office-chair","n":"Office chair","c":["sofas","furniture","popular"],"p":12,"i":0,"st":5,"v":0.0333,"o":222,"ic":"office-chair","al":["desk chair","swivel chair","gaming chair","computer chair","chair"],"tg":"office","b":3},{"id":"chest-of-drawers","n":"Chest of drawers","c":["furniture","popular"],"p":25,"i":0,"d":10,"st":10,"v":0.0033,"o":268,"ic":"cabinet-03","al":["drawers","dresser","chest","tallboy","drawer unit","commode"],"tg":"bedroom","b":4.5},{"id":"wheelie-bin-full","n":"Wheelie bin, full","c":["bags"],"p":40,"i":0,"st":5,"v":0.0333,"o":219,"ic":"delete-02","al":["wheelie bin","bin","dustbin","full bin","black bin","household bin"],"b":2.5,"kg":20},{"id":"flooring","n":"Flooring","c":["diy"],"p":1,"i":0,"st":1,"v":0.0033,"o":21,"ic":"layers-01","al":["flooring","laminate","laminate flooring","wood flooring","vinyl","lino","floor"],"tg":"building","b":0,"u":"per plank","kg":1.5},{"id":"carpet-or-rug","n":"Carpet or rug","c":["diy","furniture"],"p":5,"i":0,"st":2,"v":0.005,"o":116,"ic":"prayer-rug-02","al":["carpet","rug","mat","runner","carpets"],"tg":"living room|bedroom","b":3,"u":"per m²","kg":2.5},{"id":"king-size-bed-frame","n":"King-size bed frame","c":["beds","popular"],"p":40,"i":0,"d":10,"st":10,"v":0.02,"o":263,"ic":"bed","al":["bed","king bed","queen bed","king size bed","kingsize bed","bed frame","bedframe"],"tg":"bedroom","b":5},{"id":"pallet-light","n":"Pallet, light","c":["bags","diy"],"p":12,"i":0,"st":0,"v":0.0147,"o":101,"ic":"container","al":["pallet","palette","wooden pallet","skid"],"b":1.5,"kg":15},{"id":"bedside-table","n":"Bedside table","c":["beds","furniture"],"p":12,"i":0,"d":3,"st":2,"v":0.0025,"o":136,"ic":"cabinet-01","al":["nightstand","night stand","bedside cabinet","side table","bedside drawers","night table"],"tg":"bedroom","b":1},{"id":"corner-sofa","n":"Corner sofa","c":["sofas"],"p":109,"i":0,"d":10,"st":10,"v":0.2,"o":189,"ic":"sofa-03","al":["l shaped sofa","l shape sofa","sectional","corner couch","modular sofa","sofa","couch"],"tg":"living room|lounge","b":24},{"id":"half-van","n":"½ load","c":["loads"],"p":250,"i":0,"d":25,"st":25,"v":0.5,"o":187,"ic":"van50","al":["half load","half van","1/2 load","half a van","medium load","van load","garage clearance","shed clearance","flat clearance","clear out","studio","studio flat","bedsit"],"tg":"clearance","b":50,"cap":500,"spec":"Up to 500 kg"},{"id":"single-mattress","n":"Single mattress","c":["beds"],"p":49,"i":0,"st":10,"v":0.02,"o":147,"ic":"x:mattress","al":["mattress","single bed mattress","kids mattress","childs mattress"],"tg":"bedroom","b":4},{"id":"paint","n":"Paint","c":["diy"],"p":6,"i":0,"st":0,"v":0.001,"o":35,"ic":"paint-bucket","al":["paint tin","paint pot","emulsion","paint cans","tins of paint"],"tg":"building","b":0.3,"u":"per tin, up to 1 L","kg":1.5},{"id":"double-divan-base","n":"Double divan base","c":["beds"],"p":40,"i":0,"d":10,"st":10,"v":0.0333,"o":169,"ic":"x:divan","al":["divan","bed base","box spring","divan base","double divan"],"tg":"bedroom","b":7},{"id":"washing-machine","n":"Washing machine","c":["kitchen","popular"],"p":40,"i":0,"st":10,"v":0.0333,"o":176,"ic":"washing-machine","al":["washer","laundry machine","laundry","washer dryer","washerdryer","clothes washer","wash machine","washing mashine","washer machine"],"tg":"kitchen|laundry|appliance|white goods|weee|electrical","b":3.5,"kg":70},{"id":"sofa-bed","n":"Sofa bed","c":["sofas","beds"],"p":95,"i":0,"d":10,"st":10,"v":0.0833,"o":168,"ic":"sofa-02","al":["sofabed","futon","pull out bed","chair bed","sleeper sofa","sofa","couch"],"tg":"living room|bedroom","b":17},{"id":"garden-chair","n":"Garden chair","c":["garden","sofas"],"p":6,"i":0,"st":5,"v":0.02,"o":62,"ic":"chair-04","al":["patio chair","outdoor chair","deck chair","plastic chair","chair","garden furniture","patio set"],"tg":"garden","b":1.5},{"id":"mdf-board","n":"MDF board","c":["diy"],"p":4,"i":0,"st":2,"v":0.001,"o":34,"ic":"layers-01","al":["mdf","mdf board","mdf","board","chipboard","plywood","ply"],"tg":"building","b":0,"u":"per m²","kg":12},{"id":"fridge-freezer","n":"Fridge freezer","c":["kitchen","popular"],"p":89,"i":0,"st":10,"v":0.0286,"o":147,"ic":"refrigerator","al":["fridge","freezer","refrigerator","fridgefreezer","frig","frige","fridge freezer","upright freezer","tall freezer","larder fridge","larder freezer"],"tg":"kitchen|appliance|white goods|weee|electrical","b":7},{"id":"wardrobe-small","n":"Wardrobe, small","c":["furniture"],"p":45,"i":0,"d":10,"st":10,"v":0.01,"o":139,"ic":"wardrobe-01","al":["wardrobe","closet","cupboard","single wardrobe","armoire"],"tg":"bedroom","b":8},{"id":"desk","n":"Desk","c":["furniture"],"p":30,"i":0,"d":10,"st":10,"v":0.04,"o":135,"ic":"desk-01","al":["office desk","computer desk","study desk","writing desk","workstation","computer table"],"tg":"office|bedroom","b":5},{"id":"armchair","n":"Armchair","c":["sofas"],"p":49,"i":0,"d":10,"st":10,"v":0.05,"o":123,"ic":"armchair","al":["chair","recliner","accent chair","lounge chair","easy chair","wingback","arm chair"],"tg":"living room|lounge","b":6},{"id":"cushions-pillows","n":"Cushions & pillows","c":["sofas","beds"],"p":2,"i":0,"st":0,"v":0.0017,"o":39,"ic":"pillow","al":["cushion","pillow","throw pillow","scatter cushion"],"tg":"bedroom|living room","b":0.5},{"id":"tv","n":"TV","c":["electronics"],"p":30,"i":0,"st":5,"v":0.01,"o":111,"ic":"tv-01","al":["television","telly","tele","flat screen","flatscreen","smart tv","plasma","tv"],"tg":"living room|electrical|weee|electrical","b":2},{"id":"bookcase-small","n":"Bookcase, small","c":["furniture"],"p":25,"i":0,"d":10,"st":10,"v":0.01,"o":103,"ic":"bookshelf-03","al":["bookshelf","bookcase","shelves","shelving","shelf unit","shelf"],"tg":"living room|office","b":3},{"id":"full-van","n":"Full load","c":["loads"],"p":400,"i":0,"d":25,"st":25,"v":1.0,"o":118,"ic":"van100","al":["full load","full van","whole van","van","vans","a van","van full","large load","flat clearance","office clearance","loft clearance","garage clearance","junk removal","skip","skip hire","everything","lots of rubbish"],"tg":"clearance","b":100,"cap":1000,"spec":"Up to 1,000 kg"},{"id":"dining-table","n":"Dining table","c":["furniture"],"p":35,"i":0,"d":10,"st":10,"v":0.02,"o":117,"ic":"table-02","al":["table","kitchen table","dinner table","extending table","dining room table"],"tg":"kitchen|dining","b":6},{"id":"garden-waste-bag","n":"Garden waste bag","c":["garden","bags"],"p":25,"i":0,"st":5,"v":0.0333,"o":41,"ic":"leaf-01","al":["green waste","garden rubbish","garden waste","leaves","branches","hedge cuttings","grass cuttings","twigs","clippings","prunings","weeds","garden clearance"],"tg":"garden","b":1.5,"u":"per bag","oo":1},{"id":"coffee-table","n":"Coffee table","c":["furniture","sofas"],"p":25,"i":0,"d":12,"st":6,"v":0.0133,"o":90,"ic":"x:lowtable","al":["table","side table","lounge table","low table"],"tg":"living room|lounge","b":2.5},{"id":"pallet-heavy","n":"Pallet, heavy","c":["bags","diy"],"p":25,"i":0,"st":5,"v":0.01,"o":58,"ic":"container","al":["pallet","palette","euro pallet","wooden pallet","heavy pallet"],"b":2,"kg":30},{"id":"single-bed-frame","n":"Single bed frame","c":["beds"],"p":25,"i":0,"d":10,"st":10,"v":0.02,"o":79,"ic":"bed-single-01","al":["bed","single bed","bed frame","bedframe","kids bed","childs bed"],"tg":"bedroom","b":3},{"id":"microwave","n":"Microwave","c":["kitchen","electronics"],"p":12,"i":0,"st":0,"v":0.005,"o":83,"ic":"microwave","al":["microwave oven","micro","microwaves"],"tg":"kitchen|appliance|weee|electrical","b":1},{"id":"fence-panel","n":"Fence panel","c":["garden","diy"],"p":19,"i":0,"st":0,"v":0.0167,"o":26,"ic":"fence","al":["fence","fencing","garden fence","panel"],"tg":"garden","b":2.5,"oo":1},{"id":"vacuum-cleaner","n":"Vacuum cleaner","c":["kitchen","electronics"],"p":19,"i":0,"st":0,"v":0.005,"o":80,"ic":"vacuum-cleaner","al":["hoover","hover","vacuum","vacuum cleaner","dyson","henry hoover","hoovers"],"tg":"small electrical|weee|electrical","b":0.8},{"id":"under-counter-fridge","n":"Under-counter fridge","c":["kitchen"],"p":69,"i":0,"st":10,"v":0.0143,"o":72,"ic":"fridge","al":["fridge","small fridge","undercounter fridge","under counter fridge","refrigerator","under counter freezer"],"tg":"kitchen|appliance|white goods|weee|electrical","b":3},{"id":"internal-door","n":"Internal door","c":["diy"],"p":12,"i":0,"st":5,"v":0.02,"o":36,"ic":"door-01","al":["door","wooden door","interior door","bedroom door"],"tg":"building","b":2},{"id":"1100-l-bin-full","n":"1100 L bin, full","c":["bags"],"p":100,"i":0,"st":5,"v":0.0769,"o":76,"ic":"delete-02","al":["1100 litre bin","1100l","commercial bin","eurobin","euro bin","large bin","trade bin"],"tg":"office","b":11,"kg":100},{"id":"king-size-divan-base","n":"King-size divan base","c":["beds"],"p":45,"i":0,"d":10,"st":10,"v":0.0667,"o":79,"ic":"x:divan","al":["divan","bed base","box spring","king divan","kingsize divan"],"tg":"bedroom","b":8.5},{"id":"bedding","n":"Bedding","c":["beds"],"p":19,"i":0,"st":0,"v":0.01,"o":51,"ic":"x:duvet","al":["duvet","quilt","sheets","blankets","linen","bed linen","pillows"],"tg":"bedroom","b":1},{"id":"suitcase","n":"Suitcase","c":["more"],"p":12,"i":0,"st":5,"v":0.0133,"o":53,"ic":"luggage-01","al":["luggage","case","travel bag","trunk"],"b":1.5},{"id":"lamp","n":"Lamp","c":["furniture","electronics"],"p":6,"i":0,"st":0,"v":0.005,"o":52,"ic":"lamp-floor","al":["floor lamp","table lamp","light","lampshade","standard lamp","lamps"],"tg":"living room|bedroom","b":1},{"id":"tv-stand","n":"TV stand","c":["furniture","electronics"],"p":45,"i":0,"d":10,"st":10,"v":0.02,"o":69,"ic":"cabinet-04","al":["tv unit","media unit","tv cabinet","entertainment unit","television stand"],"tg":"living room","b":3},{"id":"plasterboard","n":"Plasterboard","c":["diy"],"p":4,"i":0,"st":2,"v":0.0033,"o":9,"ic":"layers-01","al":["plasterboard","drywall","gypsum","plaster board","sheetrock"],"tg":"building","b":0,"u":"per m²","kg":9},{"id":"mattress-topper","n":"Mattress topper","c":["beds"],"p":12,"i":0,"st":2,"v":0.02,"o":59,"ic":"pillow","al":["topper","memory foam topper","mattress pad"],"tg":"bedroom","b":1.5},{"id":"tumble-dryer","n":"Tumble dryer","c":["kitchen"],"p":40,"i":0,"st":10,"v":0.0333,"o":63,"ic":"x:dryer","al":["dryer","drier","clothes dryer","tumble drier","laundry dryer","condenser dryer"],"tg":"kitchen|laundry|appliance|white goods|weee|electrical","b":3.5,"kg":35},{"id":"dishwasher","n":"Dishwasher","c":["kitchen"],"p":40,"i":0,"st":10,"v":0.0333,"o":62,"ic":"dish-washer","al":["dish washer","dishwashing machine","diswasher"],"tg":"kitchen|appliance|white goods|weee|electrical","b":3.5,"kg":45},{"id":"timber-plank","n":"Timber plank","c":["diy"],"p":9.5,"i":0,"st":2.5,"v":0.005,"o":16,"ic":"layers-01","al":["wood","plank","planks","timber","lumber","offcuts","floorboards","logs","firewood"],"tg":"building","b":1,"u":"per plank, up to 2 m","kg":5},{"id":"garden-table","n":"Garden table","c":["garden","furniture"],"p":19,"i":0,"d":10,"st":10,"v":0.0333,"o":52,"ic":"dining-table","al":["patio table","outdoor table","picnic table","bistro table","table","patio set","garden furniture","bistro set"],"tg":"garden","b":4},{"id":"single-divan-base","n":"Single divan base","c":["beds"],"p":30,"i":0,"d":10,"st":10,"v":0.02,"o":52,"ic":"x:divan","al":["divan","bed base","box spring","divan base","single divan"],"tg":"bedroom","b":5},{"id":"660-l-bin-full","n":"660 L bin, full","c":["bags"],"p":60,"i":0,"st":5,"v":0.0667,"o":57,"ic":"delete-02","al":["660 litre bin","660l","commercial bin","eurobin","euro bin","large bin","trade bin"],"tg":"office","b":6.6,"kg":60},{"id":"three-quarter-van","n":"¾ load","c":["loads"],"p":325,"i":0,"d":25,"st":25,"v":0.75,"o":51,"ic":"van75","al":["three quarter load","3/4 load","three quarter van","large load","van load","loft clearance","flat clearance","clear out"],"tg":"clearance","b":75,"cap":750,"spec":"Up to 750 kg"},{"id":"concrete-slab-or-post","n":"Concrete slab or post","c":["diy","garden"],"p":12,"i":0,"st":5,"v":0.01,"o":7,"ic":"x:slab","al":["slab","paving","paving slab","concrete","fence post","post"],"tg":"building|garden","b":2,"u":"each","kg":12.5},{"id":"mirror","n":"Mirror","c":["furniture"],"p":12,"i":0,"st":5,"v":0.005,"o":46,"ic":"mirror-rectangular","al":["wall mirror","full length mirror","looking glass","mirrors"],"tg":"bedroom|bathroom","b":1},{"id":"desk-large","n":"Desk, large","c":["furniture"],"p":70,"i":0,"d":10,"st":10,"v":0.05,"o":42,"ic":"desk-02","al":["large desk","corner desk","executive desk","l shaped desk","office desk","desk"],"tg":"office","b":9},{"id":"footstool","n":"Footstool","c":["sofas"],"p":19,"i":0,"d":10,"st":10,"v":0.02,"o":41,"ic":"sofa-single","al":["pouffe","pouf","ottoman","stool","foot stool","footrest"],"tg":"living room","b":1.5},{"id":"monitor","n":"Monitor","c":["electronics"],"p":12,"i":0,"st":0,"v":0.01,"o":33,"ic":"monitor","al":["screen","computer screen","display","pc monitor"],"tg":"office|electrical|weee|electrical","b":0.8},{"id":"soil-per-bag","n":"Soil, per bag","c":["garden","diy"],"p":25,"i":0,"st":5,"v":0.027,"o":10,"ic":"spade","al":["soil","dirt","earth","topsoil","mud","compost"],"tg":"garden","b":3,"u":"per bag","kg":20},{"id":"printer-small","n":"Printer, small","c":["electronics"],"p":19,"i":0,"st":0,"v":0.0133,"o":37,"ic":"printer","al":["printer","home printer","inkjet","scanner"],"tg":"office|electrical|weee|electrical","b":0.8},{"id":"cooker","n":"Cooker","c":["kitchen"],"p":39,"i":0,"st":10,"v":0.0333,"o":36,"ic":"oven","al":["oven","stove","range","hob","electric cooker","gas cooker","cooker"],"tg":"kitchen|appliance|white goods|weee|electrical","b":4,"kg":50},{"id":"bike","n":"Bike","c":["garden","more"],"p":12,"i":0,"st":5,"v":0.05,"o":27,"ic":"bicycle","al":["bicycle","cycle","push bike","kids bike","scooter"],"tg":"garden|garage","b":3},{"id":"rubble-sack","n":"Rubble sack","c":["diy","bags"],"p":25,"i":0,"st":5,"v":0.01,"o":14,"ic":"shovel","al":["rubble","rubble bag","rubble sack","builders waste","construction waste","debris","hardcore","plaster","renovation waste","building waste"],"tg":"building","b":3,"u":"per bag","kg":20},{"id":"bookcase-large","n":"Bookcase, large","c":["furniture"],"p":70,"i":0,"d":10,"st":10,"v":0.02,"o":30,"ic":"bookshelf-01","al":["bookshelf","bookcase","shelves","shelving","display cabinet","shelf"],"tg":"living room|office","b":8},{"id":"ironing-board","n":"Ironing board","c":["kitchen","more"],"p":4,"i":0,"st":0,"v":0.0033,"o":35,"ic":"t:ironing","al":["ironing","board"],"tg":"laundry","b":0.8},{"id":"sideboard","n":"Sideboard","c":["furniture"],"p":60,"i":0,"d":10,"st":10,"v":0.0286,"o":31,"ic":"cabinet-02","al":["side unit","cabinet","buffet","credenza","storage unit","cupboard","dresser"],"tg":"living room|dining","b":6},{"id":"fan","n":"Fan","c":["electronics","kitchen"],"p":19,"i":0,"st":0,"v":0.002,"o":30,"ic":"fan-01","al":["electric fan","desk fan","pedestal fan","air cooler"],"tg":"small electrical|weee|electrical","b":0.8},{"id":"fire-door","n":"Fire door","c":["diy"],"p":30,"i":0,"st":10,"v":0.02,"o":15,"ic":"door-closed","al":["door","fire door"],"tg":"building","b":2.5,"kg":35},{"id":"shower-screen","n":"Shower screen","c":["diy"],"p":25,"i":0,"st":10,"v":0.002,"o":24,"ic":"shower-head","al":["shower door","glass screen","shower enclosure","shower"],"tg":"bathroom","b":1.5},{"id":"wardrobe-medium","n":"Wardrobe, medium","c":["furniture","popular"],"p":55,"i":0,"d":10,"st":10,"v":0.02,"o":28,"ic":"wardrobe-02","al":["wardrobe","closet","cupboard","double wardrobe","2 door wardrobe","two door wardrobe","armoire"],"tg":"bedroom","b":12},{"id":"american-fridge-freezer","n":"American fridge freezer","c":["kitchen"],"p":119,"i":0,"st":5,"v":0.1,"o":29,"ic":"refrigerator","al":["american fridge","double fridge","side by side fridge","large fridge","us fridge","fridge","freezer"],"tg":"kitchen|appliance|white goods|weee|electrical","b":12,"oo":1},{"id":"laptop","n":"Laptop","c":["electronics"],"p":12,"i":0,"st":0,"v":0.001,"o":19,"ic":"laptop","al":["notebook","macbook","chromebook"],"tg":"office|electrical|weee|electrical","b":0.2},{"id":"wardrobe-large","n":"Wardrobe, large","c":["furniture"],"p":69,"i":0,"d":10,"st":10,"v":0.02,"o":23,"ic":"wardrobe-03","al":["wardrobe","closet","triple wardrobe","fitted wardrobe","3 door wardrobe","three door wardrobe","armoire"],"tg":"bedroom","b":18},{"id":"toilet","n":"Toilet","c":["diy"],"p":30,"i":0,"st":10,"v":0.01,"o":25,"ic":"toilet-01","al":["loo","wc","lavatory","toilet pan","cistern"],"tg":"bathroom","b":2.5,"kg":30},{"id":"treadmill","n":"Treadmill","c":["more"],"p":95,"i":0,"d":10,"st":10,"v":0.05,"o":25,"ic":"treadmill-01","al":["running machine","walking machine","gym equipment"],"tg":"fitness|gym","b":12,"kg":90},{"id":"kettle","n":"Kettle","c":["kitchen"],"p":2.5,"i":0,"st":0,"v":0.001,"o":23,"ic":"kettle","al":["electric kettle"],"tg":"kitchen|appliance|small electrical|weee|electrical","b":0.2},{"id":"large-corner-sofa","n":"Large corner sofa","c":["sofas"],"p":130,"i":0,"d":10,"st":10,"v":0.1429,"o":23,"ic":"sofa-03","al":["u shaped sofa","big corner sofa","sectional","corner couch","sofa","couch"],"tg":"living room|lounge","b":32},{"id":"mini-fridge","n":"Mini fridge","c":["kitchen"],"p":59,"i":0,"st":5,"v":0.0133,"o":20,"ic":"fridge","al":["fridge","drinks fridge","beer fridge","wine fridge","wine cooler","small fridge","table top fridge"],"tg":"kitchen|appliance|weee|electrical","b":1.5},{"id":"radiator","n":"Radiator","c":["diy"],"p":30,"i":0,"st":5,"v":0.01,"o":12,"ic":"heater","al":["rad","heater","central heating radiator","radiator"],"tg":"heating","b":2},{"id":"plant-pot-small","n":"Plant pot, small","c":["garden"],"p":4,"i":0,"st":2,"v":0.0017,"o":6,"ic":"plant-02","al":["pot","planter","flower pot","plant pot","pots"],"tg":"garden","b":0.5},{"id":"tiles","n":"Tiles","c":["diy"],"p":25,"i":0,"st":5,"v":0.001,"o":9,"ic":"grid-view","al":["tiles","tile","ceramic tiles","floor tiles","wall tiles"],"tg":"building|bathroom|kitchen","b":0,"u":"per 20 kg","kg":20},{"id":"dressing-table","n":"Dressing table","c":["furniture"],"p":55,"i":0,"d":10,"st":10,"v":0.01,"o":19,"ic":"mirror","al":["vanity table","makeup table","dresser","vanity"],"tg":"bedroom","b":5},{"id":"lawnmower","n":"Lawnmower","c":["garden"],"p":12,"i":0,"st":5,"v":0.02,"o":14,"ic":"x:mower","al":["mower","lawn mower","grass cutter","strimmer"],"tg":"garden","b":3},{"id":"parasol","n":"Parasol","c":["garden"],"p":6,"i":0,"st":5,"v":0.002,"o":18,"ic":"umbrella","al":["umbrella","sun umbrella","garden umbrella","patio umbrella"],"tg":"garden","b":1.5},{"id":"plant-in-a-pot","n":"Plant in a pot","c":["garden"],"p":45,"i":0,"st":5,"v":0.0133,"o":16,"ic":"plant-01","al":["potted plant","tree in pot","planter with soil","shrub","plant"],"tg":"garden","b":4,"oo":1},{"id":"emperor-mattress","n":"Emperor mattress","c":["beds"],"p":69,"i":0,"st":10,"v":0.05,"o":15,"ic":"x:mattress","al":["mattress","super king mattress","superking mattress","large mattress"],"tg":"bedroom","b":9},{"id":"window","n":"Window","c":["diy"],"p":25,"i":0,"st":10,"v":0.01,"o":5,"ic":"t:window","al":["windows","glass","upvc window","window frame","double glazing"],"tg":"building","b":2.5},{"id":"iron","n":"Iron","c":["kitchen"],"p":2.5,"i":0,"st":0,"v":0.001,"o":15,"ic":"t:ironing-steam","al":["steam iron","clothes iron"],"tg":"laundry|small electrical|weee|electrical","b":0.2},{"id":"toaster","n":"Toaster","c":["kitchen"],"p":4,"i":0,"st":0,"v":0.001,"o":16,"ic":"bread-01","al":["toaster oven"],"tg":"kitchen|appliance|small electrical|weee|electrical","b":0.2},{"id":"computer","n":"Computer","c":["electronics"],"p":12,"i":0,"st":5,"v":0.001,"o":12,"ic":"pc-case","al":["pc","desktop","tower","desktop computer","imac","mac"],"tg":"office|electrical|weee|electrical","b":1},{"id":"filing-cabinet-small","n":"Filing cabinet, small","c":["furniture"],"p":60,"i":0,"st":10,"v":0.005,"o":11,"ic":"cabinet-03","al":["filing cabinet","file cabinet","office drawers","pedestal"],"tg":"office","b":2.5},{"id":"cot","n":"Cot","c":["beds","more"],"p":55,"i":0,"d":10,"st":10,"v":0.02,"o":13,"ic":"baby-bed-01","al":["crib","baby bed","cot bed","toddler bed","moses basket","baby cot"],"tg":"bedroom|nursery","b":4},{"id":"exercise-bike","n":"Exercise bike","c":["more"],"p":95,"i":0,"d":10,"st":10,"v":0.05,"o":12,"ic":"treadmill-02","al":["spin bike","peloton","stationary bike","gym bike","gym equipment"],"tg":"fitness|gym","b":6,"kg":40},{"id":"bath","n":"Bath","c":["diy"],"p":60,"i":0,"st":20,"v":0.05,"o":11,"ic":"bathtub-01","al":["bathtub","tub","bath tub"],"tg":"bathroom","b":8,"kg":40},{"id":"sand-per-bag","n":"Sand, per bag","c":["garden","diy"],"p":30,"i":0,"st":5,"v":0.027,"o":4,"ic":"x:pile","al":["sand","gravel","aggregate","stones"],"tg":"garden|building","b":3,"u":"per bag","kg":20},{"id":"bbq-large","n":"BBQ, large","c":["garden"],"p":95,"i":0,"st":5,"v":0.05,"o":13,"ic":"bbq-grill","al":["gas bbq","barbecue","large grill","weber","bbq","grill"],"tg":"garden","b":5,"oo":1},{"id":"printer-large","n":"Printer, large","c":["electronics"],"p":60,"i":0,"st":5,"v":0.01,"o":10,"ic":"printer","al":["printer","laser printer","large printer"],"tg":"office|electrical|weee|electrical","b":1.5},{"id":"bbq-small","n":"BBQ, small","c":["garden"],"p":30,"i":0,"st":5,"v":0.01,"o":9,"ic":"bbq-grill","al":["barbecue","bbq","grill","barbeque"],"tg":"garden","b":2,"oo":1},{"id":"keyboard-mouse","n":"Keyboard & mouse","c":["electronics"],"p":2.5,"i":0,"st":0,"v":0.0005,"o":9,"ic":"keyboard","al":["keyboard","mouse"],"tg":"office|electrical|weee|electrical","b":0.2},{"id":"adhesives-sealants","n":"Adhesives & sealants","c":["diy"],"p":2.5,"i":0,"st":0,"v":0.001,"o":4,"ic":"paint-roller","al":["glue","silicone","sealant","adhesive","filler","caulk"],"tg":"building","b":0.3},{"id":"office-printer","n":"Office printer","c":["electronics"],"p":110,"i":0,"st":10,"v":0.0333,"o":5,"ic":"printer","al":["photocopier","copier","large printer","multifunction printer","printer"],"tg":"office|electrical|weee|electrical","b":6},{"id":"chest-freezer","n":"Chest freezer","c":["kitchen"],"p":99,"i":0,"st":5,"v":0.05,"o":6,"ic":"x:chestfreezer","al":["freezer","deep freezer","chest freezer","box freezer"],"tg":"kitchen|garage|appliance|white goods|weee|electrical","b":6},{"id":"radiator-small","n":"Radiator, small","c":["diy"],"p":19,"i":0,"st":5,"v":0.02,"o":4,"ic":"heater","al":["radiator","rad","heater"],"tg":"heating","b":1.5},{"id":"external-door","n":"External door","c":["diy"],"p":60,"i":0,"st":5,"v":0.02,"o":7,"ic":"door","al":["front door","back door","upvc door","composite door","door"],"tg":"building","b":3,"kg":40},{"id":"coffee-machine-small","n":"Coffee machine, small","c":["kitchen"],"p":30,"i":0,"st":5,"v":0.002,"o":7,"ic":"coffee-02","al":["coffee maker","espresso machine","nespresso","pod machine","coffee machine"],"tg":"kitchen|appliance|weee|electrical","b":0.4},{"id":"coffee-machine-medium","n":"Coffee machine, medium","c":["kitchen"],"p":60,"i":0,"st":5,"v":0.01,"o":6,"ic":"coffee-03","al":["bean to cup","espresso machine","coffee maker","coffee machine"],"tg":"kitchen|office|appliance|weee|electrical","b":1},{"id":"car-battery","n":"Car battery","c":["diy"],"p":30,"i":0,"st":5,"v":0.0017,"o":6,"ic":"battery-full","al":["battery","batteries","vehicle battery"],"tg":"garage","b":1,"kg":18},{"id":"storage-heater","n":"Storage heater","c":["diy","electronics"],"p":95,"i":0,"st":10,"v":0.0333,"o":5,"ic":"heater","al":["heater","night storage heater","electric heater"],"tg":"electrical|weee|electrical","b":3,"kg":60},{"id":"dvd-player-or-sky-box","n":"DVD player or Sky box","c":["electronics"],"p":12,"i":0,"st":0,"v":0.001,"o":6,"ic":"remote-control","al":["dvd","dvd player","sky box","skybox","freeview","blu ray","video player"],"tg":"living room|electrical|weee|electrical","b":0.3},{"id":"sink","n":"Sink","c":["diy"],"p":25,"i":0,"st":5,"v":0.02,"o":6,"ic":"sink-02","al":["basin","wash basin","washbasin","kitchen sink","vanity unit"],"tg":"bathroom|kitchen","b":1.5,"kg":15},{"id":"filing-cabinet-tall","n":"Filing cabinet, tall","c":["furniture"],"p":95,"i":0,"st":10,"v":0.0133,"o":4,"ic":"cabinet-03","al":["filing cabinet","file cabinet","tall cabinet","metal cabinet"],"tg":"office","b":5},{"id":"range-cooker","n":"Range cooker","c":["kitchen"],"p":99,"i":0,"st":20,"v":0.1,"o":5,"ic":"gas-stove","al":["double oven","range","large cooker","double cooker","oven","stove"],"tg":"kitchen|appliance|white goods|weee|electrical","b":7,"kg":100},{"id":"insulation-roll","n":"Insulation roll","c":["diy"],"p":12,"i":0,"st":1,"v":0.0083,"o":3,"ic":"x:roll","al":["loft insulation","rockwool","insulation roll","fibreglass"],"tg":"building","b":2,"u":"per roll","kg":5},{"id":"underlay","n":"Underlay","c":["diy"],"p":19,"i":0,"st":0,"v":0.002,"o":3,"ic":"prayer-rug-01","al":["carpet underlay","foam underlay"],"tg":"building","b":1.5,"u":"per roll","kg":5},{"id":"plant-pot-large","n":"Plant pot, large","c":["garden"],"p":19,"i":0,"st":5,"v":0.02,"o":4,"ic":"flower-pot","al":["planter","large pot","garden pot","plant pot","pot"],"tg":"garden","b":2},{"id":"industrial-sewing-machine","n":"Industrial sewing machine","c":["more"],"p":120,"i":0,"d":10,"st":10,"v":0.0667,"o":1,"ic":"t:needle-thread","al":["sewing table","industrial sewing","sewing machine"],"tg":"office","b":8,"kg":40},{"id":"pool-table","n":"Pool table","c":["more"],"p":310,"i":0,"d":50,"st":50,"v":0.3333,"o":0,"ic":"pool-table","al":["snooker table","billiards","billiard table","games table","pool"],"b":25,"kg":150},{"id":"commercial-fridge","n":"Commercial fridge","c":["kitchen"],"p":369,"i":0,"st":5,"v":0.125,"o":1,"ic":"refrigerator","al":["shop fridge","display fridge","catering fridge","industrial fridge","fridge"],"tg":"kitchen|office|appliance|weee|electrical","b":15,"oo":1},{"id":"cross-trainer","n":"Cross trainer","c":["more"],"p":95,"i":0,"d":10,"st":10,"v":0.05,"o":2,"ic":"dumbbell-01","al":["elliptical","cross-trainer","gym equipment","stepper"],"tg":"fitness|gym","b":10,"kg":60},{"id":"fluorescent-tube","n":"Fluorescent tube","c":["diy","electronics"],"p":12,"i":0,"st":0,"v":0.001,"o":1,"ic":"lightbulb","al":["strip light","tube light","light tube","bulbs","light bulb"],"tg":"electrical|weee|electrical","b":0.5},{"id":"radio","n":"Radio","c":["electronics"],"p":12,"i":0,"st":0,"v":0.001,"o":1,"ic":"radio-01","al":["stereo","speaker","speakers","hifi","hi fi","music system","boombox"],"tg":"electrical|weee|electrical","b":0.5},{"id":"shower-tray","n":"Shower tray","c":["diy"],"p":45,"i":0,"st":5,"v":0.005,"o":1,"ic":"shower-head","al":["shower base","shower"],"tg":"bathroom","b":2},{"id":"brick","n":"Brick","c":["diy"],"p":2.5,"i":0,"st":3,"v":0.0033,"o":0,"ic":"brick-wall","al":["brick","bricks","blocks","breeze blocks"],"tg":"building","b":2,"u":"each","kg":3},{"id":"sewing-machine","n":"Sewing machine","c":["more"],"p":30,"i":0,"st":5,"v":0.002,"o":0,"ic":"t:needle-thread","al":["sewing","singer"],"tg":"small electrical|weee|electrical","b":0.8}];
const GROUPS=[{"id":"g-sofa","n":"Sofa","ic":"x:sofa3","c":["beds","popular","sofas"],"o":1373,"opts":[["2-seater-sofa","2-seater"],["3-seater-sofa","3-seater"],["corner-sofa","Corner"],["large-corner-sofa","Large corner"],["sofa-bed","Sofa bed"]]},{"id":"g-mattress","n":"Mattress","ic":"x:mattress","c":["beds","popular"],"o":1373,"opts":[["single-mattress","Single"],["double-mattress","Double"],["king-size-mattress","King"],["emperor-mattress","Super king"],["mattress-topper","Topper"]]},{"id":"g-bed-frame","n":"Bed frame","ic":"bed-double","c":["beds","popular"],"o":772,"opts":[["single-bed-frame","Single"],["double-bed-frame","Double"],["king-size-bed-frame","King"]]},{"id":"g-divan","n":"Divan base","ic":"x:divan","c":["beds"],"o":300,"opts":[["single-divan-base","Single"],["double-divan-base","Double"],["king-size-divan-base","King"]]},{"id":"g-wardrobe","n":"Wardrobe","ic":"wardrobe-02","c":["furniture","popular"],"o":190,"opts":[["wardrobe-small","Single door"],["wardrobe-medium","Double door"],["wardrobe-large","Triple door"]]},{"id":"g-bookcase","n":"Bookcase","ic":"bookshelf-01","c":["furniture"],"o":133,"opts":[["bookcase-small","Small"],["bookcase-large","Large"]]},{"id":"g-desk","n":"Desk","ic":"desk-01","c":["furniture"],"o":177,"opts":[["desk","Standard"],["desk-large","Large or corner"]]},{"id":"g-filing","n":"Filing cabinet","ic":"archive","c":["furniture"],"o":15,"opts":[["filing-cabinet-small","Small"],["filing-cabinet-tall","Tall"]]},{"id":"g-fridge","n":"Fridge or freezer","ic":"refrigerator","c":["kitchen","popular"],"o":275,"opts":[["mini-fridge","Mini"],["under-counter-fridge","Under-counter"],["fridge-freezer","Fridge freezer"],["chest-freezer","Chest freezer"],["american-fridge-freezer","American"],["commercial-fridge","Commercial"]]},{"id":"g-cooker","n":"Cooker","ic":"oven","c":["kitchen"],"o":41,"opts":[["cooker","Standard"],["range-cooker","Range"]]},{"id":"g-printer","n":"Printer","ic":"printer","c":["electronics"],"o":52,"opts":[["printer-small","Small"],["printer-large","Large"],["office-printer","Office"]]},{"id":"g-coffee","n":"Coffee machine","ic":"coffee-02","c":["kitchen"],"o":13,"opts":[["coffee-machine-small","Small"],["coffee-machine-medium","Bean to cup"]]},{"id":"g-bbq","n":"BBQ","ic":"bbq-grill","c":["garden"],"o":22,"opts":[["bbq-small","Small"],["bbq-large","Large or gas"]]},{"id":"g-pot","n":"Plant pot","ic":"plant-02","c":["garden"],"o":26,"opts":[["plant-pot-small","Small"],["plant-pot-large","Large"],["plant-in-a-pot","With plant"]]},{"id":"g-pallet","n":"Pallet","ic":"container","c":["bags","diy"],"o":159,"opts":[["pallet-light","Light"],["pallet-heavy","Heavy"]]},{"id":"g-radiator","n":"Radiator","ic":"heater","c":["diy","electronics"],"o":21,"opts":[["radiator-small","Small"],["radiator","Standard"],["storage-heater","Storage heater"]]},{"id":"g-bin","n":"Bin, full","ic":"delete-02","c":["bags"],"o":352,"opts":[["wheelie-bin-full","Wheelie bin"],["660-l-bin-full","660 L"],["1100-l-bin-full","1100 L"]]},{"id":"g-door","n":"Door","ic":"door-01","c":["diy"],"o":58,"opts":[["internal-door","Internal"],["fire-door","Fire door"],["external-door","External"]]},{"id":"g-sewing","n":"Sewing machine","ic":"t:needle-thread","c":["more"],"o":1,"opts":[["sewing-machine","Standard"],["industrial-sewing-machine","Industrial"]]},{"id":"g-table","n":"Table","ic":"table-02","c":["furniture","garden","sofas"],"o":259,"opts":[["coffee-table","Coffee"],["dining-table","Dining"],["garden-table","Garden"]]},{"id":"g-shower","n":"Shower","ic":"shower-head","c":["diy"],"o":25,"opts":[["shower-screen","Screen"],["shower-tray","Tray"]]},{"id":"g-boards","n":"Boards and timber","ic":"layers-01","c":["diy"],"o":80,"opts":[["flooring","Flooring"],["timber-plank","Timber"],["plasterboard","Plasterboard"],["mdf-board","MDF"]]}];
const ICONS={"trash":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"m19.5 5.5l-.62 10.025c-.158 2.561-.237 3.842-.88 4.763a4 4 0 0 1-1.2 1.128c-.957.584-2.24.584-4.806.584c-2.57 0-3.855 0-4.814-.585a4 4 0 0 1-1.2-1.13c-.642-.922-.72-2.205-.874-4.77L4.5 5.5M3 5.5h18m-4.944 0l-.683-1.408c-.453-.936-.68-1.403-1.071-1.695a2 2 0 0 0-.275-.172C13.594 2 13.074 2 12.035 2c-1.066 0-1.599 0-2.04.234a2 2 0 0 0-.278.18c-.395.303-.616.788-1.058 1.757L8.053 5.5\"/>","box":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M16.207 21.207c.293-.293.293-.764.293-1.707v-10c0-.943 0-1.414-.293-1.707m0 13.414c-.293.293-.764.293-1.707.293h-10c-.943 0-1.414 0-1.707-.293S2.5 20.443 2.5 19.5v-10c0-.943 0-1.414.293-1.707m13.414 13.414l5-5c.293-.293.293-.764.293-1.707v-10c0-.943 0-1.414-.293-1.707m-5 5C15.914 7.5 15.443 7.5 14.5 7.5h-10c-.943 0-1.414 0-1.707.293m13.414 0l5-5m-18.414 5l5-5C8.086 2.5 8.557 2.5 9.5 2.5h10c.943 0 1.414 0 1.707.293\"/>","x:mattress":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M2.5 13.2 6.6 8.6c.4-.4.9-.6 1.4-.6h13l-4.6 5.2Z\"/><path d=\"M2.5 13.2v2.6c0 .7.5 1.2 1.2 1.2h12c.4 0 .7-.2.9-.4l4.4-5V9\"/><path d=\"M16.4 13.2v3.6\"/><path d=\"m8.7 10.6 3.2.1m-1-1.6 3.2.1m-5.6 3 3.2.1\"/></g>","chair-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7 15v7m10-7v7\"/><path stroke-linecap=\"round\" d=\"M12 11c-1.522 0-3.13.293-4.392.684c-.95.294-1.714 1.638-1.596 2.729c.044.404.357.587.686.587h10.604c.33 0 .642-.183.686-.587c.118-1.091-.646-2.435-1.596-2.73C15.131 11.294 13.522 11 12 11Z\"/><path stroke-linejoin=\"round\" d=\"m7.084 12l-.366-3.713c-.255-2.587-.382-3.88.169-4.808C7.924 1.734 10.24 2.017 12 2.017s4.076-.283 5.113 1.462c.551.928.424 2.221.169 4.808L16.916 12\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7 18h10\"/></g>","x:sofa3":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M4.5 11.5v-2A2.5 2.5 0 0 1 7 7h10a2.5 2.5 0 0 1 2.5 2.5v2\"/><path d=\"M1.5 12.5a1.5 1.5 0 0 1 3 0V14h15v-1.5a1.5 1.5 0 0 1 3 0V17a1 1 0 0 1-1 1h-19a1 1 0 0 1-1-1z\"/><path d=\"M9.5 11v3m5-3v3\"/><path d=\"M4.5 18v1.5m15-1.5v1.5\"/></g>","x:sofa2":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M7 11.5v-2A2.5 2.5 0 0 1 9.5 7h5A2.5 2.5 0 0 1 17 9.5v2\"/><path d=\"M4.5 12.5a1.5 1.5 0 0 1 3 0V14h9v-1.5a1.5 1.5 0 0 1 3 0V17a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z\"/><path d=\"M12 11v3\"/><path d=\"M7 18v1.5m10-1.5v1.5\"/></g>","bed-double":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M22 17.5H2M22 21v-5c0-1.886 0-2.828-.586-3.414S19.886 12 18 12H6c-1.886 0-2.828 0-3.414.586S2 14.114 2 16v5\"/><path d=\"M11 12v-1.787c0-.38-.057-.508-.35-.658C10.04 9.243 9.299 9 8.5 9s-1.54.243-2.15.555c-.293.15-.35.278-.35.658V12m12 0v-1.787c0-.38-.057-.508-.35-.658C17.04 9.243 16.299 9 15.5 9s-1.54.243-2.15.555c-.293.15-.35.278-.35.658V12\"/><path d=\"M21 12V7.36c0-.691 0-1.037-.192-1.363s-.466-.496-1.014-.834C17.587 3.8 14.9 3 12 3s-5.587.8-7.794 2.163c-.548.338-.822.507-1.014.834S3 6.669 3 7.36V12\"/></g>","office-chair":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"M16 22c-1.066-1.245-2.466-2-4-2s-2.934.755-4 2m4-9c-1.268 0-2.609.22-3.66.513c-.791.22-1.428 1.229-1.33 2.047c.036.303.297.44.572.44h8.836c.275 0 .536-.137.572-.44c.098-.819-.539-1.826-1.33-2.047A14.2 14.2 0 0 0 12 13Z\"/><path stroke-linejoin=\"round\" d=\"M21 10a2 2 0 0 0-2 2v1a2 2 0 0 1-2 2M3 10a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2m5 1v6m.82-12h-1.64c-1.402 0-2.103 0-2.61-.424c-.507-.423-.677-1.15-1.017-2.606c-.535-2.288-.802-3.432-.241-4.2C7.873 2 8.976 2 11.18 2h1.64c2.204 0 3.307 0 3.868.77c.561.768.294 1.912-.24 4.2c-.34 1.455-.51 2.183-1.018 2.606c-.507.424-1.208.424-2.61.424M12 10v3\"/></g>","cabinet-03":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M5.5 18v3m13-3v3M21 3H3v10c0 2.357 0 3.535.824 4.268S5.974 18 8.625 18h6.75c2.652 0 3.977 0 4.801-.732C21 16.535 21 15.357 21 13zM2 3h20M3 10.5h18\"/><path d=\"m10 13.5l.155.078c.42.21.631.315.858.369s.461.053.931.053h.112c.47 0 .705 0 .931-.053c.227-.054.437-.16.858-.37L14 13.5m-4-7l.155.078c.42.21.631.315.858.369s.461.053.931.053h.112c.47 0 .705 0 .931-.053c.227-.054.437-.16.858-.37L14 6.5\"/></g>","delete-02":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"m19.5 5.5l-.62 10.025c-.158 2.561-.237 3.842-.88 4.763a4 4 0 0 1-1.2 1.128c-.957.584-2.24.584-4.806.584c-2.57 0-3.855 0-4.814-.585a4 4 0 0 1-1.2-1.13c-.642-.922-.72-2.205-.874-4.77L4.5 5.5M3 5.5h18m-4.944 0l-.683-1.408c-.453-.936-.68-1.403-1.071-1.695a2 2 0 0 0-.275-.172C13.594 2 13.074 2 12.035 2c-1.066 0-1.599 0-2.04.234a2 2 0 0 0-.278.18c-.395.303-.616.788-1.058 1.757L8.053 5.5m1.447 11v-6m5 6v-6\"/>","layers-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"m8.643 3.146l-1.705.788C4.313 5.147 3 5.754 3 6.75s1.313 1.603 3.938 2.816l1.705.788c1.652.764 2.478 1.146 3.357 1.146s1.705-.382 3.357-1.146l1.705-.788C19.687 8.353 21 7.746 21 6.75s-1.313-1.603-3.938-2.816l-1.705-.788C13.705 2.382 12.879 2 12 2s-1.705.382-3.357 1.146\"/><path d=\"M20.788 11.097c.141.199.212.406.212.634c0 .982-1.313 1.58-3.938 2.776l-1.705.777c-1.652.753-2.478 1.13-3.357 1.13s-1.705-.377-3.357-1.13l-1.705-.777C4.313 13.311 3 12.713 3 11.731c0-.228.07-.435.212-.634\"/><path d=\"M20.377 16.266c.415.331.623.661.623 1.052c0 .981-1.313 1.58-3.938 2.776l-1.705.777C13.705 21.624 12.879 22 12 22s-1.705-.376-3.357-1.13l-1.705-.776C4.313 18.898 3 18.299 3 17.318c0-.391.208-.72.623-1.052\"/></g>","prayer-rug-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M16 4H8c-1.414 0-2.121 0-2.56.44C5 4.878 5 5.585 5 7v10c0 1.414 0 2.121.44 2.56C5.878 20 6.585 20 8 20h8c1.414 0 2.121 0 2.56-.44c.44-.439.44-1.146.44-2.56V7c0-1.414 0-2.121-.44-2.56C18.122 4 17.415 4 16 4\"/><path d=\"M9.387 11.32c-1.143-2.05.49-2.949 1.744-3.823c.476-.331.713-.497.868-.497c.154 0 .392.166.867.497c1.255.874 2.89 1.773 1.748 3.824c-.2.36-.3.54-.334.668c-.033.128-.033.278-.033.578l-.002 3.411c0 .482 0 .723-.146.872c-.147.15-.382.15-.854.15h-2.49c-.472 0-.708 0-.854-.15s-.147-.39-.147-.872v-3.41c0-.3 0-.45-.033-.58c-.033-.128-.134-.308-.334-.668M14 4V2m4 2V2m-8 2V2M6 4V2m8 20v-2m4 2v-2m-8 2v-2m-4 2v-2\"/></g>","bed":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M2 3.5v17m20-12v12M2 8.5l4 2h16m-20 5h4m16 0h-3m-13-5v6c0 1.655.345 2 2 2h9c1.655 0 2-.345 2-2v-6\"/><path d=\"M6.814 10.5c.08-.424.206-.868.182-1.303a2.06 2.06 0 0 0-.87-1.583c-.201-.14-.646-.282-1.113-.403c-.682-.177-1.023-.266-1.422-.175c-.283.065-.528.216-.88.485c-.039.03-.058.044-.088.07A2.1 2.1 0 0 0 2 8.5\"/></g>","container":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M15 5H9c-2.906 0-4.359 0-5.38.736a3.9 3.9 0 0 0-.884.884C2 7.641 2 9.094 2 12s0 4.358.736 5.38c.245.34.544.639.884.884C4.641 19 6.094 19 9 19h6c2.906 0 4.358 0 5.38-.736c.34-.245.639-.544.884-.884C22 16.359 22 14.906 22 12s0-4.359-.736-5.38a3.9 3.9 0 0 0-.884-.884C19.359 5 17.906 5 15 5m3 4v6m-4-6v6m-4-6v6M6 9v6\"/>","cabinet-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m6 18l-1 3m13-3l1 3m-3-3H8c-2.828 0-4.243 0-5.121-.941C2 16.117 2 14.602 2 11.57V9.43c0-3.03 0-4.546.879-5.488C3.757 3 5.172 3 8 3h8c2.828 0 4.243 0 5.121.941C22 4.883 22 6.398 22 9.43v2.142c0 3.03 0 4.546-.879 5.488c-.878.94-2.293.94-5.121.94M2.5 14h19M12 3v11M9 9V8m6 1V8\"/>","sofa-03":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M7 16v3m10-3v3m4-9.732a2 2 0 0 0-2.733.732l-1.009 2.39c-.25.591-.278.61-.921.61H7.663c-.643 0-.67-.018-.921-.61L5.732 10a2 2 0 0 0-3.464 2c.431.747 1.627.684 1.82 1.265c.44 1.32.66 1.98 1.184 2.357S6.492 16 7.883 16h8.234c1.391 0 2.087 0 2.61-.378c.525-.377.745-1.037 1.185-2.357c.193-.581 1.389-.518 1.82-1.265A2 2 0 0 0 21 9.268\"/><path d=\"m4.5 9l.04-.107C5.246 7.01 5.6 6.068 6.37 5.534C7.141 5 8.147 5 10.158 5h3.684c2.011 0 3.017 0 3.788.534s1.124 1.476 1.83 3.36L19.5 9\"/></g>","paint-bucket":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m19 12.13l-6.061 6.077c-1.783 1.788-2.675 2.682-3.77 2.78q-.27.025-.543 0c-1.094-.098-1.986-.992-3.769-2.78l-2.02-2.026a2.87 2.87 0 0 1 0-4.052m16.163 0l-8.082-8.103M19 12.129H2.837m8.081-8.103l-8.081 8.103m8.081-8.103L8.898 2M22 20a2 2 0 1 1-4 0c0-1.105 2-3 2-3s2 1.895 2 3\"/>","x:divan":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><rect x=\"2.5\" y=\"9.5\" width=\"19\" height=\"7\" rx=\"1.5\"/><path d=\"M2.5 13h19\"/><path d=\"M10.5 15h3\"/><path d=\"M5 16.5V18m14-1.5V18\"/></g>","washing-machine":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M3 14v-4c0-3.771 0-5.657 1.172-6.828S7.229 2 11 2h2c3.771 0 5.657 0 6.828 1.172S21 6.229 21 10v4c0 3.771 0 5.657-1.172 6.828S16.771 22 13 22h-2c-3.771 0-5.657 0-6.828-1.172S3 17.771 3 14\"/><path d=\"M17 13a5 5 0 1 1-10 0a5 5 0 0 1 10 0\"/><path d=\"M7 13q2.5-2 5 0t5 0M7.125 6H7m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","sofa-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" d=\"M6 17v3m12-3v3M12 4v10m8-5c0-1.87 0-2.804-.402-3.5A3 3 0 0 0 18.5 4.402C17.804 4 16.87 4 15 4H9c-1.87 0-2.804 0-3.5.402A3 3 0 0 0 4.402 5.5C4 6.196 4 7.13 4 9\"/><path d=\"M20 9a2 2 0 0 0-2 2v2c0 .827-.173 1-1 1H7c-.827 0-1-.173-1-1v-2a2 2 0 1 0-3 1.732V13c0 1.886 0 2.828.586 3.414S5.114 17 7 17h10c1.886 0 2.828 0 3.414-.586S21 14.886 21 13v-.268A2 2 0 0 0 20 9Z\"/></g>","chair-04":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M8 13.5L6 22m10-8.5l2 8.5\"/><path d=\"M18.5 13c-1.732.622-4.008 1-6.5 1s-4.768-.378-6.5-1M19 2c-1.866.622-4.316 1-7 1s-5.134-.378-7-1\"/><path stroke-linejoin=\"round\" d=\"M12 14V3M8 13.5L7 3m9 10.5L17 3M7 18h10\"/></g>","refrigerator":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M13 2h-2c-2.828 0-4.243 0-5.121.879C5 3.757 5 5.172 5 8v8c0 2.828 0 4.243.879 5.121C6.757 22 8.172 22 11 22h2c2.828 0 4.243 0 5.121-.879C19 20.243 19 18.828 19 16V8c0-2.828 0-4.243-.879-5.121C17.243 2 15.828 2 13 2M8 7V5m0 12v-4m-3-3h14\"/>","wardrobe-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M6 20v2m12-2v2M3 14V8c0-2.828 0-4.243.93-5.121S6.358 2 9.353 2h5.294c2.995 0 4.492 0 5.423.879C21 3.757 21 5.172 21 8v6c0 2.828 0 4.243-.93 5.121S17.642 20 14.647 20H9.353c-2.995 0-4.492 0-5.423-.879C3 18.243 3 16.828 3 14m9 6V2M3 14h9M3 8h9m3 3.5v-1\"/>","desk-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M22 4H2m19 4H3m18 4h-7m0-4v10c0 .943 0 1.414.293 1.707S15.057 20 16 20h3c.943 0 1.414 0 1.707-.293S21 18.943 21 18V8M3 4v16M21 4v4\"/>","armchair":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M4.5 19.5V21m15-1.5V21M2 11.5v1.333c0 2.493 0 3.739.536 4.667A4 4 0 0 0 4 18.964c.928.536 2.174.536 4.667.536h6.666c2.493 0 3.739 0 4.667-.536a4 4 0 0 0 1.464-1.464c.536-.928.536-2.174.536-4.667V11.5a2 2 0 1 0-4 0v2c0 .943 0 1.414-.293 1.707s-.764.293-1.707.293H8c-.943 0-1.414 0-1.707-.293S6 14.443 6 13.5v-2a2 2 0 1 0-4 0\"/><path d=\"M6 12V9c0-2.828 0-4.243.879-5.121C7.757 3 9.172 3 12 3s4.243 0 5.121.879C18 4.757 18 6.172 18 9v3\"/></g>","pillow":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M17.5 15c.281-.982.5-2.051.5-3s-.219-2.018-.5-3\"/><path d=\"M2.53 8.524C2.275 9.627 2 10.664 2 12c0 1.337.274 2.373.53 3.476c.08.342.061.7-.047 1.035l-.399 1.23A1.726 1.726 0 0 0 3.727 20c.454 0 .99-.085 1.413-.252l.653-.257a2.15 2.15 0 0 1 1.37-.051c1.18.334 2.583.56 4.837.56s3.657-.226 4.838-.56c.451-.128.932-.12 1.369.051l.653.257c.423.167.959.252 1.413.252a1.727 1.727 0 0 0 1.643-2.26l-.399-1.229a1.94 1.94 0 0 1-.047-1.035c.256-1.103.53-2.139.53-3.476s-.274-2.373-.53-3.476c-.08-.342-.061-.7.047-1.035l.399-1.23A1.726 1.726 0 0 0 20.273 4c-.454 0-.99.085-1.413.252l-.653.257a2.15 2.15 0 0 1-1.37.051C15.658 4.226 14.255 4 12 4s-3.657.226-4.838.56c-.451.128-.932.12-1.369-.051l-.653-.257A4.1 4.1 0 0 0 3.727 4a1.727 1.727 0 0 0-1.643 2.26l.399 1.229c.108.335.127.692.048 1.035\"/></g>","tv-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"M2 14c0-3.771 0-5.657 1.172-6.828S6.229 6 10 6h4c3.771 0 5.657 0 6.828 1.172S22 10.229 22 14s0 5.657-1.172 6.828S17.771 22 14 22h-4c-3.771 0-5.657 0-6.828-1.172S2 17.771 2 14Z\"/><path stroke-linejoin=\"round\" d=\"m9 3l3 3l4-4\"/></g>","bookshelf-03":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M3 16h18M2 22h20M3 9h18M3 22V8c0-2.828 0-4.243.93-5.121S6.358 2 9.353 2h5.294c2.995 0 4.492 0 5.423.879C21 3.757 21 5.172 21 8v14m-10-3h2M10 9L9 5M6.5 9V5M14 16v-4m-2-3V5m4 11l1-4m2 4v-4\"/>","table-02":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M2 4h20m-2.5 0L22 20M4.5 4L2 20M4 9h16\"/>","leaf-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M7.646 15.71A6 6 0 0 1 7 13c0-3.215 2.5-5.5 6-6c4.082-.583 5.833-2.833 7-4c3.5 13-3 16-7 16a6 6 0 0 1-3-.803\"/><path d=\"M3 21c.5-3 2.458-4.864 7-6c3.217-.804 5.463-2.82 7-4.945\"/></g>","x:lowtable":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M2.5 11h19\"/><path d=\"M4.5 11v6.5m15-6.5v6.5\"/><path d=\"M4.5 14.5h15\"/></g>","bed-single-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M22 17.5H2M22 21v-5c0-1.886 0-2.828-.586-3.414S19.886 12 18 12H6c-1.886 0-2.828 0-3.414.586S2 14.114 2 16v5\"/><path d=\"M16 12v-1.382c0-.508-.091-.677-.56-.877C14.463 9.324 13.278 9 12 9s-2.463.324-3.44.74c-.468.2-.56.37-.56.878V12\"/><path d=\"M20 12V7.36c0-.691 0-1.037-.17-1.363c-.172-.327-.415-.496-.902-.834A12.1 12.1 0 0 0 12 3c-2.577 0-4.966.8-6.928 2.163c-.487.338-.73.507-.901.834S4 6.669 4 7.36V12\"/></g>","microwave":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M16 3.5H8c-2.828 0-4.243 0-5.121.879C2 5.257 2 6.672 2 9.5v3c0 2.828 0 4.243.879 5.121c.878.879 2.293.879 5.121.879h8c2.828 0 4.243 0 5.121-.879C22 16.743 22 15.328 22 12.5v-3c0-2.828 0-4.243-.879-5.121C20.243 3.5 18.828 3.5 16 3.5\"/><path d=\"M13 6.5H8c-1.414 0-2.121 0-2.56.44C5 7.378 5 8.085 5 9.5v3c0 1.414 0 2.121.44 2.56c.439.44 1.146.44 2.56.44h5c1.414 0 2.121 0 2.56-.44c.44-.439.44-1.146.44-2.56v-3c0-1.414 0-2.121-.44-2.56c-.439-.44-1.146-.44-2.56-.44m-8 12v2m14-2v2m.05-12.998H19m.1 0a.1.1 0 1 1-.2 0a.1.1 0 0 1 .2 0m-.05 4H19m.1 0a.1.1 0 1 1-.2 0a.1.1 0 0 1 .2 0\"/></g>","fence":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"square\" d=\"m21.4 4.2l-.6-.8a1 1 0 0 0-1.6 0l-.6.8c-.297.396-.446.595-.523.826S18 5.504 18 6v13c0 .465 0 .698.051.888a1.5 1.5 0 0 0 1.06 1.06c.191.052.424.052.889.052s.698 0 .888-.051a1.5 1.5 0 0 0 1.06-1.06C22 19.697 22 19.464 22 19V6c0-.496 0-.743-.077-.974s-.226-.43-.523-.826Zm-8 0l-.6-.8a1 1 0 0 0-1.6 0l-.6.8c-.297.396-.446.595-.523.826S10 5.504 10 6v13c0 .465 0 .698.051.888a1.5 1.5 0 0 0 1.06 1.06c.191.052.424.052.889.052s.697 0 .888-.051a1.5 1.5 0 0 0 1.06-1.06C14 19.697 14 19.464 14 19V6c0-.496 0-.743-.077-.974s-.226-.43-.523-.826Zm-8 0l-.6-.8a1 1 0 0 0-1.6 0l-.6.8c-.297.396-.446.595-.523.826S2 5.504 2 6v13c0 .465 0 .698.051.888a1.5 1.5 0 0 0 1.06 1.06C3.304 21 3.536 21 4 21s.697 0 .888-.051a1.5 1.5 0 0 0 1.06-1.06C6 19.697 6 19.464 6 19V6c0-.496 0-.743-.077-.974s-.226-.43-.523-.826Z\"/><path stroke-linecap=\"round\" d=\"M10 8H6v10h4zm8 0h-4v10h4z\"/></g>","vacuum-cleaner":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M6 21a2 2 0 1 1 0-4a2 2 0 0 1 0 4\"/><path d=\"M10 21h1.974c.64 0 1.124-.565 1.01-1.179l-.914-4.9C11.538 12.07 8.994 10 6.024 10C5.458 10 5 10.447 5 10.999V14.5\"/><path d=\"M19.5 21L12.858 6.934A6.87 6.87 0 0 0 6.649 3A4.65 4.65 0 0 0 2 7.65v.188A4.39 4.39 0 0 0 5 12m17 9h-5.5\"/></g>","fridge":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M13 2h-2c-2.828 0-4.243 0-5.121.879C5 3.757 5 5.172 5 8v8c0 2.828 0 4.243.879 5.121C6.757 22 8.172 22 11 22h2c2.828 0 4.243 0 5.121-.879C19 20.243 19 18.828 19 16V8c0-2.828 0-4.243-.879-5.121C17.243 2 15.828 2 13 2m-8 9h14M9 18v-3m0-8V6\"/>","door-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M18 20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2M4 6.848v10.304c0 1.593 0 2.39.465 2.946c.464.555 1.25.698 2.82.983l3 .544c2.185.397 3.278.595 3.996-.003c.719-.599.719-1.708.719-3.925V6.303c0-2.217 0-3.326-.719-3.925c-.718-.598-1.81-.4-3.997-.003l-3 .544c-1.57.285-2.355.428-2.82.983C4 4.458 4 5.255 4 6.848\"/><path d=\"M11.625 12H11.5m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0Z\"/></g>","x:duvet":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M3.5 8.5c0-1.1.9-2 2-2h13c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2z\"/><path d=\"M3.5 11.5c3 1.3 5.5 1.3 8.5 0s5.5-1.3 8.5 0\"/></g>","luggage-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M15 6.5H9c-2.828 0-4.243 0-5.121.879C3 8.257 3 9.672 3 12.5V15c0 2.828 0 4.243.879 5.121C4.757 21 6.172 21 9 21h6c2.828 0 4.243 0 5.121-.879C21 19.243 21 17.828 21 15v-2.5c0-2.828 0-4.243-.879-5.121C19.243 6.5 17.828 6.5 15 6.5m-6 0V6c0-1.414 0-2.121.44-2.56C9.878 3 10.585 3 12 3s2.121 0 2.56.44C15 3.878 15 4.585 15 6v.5m-8 0V21M17 6.5V21\"/>","lamp-floor":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" d=\"M12.006 10.5v9M8.005 22h8Zm7.001-11.495V13\"/><path d=\"m15.674 3.989l.896 2.5c.653 1.825.98 2.738.532 3.375c-.448.636-1.418.636-3.357.636h-3.507c-1.927 0-2.891 0-3.34-.633c-.448-.632-.129-1.542.51-3.36l.877-2.5c.34-.97.51-1.454.9-1.73C9.575 2 10.088 2 11.115 2h1.735c1.02 0 1.531 0 1.92.274c.388.273.56.754.904 1.715Z\"/></g>","cabinet-04":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M18 8H6c-1.886 0-2.828 0-3.414.533C2 9.065 2 9.923 2 11.636v2.728c0 1.714 0 2.57.586 3.104C3.172 18 4.114 18 6 18h12c1.886 0 2.828 0 3.414-.532c.586-.533.586-1.39.586-3.104v-2.728c0-1.714 0-2.57-.586-3.103S19.886 8 18 8M5 18l-1 4m15-4l1 4m-6-4V8m-7 3.5h2m-2 3h2M5.44 7.56C5 7.122 5 6.415 5 5s0-2.121.44-2.56C5.878 2 6.585 2 8 2s2.121 0 2.56.44C11 2.878 11 3.585 11 5s0 2.121-.44 2.56C10.122 8 9.415 8 8 8s-2.121 0-2.56-.44\"/>","x:dryer":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><rect x=\"4\" y=\"2.5\" width=\"16\" height=\"19\" rx=\"2.5\"/><path d=\"M4 7h16\"/><circle cx=\"12\" cy=\"14.2\" r=\"4.6\"/><path d=\"M9.6 13.4c.8-.9 1.6.9 2.4 0s1.6.9 2.4 0\"/><path d=\"M9.6 15.6c.8-.9 1.6.9 2.4 0s1.6.9 2.4 0\"/><path d=\"M7 4.8h.01M9.5 4.8h.01\"/></g>","dish-washer":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M14.5 2.5h-5c-3.3 0-4.95 0-5.975 1.025S2.5 6.2 2.5 9.5v5c0 3.3 0 4.95 1.025 5.975S6.2 21.5 9.5 21.5h5c3.3 0 4.95 0 5.975-1.025S21.5 17.8 21.5 14.5v-5c0-3.3 0-4.95-1.025-5.975S17.8 2.5 14.5 2.5m-12 6h19M6 5.5h4\"/><path d=\"M14.5 18.5a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7\"/><path d=\"M12 12.55a3.5 3.5 0 1 0 0 4.899M18.125 5.5H18m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","dining-table":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m21 4l-.504.961C19.812 6.267 18.883 7 17.916 7H7.084c-.968 0-1.897-.733-2.581-2.039L4 4M2 4h20M5 20h.869c.297 0 .446 0 .589-.02a2 2 0 0 0 .91-.378c.116-.086.221-.191.432-.402c.316-.316.474-.474.647-.603c.4-.3.87-.495 1.366-.566c.214-.031.437-.031.884-.031h2.606c.447 0 .67 0 .884.03a3 3 0 0 1 1.366.567c.173.13.331.287.647.603c.21.21.316.316.431.402a2 2 0 0 0 .911.377c.143.021.291.021.59.021H19m-9-2l.206-1.03c.127-.635.19-.953.394-1.164q.082-.084.18-.148c.247-.158.571-.158 1.22-.158s.973 0 1.22.158q.098.063.18.148c.203.21.267.529.394 1.165L14 18M10 7l.206 1.03c.127.635.19.953.394 1.164q.082.084.18.148c.247.158.571.158 1.22.158s.973 0 1.22-.158q.098-.064.18-.148c.203-.21.267-.529.394-1.165L14 7m-2 8.5v-6\"/>","x:slab":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M3 14.5 8.5 9.5h12.5L15.5 14.5z\"/><path d=\"M3 14.5v3h12.5l5.5-5v-3\"/><path d=\"M15.5 14.5v3\"/></g>","mirror-rectangular":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M4.992 10c0-2.809 0-4.213.674-5.222A4 4 0 0 1 6.77 3.674C7.779 3 9.183 3 11.992 3s4.214 0 5.223.674a4 4 0 0 1 1.103 1.104c.674 1.009.674 2.413.674 5.222v4c0 2.809 0 4.213-.674 5.222a4 4 0 0 1-1.104 1.104C16.207 21 14.802 21 11.993 21s-4.213 0-5.222-.674a4 4 0 0 1-1.104-1.104c-.674-1.009-.674-2.413-.674-5.222z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m14.492 6l-6.5 6.5m2-6.5l-2 2\"/></g>","desk-02":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M22 4H2m19 4H3m18 4h-7m7 4h-3c-1.886 0-2.828 0-3.414-.586S14 13.886 14 12V8M3 4v16M21 4v16\"/>","sofa-single":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"m8 18l-1 4m9-4l1 4m1-13c-1.703 0-2 2-2 2c-.237.947-.34 3.144-1.165 3.788c-.272.212-.647.212-1.397.212h-2.876c-.75 0-1.125 0-1.397-.212C8.34 14.144 8.237 11.947 8 11c0 0-.297-2-2-2a2 2 0 0 0-1 3.732l.382 2.014c.296 1.557.444 2.335.999 2.795S7.728 18 9.312 18h5.376c1.584 0 2.376 0 2.931-.46s.703-1.237.999-2.794L19 12.732A2 2 0 0 0 18 9\"/><path d=\"M8.5 12.5c.933-.622 2.158-1 3.5-1s2.567.378 3.5 1\"/><path stroke-linejoin=\"round\" d=\"m7.016 9l-.184-1.293c-.378-2.655-.567-3.983.178-4.845S9.092 2 11.766 2h.468c2.674 0 4.01 0 4.756.862c.745.862.556 2.19.178 4.845L16.984 9\"/></g>","monitor":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M15.992 21h-8m8-18h-8c-2.828 0-4.242 0-5.121.879c-.879.878-.879 2.293-.879 5.121v2c0 2.828 0 4.243.879 5.121S5.164 17 7.992 17h8c2.829 0 4.243 0 5.121-.879c.88-.878.88-2.293.88-5.121V9c0-2.828 0-4.243-.88-5.121C20.236 3 18.822 3 15.993 3\"/><path d=\"M10.492 21v-4m3 0v4\"/></g>","spade":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M15.367 21.4c.176-.28-.051-.729-.505-1.625c-.241-.476-1.578-2.883-1.115-3.365c.121-.126.55-.02 1.405.195c1.255.316 2.87.205 4.268-.834C24.721 11.837 15.175 2 11.992 2s-12.73 9.837-7.428 13.771c1.399 1.039 3.013 1.15 4.269.834c.855-.214 1.283-.321 1.404-.195c.464.482-.873 2.89-1.114 3.365c-.454.896-.681 1.344-.506 1.624c.415.66 6.164.931 6.75 0\"/>","printer":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M17 17h1.667c1.246 0 1.869 0 2.333-.268a2 2 0 0 0 .732-.732c.268-.464.268-1.087.268-2.333c0-2.493 0-3.739-.536-4.667A4 4 0 0 0 20 7.536C19.072 7 17.826 7 15.333 7H8.667C6.174 7 4.928 7 4 7.536A4 4 0 0 0 2.536 9C2 9.928 2 11.174 2 13.667c0 1.246 0 1.869.268 2.333a2 2 0 0 0 .732.732C3.464 17 4.087 17 5.333 17H7M17 7V5c0-1.414 0-2.121-.44-2.56C16.122 2 15.415 2 14 2h-4c-1.414 0-2.121 0-2.56.44C7 2.878 7 3.585 7 5v2\"/><path d=\"M17 14v5c0 1.414 0 2.121-.44 2.56c-.439.44-1.146.44-2.56.44h-4c-1.414 0-2.121 0-2.56-.44C7 21.122 7 20.415 7 19v-5zm1.875-3.75h-.125m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","oven":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M3 16V8c0-2.828 0-4.243.879-5.121C4.757 2 6.172 2 9 2h6c2.828 0 4.243 0 5.121.879C21 3.757 21 5.172 21 8v8c0 2.828 0 4.243-.879 5.121C19.243 22 17.828 22 15 22H9c-2.828 0-4.243 0-5.121-.879C3 20.243 3 18.828 3 16\"/><path d=\"M6 16v-5c0-1.414 0-2.121.44-2.56C6.878 8 7.585 8 9 8h6c1.414 0 2.121 0 2.56.44c.44.439.44 1.146.44 2.56v5c0 1.414 0 2.121-.44 2.56c-.439.44-1.146.44-2.56.44H9c-1.414 0-2.121 0-2.56-.44C6 18.122 6 17.415 6 16m3-5h6m-2.95-5.998H12m.1 0a.1.1 0 1 1-.2 0a.1.1 0 0 1 .2 0m3.95 0H16m.1 0a.1.1 0 1 1-.2 0a.1.1 0 0 1 .2 0m-8.05 0H8m.1 0a.1.1 0 1 1-.2 0a.1.1 0 0 1 .2 0\"/></g>","bicycle":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M6 19.999c2.21 0 4-1.788 4-3.993a3.996 3.996 0 0 0-4-3.992c-2.21 0-4 1.787-4 3.992A3.996 3.996 0 0 0 6 20m12-.001c2.21 0 4-1.788 4-3.993a3.996 3.996 0 0 0-4-3.992c-2.21 0-4 1.787-4 3.992A3.996 3.996 0 0 0 18 20\"/><path d=\"M6 16.006h4.37a1 1 0 0 0 .87-.505l4.26-7.48M12 13.012L7 7.023m0 0H5m2 0h2m9.053 8.947L14.806 4.032c1.45-.07 4.553-.2 5.185 2.179\"/></g>","shovel":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M16.5 4.707V7.5h2.793c.453 0 .887-.18 1.207-.5l.646-.646a1.207 1.207 0 0 0 0-1.708l-1.794-1.793a1.206 1.206 0 0 0-1.705 0L17 3.5c-.32.32-.5.754-.5 1.207m0 2.793l-8 8m-2.865 6h-.183c-1.392 0-2.088 0-2.52-.432c-.433-.433-.432-1.128-.432-2.52v-.183c0-2.087.83-4.09 2.306-5.565c1.148-1.149 1.722-1.723 2.426-1.79q.188-.02.375 0c.704.066 1.279.64 2.427 1.79l1.166 1.166c1.15 1.149 1.724 1.724 1.791 2.428q.018.186 0 .372c-.067.705-.641 1.28-1.79 2.429A7.87 7.87 0 0 1 5.635 21.5\"/>","bookshelf-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M5.5 20v2m14-2v2M3 11h18M3 14V8c0-2.828 0-4.243.93-5.121S6.358 2 9.353 2h5.294c2.995 0 4.492 0 5.423.879C21 3.757 21 5.172 21 8v6c0 2.828 0 4.243-.93 5.121S17.642 20 14.647 20H9.353c-2.995 0-4.492 0-5.423-.879C3 18.243 3 16.828 3 14m10.5-3l-2-5M7 11V6m1 13.5V15m4 5v-5m5-4V6m-1 14l1-5\"/>","t:ironing":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M9 6h7.459a3 3 0 0 1 2.959 2.507l.577 3.464l.81 4.865A1 1 0 0 1 19.82 18H3a7 7 0 0 1 7-7h9.8\"/>","cabinet-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke-width=\"1.5\" d=\"M6.5 16L5 20m12.5-4l1.5 4m2-16H3l.215 5.16c.135 3.238.202 4.857 1.071 5.848c.869.992 2.22.992 4.922.992h5.585c2.701 0 4.052 0 4.92-.992c.87-.991.937-2.61 1.072-5.848zm-9 12V4m10 0H2\"/><path stroke-width=\"2\" d=\"M9 10h.009M15 10h.009\"/></g>","fan-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M9.263 12.246c-2.07-.191-4.623-.123-6.027.688l-.148.086c-.46.265-.8.703-.83 1.233c-.043.795.05 2.073.813 3.395c1.354 2.345 3.704 3.423 4.699 3.791c.296.11.62.066.893-.091c.503-.29.717-.902.584-1.468c-.37-1.58-.454-3.85.732-5.615a2.5 2.5 0 0 1-.716-2.02Zm4.898.918a2.5 2.5 0 0 1-1.29 1.572c.868 1.904 2.219 4.123 3.64 4.943l.148.086c.46.265 1.01.34 1.483.1a6.13 6.13 0 0 0 2.534-2.4c1.354-2.345 1.113-4.92.934-5.965a1.05 1.05 0 0 0-.526-.727c-.503-.291-1.139-.17-1.563.227c-1.208 1.134-3.187 2.368-5.36 2.164Zm-2.989-3.096a2.5 2.5 0 0 1 2.16.497C14.532 8.867 15.75 6.622 15.75 5v-.17c0-.53-.21-1.044-.654-1.334A6.13 6.13 0 0 0 11.75 2.5c-2.708 0-4.817 1.497-5.633 2.174a1.05 1.05 0 0 0-.367.82c0 .58.422 1.07.979 1.239c1.525.46 3.486 1.492 4.443 3.335Z\"/><path d=\"M14.25 12.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Z\"/></g>","door-closed":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M5 22V8c0-2.828 0-4.243.879-5.121C6.757 2 8.172 2 11 2h2c2.828 0 4.243 0 5.121.879C19 3.757 19 5.172 19 8v14M3 22h18\"/><path d=\"M8.375 12H8.25m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0Z\"/><path stroke-linejoin=\"round\" d=\"M14 5h-4c-.943 0-1.414 0-1.707.293S8 6.057 8 7s0 1.414.293 1.707S9.057 9 10 9h4c.943 0 1.414 0 1.707-.293S16 7.943 16 7s0-1.414-.293-1.707S14.943 5 14 5\"/></g>","shower-head":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M6.132 16.654a1.544 1.544 0 0 0 1.96-.954l1.172-3.393a1.03 1.03 0 0 1 1.308-.635l.972.333c.537.185 1.122-.1 1.307-.635l2.343-6.786a1.025 1.025 0 0 0-.637-1.303a5.145 5.145 0 0 0-6.535 3.178l-2.846 8.24c-.277.803.15 1.678.956 1.955m0 0l-.735 2.13A3.46 3.46 0 0 1 3 21M18.083 5.92l2.917 1m-3.921 1.907l2.917 1.002m-3.921 1.907l2.916 1.001\"/>","wardrobe-02":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M6 20v2m12-2v2M3 14V8c0-2.828 0-4.243.93-5.121S6.358 2 9.353 2h5.294c2.995 0 4.492 0 5.423.879C21 3.757 21 5.172 21 8v6c0 2.828 0 4.243-.93 5.121S17.642 20 14.647 20H9.353c-2.995 0-4.492 0-5.423-.879C3 18.243 3 16.828 3 14m9 6V2m-3 8v1m6-1v1\"/>","laptop":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M20.5 16.5v-8c0-2.357 0-3.536-.732-4.268C19.035 3.5 17.857 3.5 15.5 3.5h-7c-2.357 0-3.536 0-4.268.732S3.5 6.143 3.5 8.5v8m18.484 4H2.016c-.383 0-.632-.391-.461-.724L3.5 16.5h17l1.945 3.276a.5.5 0 0 1-.46.724\"/>","wardrobe-03":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M6 20v2m12-2v2M3 16h18m-9 0V2M3 14V8c0-2.828 0-4.243.93-5.121S6.358 2 9.353 2h5.294c2.995 0 4.492 0 5.423.879C21 3.757 21 5.172 21 8v6c0 2.828 0 4.243-.93 5.121S17.642 20 14.647 20H9.353c-2.995 0-4.492 0-5.423-.879C3 18.243 3 16.828 3 14m6-4V9m6 1V9\"/>","toilet-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M8 11h9.135c1.465 0 2.198 0 2.64.735c.442.736.182 1.204-.34 2.142A6.1 6.1 0 0 1 14.09 17a6.12 6.12 0 0 1-4.028-1.5M8 11V4c0-.943 0-1.414-.293-1.707S6.943 2 6 2s-1.414 0-1.707.293S4 3.057 4 4v7c0 .943 0 1.414.293 1.707S5.057 13 6 13s1.414 0 1.707-.293S8 11.943 8 11M7 7h3\"/><path d=\"M16 17c-1 1 0 4 2 5H4c1-1 2.7-4.2 1.5-9\"/></g>","treadmill-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M20.191 21H2.931c-.578 0-.895-.479-.928-.985c-.032-.493.204-1.012.73-1.14l15.215-3.769C22.205 14.068 23.364 21 20.191 21Z\"/><path stroke-linecap=\"round\" d=\"M19 18h.009M22 2c-.3.902-.483 2.149-1.167 2.833c-.334.334-.8.49-1.73.8L15 7\"/><path d=\"m15 16l5-10.5\"/><path stroke-linecap=\"round\" d=\"m6 21l-1 1m13-1v1\"/></g>","kettle":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M2 17c0 1.95.028 4 2.4 4h11.2c2.372 0 2.4-2.05 2.4-4a8 8 0 1 0-16 0Z\"/><path d=\"M8 9V8a2 2 0 1 1 4 0v1\"/><path stroke-linecap=\"round\" d=\"M18 17a2 2 0 0 0 2-2v-2a2 2 0 0 1 2-2\"/><path d=\"M16 11.5V9A6 6 0 0 0 4 9v2.5\"/><path stroke-linecap=\"round\" d=\"M2 17h10\"/></g>","heater":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M18 8c.975.097 1.631.315 2.121.808c.879.884.879 2.307.879 5.154s0 4.27-.879 5.154C19.243 20 17.828 20 15 20H9c-2.828 0-4.243 0-5.121-.884C3 18.23 3 16.808 3 13.962s0-4.27.879-5.154C4.369 8.315 5.025 8.097 6 8m12 12v2M6 20v2m6-10v4m4-4v4m-8-4v4m6.5-8c1.732-3-1.732-3 0-6m-5 6c1.732-3-1.732-3 0-6\"/>","plant-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M14.5 10.5S12 12.5 12 15m-6 0h12M7 15l.51 3.566c.233 1.637.35 2.456.914 2.945S9.815 22 11.47 22h1.062c1.654 0 2.48 0 3.045-.49c.564-.488.68-1.307.915-2.944L17 15m-6.937-6.937a3.2 3.2 0 0 0 0-4.524C8.178 1.654 4.031 2.03 4.031 2.03s-.377 4.147 1.508 6.032a3.2 3.2 0 0 0 4.524 0m4.74 2.135a2.74 2.74 0 0 0 3.878 0c1.616-1.616 1.293-5.17 1.293-5.17s-3.555-.324-5.17 1.292a2.74 2.74 0 0 0 0 3.878\"/><path d=\"M10 8.5s2 2.5 2 6.5\"/></g>","grid-view":"<path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M3.889 9.663C4.393 10 5.096 10 6.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 8.607 10 7.904 10 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 3 7.904 3 6.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 4.393 3 5.096 3 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm11 0C15.393 10 16.096 10 17.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C21 8.607 21 7.904 21 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 3 18.904 3 17.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 4.393 14 5.096 14 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm-11 11C4.393 21 5.096 21 6.5 21s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 19.607 10 18.904 10 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 14 7.904 14 6.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 15.393 3 16.096 3 17.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm11 0C15.393 21 16.096 21 17.5 21s2.107 0 2.611-.337c.218-.146.406-.334.552-.552C21 19.607 21 18.904 21 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 14 18.904 14 17.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 15.393 14 16.096 14 17.5s0 2.107.337 2.611c.146.218.334.406.552.552Z\"/>","mirror":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M7 15V7a5 5 0 0 1 10 0v8c0 1.655-.345 2-2 2H9c-1.655 0-2-.345-2-2m3-9l1-1m0 3.5l2-2M20 8v14M4 8v14m0-2h16M4 12h3m10 0h3\"/>","x:mower":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M5.5 11.5h8.5a2.5 2.5 0 0 1 2.5 2.5v2H3v-2a2.5 2.5 0 0 1 2.5-2.5Z\"/><path d=\"M15 11.5 19.5 4M18 3.5h3.2\"/><circle cx=\"6\" cy=\"18.5\" r=\"2\"/><circle cx=\"14\" cy=\"18.5\" r=\"2\"/><path d=\"M8 18.5h4\"/></g>","umbrella":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M12 3.5V2m0 1.5c-.94 0-4.472 3.793-5.028 8.704M12 3.5c.94 0 4.472 3.793 5.028 8.704M12 3.5c4.937 0 9.055 3.436 10 8c-1.388 1.2-3.893.97-4.972.704M12 3.5c-4.937 0-9.055 3.436-10 8c1.388 1.2 3.893.97 4.972.704m0 0A10.3 10.3 0 0 0 12 13.5a10.3 10.3 0 0 0 5.028-1.296\"/><path d=\"M12 13.5v7a1.5 1.5 0 0 1-3 0V20\"/></g>","plant-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M18 10s-6 4-6 11m-2.651-9.817a4.114 4.114 0 0 1-5.37-.388C1.555 8.372 2.039 3.04 2.039 3.04s5.333-.485 7.756 1.939a4.1 4.1 0 0 1 1.16 3.521\"/><path d=\"M14.964 12.818a3.656 3.656 0 0 1 .107-5.06c2.154-2.154 6.894-1.723 6.894-1.723s.43 4.74-1.724 6.894a3.65 3.65 0 0 1-2.741 1.068M6 7s6 5 6 14\"/></g>","t:window":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 3c-3.866 0-7 3.272-7 7v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10c0-3.728-3.134-7-7-7M5 13h14M12 3v18\"/>","t:ironing-steam":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 19v2M9 4h7.459a3 3 0 0 1 2.959 2.507l.577 3.464l.81 4.865A1 1 0 0 1 19.82 16H3a7 7 0 0 1 7-7h9.8M8 19l-1 2m9-2l1 2\"/>","bread-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M3.194 14.077c-1.248 1.231-1.35 3.54-1.057 5.674c.265 1.935 2.442 2.848 4.075 1.825c2.987-1.87 6.106-4.334 9.095-7.281c3.07-3.028 4.753-5.334 6.237-7.927c.9-1.573.478-3.67-1.344-4.136c-1.995-.509-4.58-.3-6.862 1.845m-10.144 10c-.834-3.74 2.096-8.145 8.972-4.283m-8.972 4.283c.623.013 2.024.295 3.36 1.248m.292-7.13c.063-1.94 1.977-5.19 6.492-4.118m0 0c.966.23 2.052.658 3.264 1.339\"/>","pc-case":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M6 16V8c0-2.828 0-4.243.879-5.121C7.757 2 9.172 2 12 2s4.243 0 5.121.879C18 3.757 18 5.172 18 8v8c0 2.828 0 4.243-.879 5.121C16.243 22 14.828 22 12 22s-4.243 0-5.121-.879C6 20.243 6 18.828 6 16m4-10h4m-4 4h4\"/><path d=\"M12.125 18H12m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","baby-bed-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 7v8M8 7v8m8-8v8m4 5V6a2 2 0 0 1 2-2M4 20V6a2 2 0 0 0-2-2m2 3h16M4 15h16M4 18h16\"/>","treadmill-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M18.868 19H3.32C2.59 19 2 18.397 2 17.653c0-.556.334-1.055.841-1.256L15.6 11.33c3.08-1.222 6.4 1.098 6.4 4.47c0 1.769-1.402 3.2-3.132 3.2M18 15h.009M6 15L4 9m1 0H2\"/><path d=\"m17 11l2-6c1.592 0 2.606-.423 3-2M6 19l-1 2m13-2v2\"/></g>","bathtub-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"m6 20l-1 1m13-1l1 1\"/><path stroke-linejoin=\"round\" d=\"M3 12v1c0 3.3 0 4.95 1.025 5.975S6.7 20 10 20h4c3.3 0 4.95 0 5.975-1.025S21 16.3 21 13v-1\"/><path d=\"M2 12h20M4 12V5.523a2.523 2.523 0 0 1 4.943-.715L9 5M8 6l2.5-2\"/></g>","x:pile":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M2.5 19h19\"/><path d=\"M4.5 19c1.6-4.6 4.4-8 7.5-8s5.9 3.4 7.5 8\"/><path d=\"M9.5 16h.01M12 14.5h.01M14.5 16.5h.01M11 17.6h.01\"/></g>","bbq-grill":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"m9 15l-3 7m9-7l3 7m-6-7v7m3.556-16a1.347 1.347 0 0 0 0-2a1.347 1.347 0 0 1 0-2M12 6a1.347 1.347 0 0 0 0-2a1.347 1.347 0 0 1 0-2M8.444 6a1.347 1.347 0 0 0 0-2a1.347 1.347 0 0 1 0-2M7.5 19h9\"/><path stroke-linejoin=\"round\" d=\"M12 15a7.015 7.015 0 0 0 6.948-6.003c.063-.435.094-.652-.056-.825S18.5 8 18.016 8H5.984c-.484 0-.726 0-.876.172c-.15.173-.119.39-.056.825A7.014 7.014 0 0 0 12 15\"/><path d=\"M19 10h1M5 10H4\"/></g>","keyboard":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"M14.5 7h-5c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 9.57 2 11.212 2 14.5s0 4.931.908 6.038a4 4 0 0 0 .554.554C4.57 22 6.212 22 9.5 22h5c3.288 0 4.931 0 6.038-.908q.304-.25.554-.554C22 19.43 22 17.788 22 14.5c0-3.287 0-4.931-.908-6.038a4 4 0 0 0-.554-.554C19.43 7 17.788 7 14.5 7Z\"/><path stroke-linejoin=\"round\" d=\"M12 7V5a1 1 0 0 1 1-1a1 1 0 0 0 1-1V2M7 12h1m3.5 0h1m3.5 0h1M7 17h10\"/></g>","paint-roller":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M14.992 2h-9c-.932 0-1.398 0-1.765.152a2 2 0 0 0-1.083 1.083c-.152.367-.152.833-.152 1.765s0 1.398.152 1.765a2 2 0 0 0 1.083 1.083C4.594 8 5.06 8 5.992 8h9c.932 0 1.398 0 1.766-.152a2 2 0 0 0 1.082-1.083c.152-.367.152-.833.152-1.765s0-1.398-.152-1.765a2 2 0 0 0-1.082-1.083C16.39 2 15.924 2 14.992 2\"/><path d=\"M11.992 20.5v-3c0-.466 0-.699-.076-.883a1 1 0 0 0-.541-.54C11.19 16 10.958 16 10.492 16s-.699 0-.883.076a1 1 0 0 0-.54.541c-.077.184-.077.417-.077.883v3c0 .466 0 .699.076.883a1 1 0 0 0 .542.54c.183.077.416.077.882.077s.7 0 .883-.076a1 1 0 0 0 .541-.541c.076-.184.076-.417.076-.883Z\"/><path stroke-linejoin=\"round\" d=\"M18.142 5c.791 0 1.187 0 1.505.11a2 2 0 0 1 1.235 1.235c.11.318.11.714.11 1.505c0 .612 0 .918-.075 1.184a2 2 0 0 1-.874 1.16c-.236.144-.53.228-1.118.396l-6.257 1.788c-1.047.3-1.57.45-1.873.85c-.303.401-.303.946-.303 2.035V16\"/></g>","x:chestfreezer":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><rect x=\"2.5\" y=\"8.5\" width=\"19\" height=\"11\" rx=\"2\"/><path d=\"M2.5 12h19\"/><path d=\"M10 10.2h4\"/><path d=\"M5 19.5v1.5m14-1.5v1.5\"/><path d=\"M17.5 15.5h.01\"/></g>","door":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M5 22V8c0-2.828 0-4.243.879-5.121C6.757 2 8.172 2 11 2h2c2.828 0 4.243 0 5.121.879C19 3.757 19 5.172 19 8v14z\"/><path stroke-linejoin=\"round\" d=\"M8 11V7c0-1.655.345-2 2-2h4c1.655 0 2 .345 2 2v4c0 1.655-.345 2-2 2h-4c-1.655 0-2-.345-2-2M3 22h18M12 5v8m4-4H8\"/><path d=\"M8.125 17H8m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0Z\"/></g>","coffee-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"M18.25 10.5h1.39c1.852 0 2.402.265 2.357 1.584c-.073 2.183-1.058 4.72-4.997 5.416\"/><path d=\"M5.946 20.615C2.572 18.02 2.075 14.34 2.001 10.5c-.031-1.659.45-2 2.658-2h10.682c2.208 0 2.69.341 2.658 2c-.074 3.84-.57 7.52-3.945 10.115c-.96.738-1.77.885-3.135.885H9.081c-1.364 0-2.174-.147-3.135-.886Z\"/><path stroke-linejoin=\"round\" d=\"M11.309 2.5C10.762 2.839 10 4 10 5.5M7.54 4S7 4.5 7 5.5M14.001 4c-.273.17-.501 1-.501 1.5\"/></g>","coffee-03":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M17 11h1c.932 0 1.398 0 1.765.152a2 2 0 0 1 1.083 1.083C21 12.602 21 13.068 21 14s0 1.398-.152 1.765a2 2 0 0 1-1.083 1.083C19.398 17 18.932 17 18 17h-1m-2-8H5c-.943 0-1.414 0-1.707.293S3 10.057 3 11v3c0 2.809 0 4.213.674 5.222a4 4 0 0 0 1.104 1.104C5.787 21 7.19 21 10 21s4.213 0 5.222-.674a4 4 0 0 0 1.104-1.104C17 18.213 17 16.81 17 14v-3c0-.943 0-1.414-.293-1.707S15.943 9 15 9m-5-6v2m4-2v2M6 3v2\"/>","battery-full":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M2 12c0-2.828 0-4.243.879-5.121C3.757 6 5.172 6 8 6h5c2.828 0 4.243 0 5.121.879C19 7.757 19 9.172 19 12s0 4.243-.879 5.121C17.243 18 15.828 18 13 18H8c-2.828 0-4.243 0-5.121-.879C2 16.243 2 14.828 2 12Zm17-2.5l1.027.171c.681.114 1.022.17 1.28.336a1.5 1.5 0 0 1 .573.675c.12.282.12.627.12 1.318c0 .69 0 1.036-.12 1.318a1.5 1.5 0 0 1-.572.675c-.259.165-.6.222-1.28.336L19 14.5M6 10v4m3-4v4m3-4v4m3-4v4\"/>","remote-control":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" d=\"M12.5 2c3.3 0 4.95 0 5.975 1.025S19.5 5.7 19.5 9v6c0 3.3 0 4.95-1.025 5.975S15.8 22 12.5 22h-1c-3.3 0-4.95 0-5.975-1.025S4.5 18.3 4.5 15V9c0-3.3 0-4.95 1.025-5.975S8.2 2 11.5 2zM8 15h2m-2 3h2m4-3h2m-2 3h2\"/><path d=\"M15 8a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z\"/></g>","sink-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M12 17c3.76 0 6.917-2.56 7.804-6.02c.206-.805.309-1.207.007-1.594C19.509 9 19.019 9 18.039 9H5.961c-.98 0-1.47 0-1.772.386c-.302.387-.199.789.007 1.594C5.083 14.44 8.241 17 12 17Z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 9V3.5a1.5 1.5 0 0 1 3 0M9 9V8c0-.943 0-1.414-.293-1.707S7.943 6 7 6m8 1v2m-6 7.5l.642 3.532a2.396 2.396 0 0 0 4.716 0L15 16.5\"/></g>","gas-stove":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><circle cx=\"12\" cy=\"10\" r=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path stroke-linecap=\"round\" d=\"m14.1 12.1l1.4 1.4m-5.6-1.4l-1.4 1.4m1.4-5.6L8.5 6.5m5.6 1.4l1.4-1.4\"/><path d=\"M2.5 12c0-4.23 0-6.345 1.198-7.747q.256-.3.555-.555C5.655 2.5 7.77 2.5 12 2.5s6.345 0 7.747 1.198q.3.256.555.555C21.5 5.655 21.5 7.77 21.5 12s0 6.345-1.198 7.747q-.256.3-.555.555C18.345 21.5 16.23 21.5 12 21.5s-6.345 0-7.747-1.198q-.3-.256-.555-.555C2.5 18.345 2.5 16.23 2.5 12Z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12.125 18H12m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m3.875 0H16m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m-8.125 0H8m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","x:roll":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><circle cx=\"8.5\" cy=\"12\" r=\"5.5\"/><circle cx=\"8.5\" cy=\"12\" r=\"2\"/><path d=\"M8.5 6.5h10.5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5\"/></g>","prayer-rug-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M5 21h11c1.886 0 2.828 0 3.414-.586S20 18.886 20 17v-6c0-1.886 0-2.828-.586-3.414S17.886 7 16 7H8\"/><path d=\"M8 21H4a2 2 0 0 1-2-2m0 0a2 2 0 0 1 2-2c1.886 0 2.828 0 3.414-.586S8 14.886 8 13V8c0-1.886 0-2.828-.586-3.414S5.886 4 4 4a2 2 0 0 0-2 2z\"/><path stroke-linejoin=\"round\" d=\"M11 16.357h.331c.29 0 .435 0 .557.029c.122.028.355.145.82.377c1.602.802 2.671-.6 3.596-1.736c.464-.57.696-.855.696-1.027s-.232-.457-.696-1.027c-.925-1.136-1.994-2.539-3.596-1.736c-.465.232-.698.349-.82.377c-.122.03-.267.03-.557.03H11M20 16h2m-2 4h2m-2-8h2m-2-4h2\"/></g>","flower-pot":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 9c0-4.5 2-5 4-5c0 3-1.5 5-4 5m0 0c0-4.5-2-5-4-5c0 3 1.5 5 4 5m-2-5s.5-1.5 2-2c1.5.5 2 2 2 2m-2 5v6m0-2c.25-.667 1.2-2 3-2m-1.85 4h-2.3c-2.053 0-3.08 0-3.586.597c-.506.596-.224 1.473.34 3.227l.093.291c.444 1.38.666 2.07 1.256 2.473l.027.017C9.578 22 10.385 22 12 22s2.422 0 3.02-.395l.027-.017c.59-.402.812-1.093 1.256-2.473l.094-.29c.563-1.755.845-2.632.339-3.228C16.229 15 15.203 15 13.15 15\"/>","t:needle-thread":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M3 21Q2 20 14.785 4.291a3.5 3.5 0 1 1 5.078 4.791Q4.001 22 3 21M17.5 6.5l-1 1\"/><path d=\"M17 7c-2.333-2.667-3.5-4-5-4s-2 1-2 2c0 4 8.161 8.406 6 11c-1.056 1.268-3.363 1.285-5.75.808m-4.511-1.383C4.346 14.86 2 13.5 2 12m17.5-2.5L21 11\"/></g>","pool-table":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M16 5H8c-2.828 0-4.243 0-5.121.879C2 6.757 2 8.172 2 11v2c0 2.828 0 4.243.879 5.121C3.757 19 5.172 19 8 19h8c2.828 0 4.243 0 5.121-.879C22 17.243 22 15.828 22 13v-2c0-2.828 0-4.243-.879-5.121C20.243 5 18.828 5 16 5\"/><path d=\"M22 9a4 4 0 0 1-4-4m4 10a4 4 0 0 0-4 4M2 9a4 4 0 0 0 4-4M2 15a4 4 0 0 1 4 4m.125-7H6m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m6.875 0H13m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m2.875-2H16m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m-.125 4H16m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","dumbbell-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.734 13.732s.906-1.222 1.5-1.5c1.795-.84 2.16-1.206 3-3.001c.279-.595 1.5-1.5 1.5-1.5m-3.5 8.502s1.222-.906 1.5-1.5c.84-1.796 1.206-2.16 3-3.001c.595-.279 1.5-1.5 1.5-1.5\"/><path d=\"M14.431 2.892a1.3 1.3 0 0 1 1.839-.003l4.811 4.798a1.3 1.3 0 0 1 .003 1.84l-1.528 1.533a1.3 1.3 0 0 1-1.839.003l-4.812-4.798a1.3 1.3 0 0 1-.002-1.839zM4.414 12.902a1.3 1.3 0 0 1 1.838-.003l4.812 4.798a1.3 1.3 0 0 1 .003 1.84L9.538 21.07a1.3 1.3 0 0 1-1.838.003l-4.812-4.798a1.3 1.3 0 0 1-.003-1.839z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.938 3.453c1.882-2.468 5.202.387 2.605 2.576M3.378 17.977c-2.38 1.992.62 5.182 2.69 2.489\"/></g>","lightbulb":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M15.481 16.904c-.001-.17-.002-.255-.001-.279c.009-1.037.13-1.33.856-2.072l.581-.575a7 7 0 1 0-9.841 0l.597.592c.713.732.83 1.015.85 2.036l.001.297l.001.173A2 2 0 0 0 10.621 19h2.78l.145-.001a2 2 0 0 0 1.935-1.95z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M9.996 19v1a2 2 0 1 0 4 0v-1m-5.5-3h7\"/></g>","radio-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M14 6h-4C6.229 6 4.343 6 3.172 7.172S2 10.229 2 14s0 5.657 1.172 6.828S6.229 22 10 22h4c3.771 0 5.657 0 6.828-1.172S22 17.771 22 14s0-5.657-1.172-6.828S17.771 6 14 6\"/><path d=\"M17.464 12a4 4 0 0 1-6.927 4m6.926-4a4 4 0 0 0-6.927 4m6.928-4l-6.927 4M17 2L6.5 6m-.375 4H6m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","brick-wall":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M3 13v-2c0-3.771 0-5.657 1.172-6.828S7.229 3 11 3h2c3.771 0 5.657 0 6.828 1.172S21 7.229 21 11v2c0 3.771 0 5.657-1.172 6.828S16.771 21 13 21h-2c-3.771 0-5.657 0-6.828-1.172S3 16.771 3 13m9-4H3h4.5M12 9v6m0-6h9h-4.5M12 15H3h4.5m4.5 0h9h-4.5m-9-11.5V9m0 0h9m0-5.5V9m-9 6v5.5m0-5.5h9m0 0v5.5\"/>","arrow-up-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M18 15s-4.42-6-6-6s-6 6-6 6\"/>","arrow-down-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M18 9s-4.419 6-6 6s-6-6-6-6\"/>","gift":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" d=\"M4 11v4c0 3.3 0 4.95 1.025 5.975S7.7 22 11 22h2c3.3 0 4.95 0 5.975-1.025S20 18.3 20 15v-4\"/><path d=\"M3 9c0-.748 0-1.122.201-1.4a1.4 1.4 0 0 1 .549-.44C4.098 7 4.565 7 5.5 7h13c.935 0 1.402 0 1.75.16c.228.106.417.258.549.44C21 7.878 21 8.252 21 9s0 1.121-.201 1.4a1.4 1.4 0 0 1-.549.44c-.348.16-.815.16-1.75.16h-13c-.935 0-1.402 0-1.75-.16a1.4 1.4 0 0 1-.549-.44C3 10.121 3 9.748 3 9Zm3-5.214C6 2.799 6.8 2 7.786 2h.357A3.857 3.857 0 0 1 12 5.857V7H9.214A3.214 3.214 0 0 1 6 3.786Zm12 0C18 2.799 17.2 2 16.214 2h-.357A3.857 3.857 0 0 0 12 5.857V7h2.786A3.214 3.214 0 0 0 18 3.786Z\"/><path stroke-linecap=\"round\" d=\"M12 11v11\"/></g>","moon-02":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M21.5 14.078A8.557 8.557 0 0 1 9.922 2.5C5.668 3.497 2.5 7.315 2.5 11.873a9.627 9.627 0 0 0 9.627 9.627c4.558 0 8.376-3.168 9.373-7.422\"/>","whatsapp":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2S2 6.477 2 12c0 1.379.28 2.693.784 3.888c.279.66.418.99.436 1.24c.017.25-.057.524-.204 1.073L2 22l3.799-1.016c.549-.147.823-.22 1.073-.204c.25.018.58.157 1.24.436A10 10 0 0 0 12 22Z\"/><path d=\"m8.588 12.377l.871-1.081c.367-.456.82-.88.857-1.488c.008-.153-.1-.841-.315-2.218C9.916 7.049 9.41 7 8.973 7c-.57 0-.855 0-1.138.13c-.358.163-.725.622-.806 1.007c-.064.305-.016.515.079.935c.402 1.783 1.347 3.544 2.811 5.009c1.465 1.464 3.226 2.409 5.01 2.811c.42.095.629.143.934.079c.385-.08.844-.448 1.008-.806c.129-.283.129-.568.129-1.138c0-.438-.049-.943-.59-1.028c-1.377-.216-2.065-.323-2.218-.315c-.607.036-1.032.49-1.488.857l-1.081.87\"/></g>","camera-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M12.697 3.5h-1.394c-.715 0-1.072 0-1.392.112a2 2 0 0 0-.545.292c-.271.204-.47.501-.866 1.096h0c-.203.305-.502.753-.621.879a2 2 0 0 1-1.106.591c-.17.03-.353.03-.72.03c-.98 0-1.47 0-1.87.113a3 3 0 0 0-2.07 2.07C2 9.083 2 9.573 2 10.553V14.5c0 2.828 0 4.243.879 5.121S5.172 20.5 8 20.5h8c2.829 0 4.243 0 5.122-.879C22 18.743 22 17.328 22 14.5v-3.946c0-.98 0-1.47-.113-1.871a3 3 0 0 0-2.07-2.07c-.4-.113-.89-.113-1.87-.113c-.366 0-.55 0-.72-.03a2 2 0 0 1-1.105-.591c-.12-.126-.419-.574-.622-.879c-.396-.595-.594-.892-.865-1.096a2 2 0 0 0-.545-.292c-.32-.112-.678-.112-1.393-.112\"/><path stroke-linejoin=\"round\" d=\"M16 13a4 4 0 1 1-8 0a4 4 0 0 1 8 0\"/><path d=\"M19.125 9.5H19m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0Z\"/></g>","image-add-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" d=\"M11.509 2.99c-4.483 0-6.725 0-8.117 1.392s-1.393 3.633-1.393 8.114s0 6.722 1.393 8.114c1.392 1.392 3.634 1.392 8.116 1.392c4.483 0 6.725 0 8.117-1.392s1.393-3.633 1.393-8.114v-.5\"/><path d=\"M4.999 20.99c4.21-4.751 8.941-11.053 16-6.327\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M17.996 1.998v8.008M22 5.977l-8.01.015\"/></g>","search-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m17 17l4 4m-2-10a8 8 0 1 0-16 0a8 8 0 0 0 16 0\"/>","arrow-left-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M15 6s-6 4.419-6 6s6 6 6 6\"/>","arrow-right-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M9 6s6 4.419 6 6s-6 6-6 6\"/>","cancel-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M18 6L6 18m12 0L6 6\"/>","minus-sign":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M20 12H4\"/>","plus-sign":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 4v16m8-8H4\"/>","tick-02":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m5 14l3.5 3.5L19 6.5\"/>","checkmark-circle-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10s10-4.477 10-10Z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m8 12.5l2.5 2.5L16 9\"/></g>","shield-check":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"M20.992 11.183V8.28c0-1.64 0-2.46-.404-2.995s-1.318-.794-3.145-1.314a25 25 0 0 1-3.229-1.173C13.016 2.266 12.417 2 11.993 2s-1.023.266-2.222.798c-.88.39-1.98.818-3.228 1.173c-1.828.52-2.742.78-3.146 1.314c-.404.535-.404 1.355-.404 2.995v2.903c0 5.625 5.063 9 7.594 10.336c.607.32.91.481 1.406.481s.8-.16 1.406-.48c2.531-1.337 7.594-4.712 7.594-10.337Z\"/><path stroke-linejoin=\"round\" d=\"M8.492 11.833s.875 0 1.75 1.667c0 0 2.78-4.167 5.25-5\"/></g>","wallet-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M14 3H5a2 2 0 1 0 0 4h13c0-.93 0-1.395-.102-1.776a3 3 0 0 0-2.121-2.122C15.395 3 14.93 3 14 3\"/><path d=\"M3 5v10c0 2.828 0 4.243.879 5.121C4.757 21 6.172 21 9 21h6c2.828 0 4.243 0 5.121-.879C21 19.243 21 17.828 21 15v-2c0-2.828 0-4.243-.879-5.121C19.243 7 17.828 7 15 7H7\"/><path d=\"M21 12h-2c-.465 0-.698 0-.888.051a1.5 1.5 0 0 0-1.06 1.06C17 13.303 17 13.536 17 14s0 .697.051.888a1.5 1.5 0 0 0 1.06 1.06c.191.052.424.052.889.052h2\"/></g>","calendar-03":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M16 2v4M8 2v4m5-2h-2C7.229 4 5.343 4 4.172 5.172S3 8.229 3 12v2c0 3.771 0 5.657 1.172 6.828S7.229 22 11 22h2c3.771 0 5.657 0 6.828-1.172S21 17.771 21 14v-2c0-3.771 0-5.657-1.172-6.828S16.771 4 13 4M3 10h18\"/><path d=\"M12.126 14H12m.125 4H12m-4.376-4H7.5m.125 4H7.5m9.125-4H16.5m-4.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m0 4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m-4.5-4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m0 4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m9-4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","clock-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 8v4l2 2\"/></g>","sunrise":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M9.5 6.5C9.992 5.994 11.3 4 12 4m2.5 2.5C14.008 5.994 12.7 4 12 4m0 0v6\"/><path d=\"M18.363 10.636L16.95 12.05M3 17h2m.637-6.364L7.05 12.05M21 17h-2m2 3H3m13-3a4 4 0 0 0-8 0\"/></g>","sun-03":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0Z\"/><path stroke-linecap=\"round\" d=\"M12 2v1.5m0 17V22m7.07-2.929l-1.06-1.06M5.99 5.989L4.928 4.93M22 12h-1.5m-17 0H2m17.071-7.071l-1.06 1.06M5.99 18.011l-1.06 1.06\"/></g>","house-03":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"m1.5 10.002l5.5-6m0 0l4.311 4.703c.586.639.879.958 1.264 1.128c.384.169.818.169 1.685.169h8.24l-4.311-4.703c-.586-.639-.879-.958-1.264-1.128c-.384-.17-.818-.17-1.685-.17zM11 8.5V20H7c-1.886 0-2.828 0-3.414-.586S3 17.885 3 16V8.5\"/><path d=\"M11 20h6c1.886 0 2.828 0 3.414-.586S21 17.885 21 16v-6M4 7V4m3.125 7.25H7m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0M7 20v-4m8-2h2\"/></g>","home-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M3 11.99v2.51c0 3.3 0 4.95 1.025 5.975S6.7 21.5 10 21.5h4c3.3 0 4.95 0 5.975-1.025S21 17.8 21 14.5v-2.51c0-1.682 0-2.522-.356-3.25s-1.02-1.244-2.346-2.276l-2-1.555C14.233 3.303 13.2 2.5 12 2.5s-2.233.803-4.298 2.409l-2 1.555C4.375 7.496 3.712 8.012 3.356 8.74S3 10.308 3 11.99\"/>","stairs-01":"<path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M17.5 3.5h1c.943 0 1.414 0 1.707.293s.293.764.293 1.707v11c0 1.886 0 2.828-.586 3.414s-1.528.586-3.414.586h-11c-.943 0-1.414 0-1.707-.293S3.5 19.443 3.5 18.5v-1c0-.943 0-1.414.293-1.707S4.557 15.5 5.5 15.5h2v-2c0-.943 0-1.414.293-1.707S8.557 11.5 9.5 11.5h2v-2c0-.943 0-1.414.293-1.707S12.557 7.5 13.5 7.5h2v-2c0-.943 0-1.414.293-1.707S16.557 3.5 17.5 3.5Z\"/>","wrench-01":"<g fill=\"none\" stroke=\"currentColor\"><path stroke-width=\"1.5\" d=\"M20.358 13.357c-1.19 1.189-3.427 1.143-6.859 1.143a4 4 0 0 1-3.999-4c0-3.43-.046-5.67 1.143-6.859s1.715-1.14 6.984-1.14a.57.57 0 0 1 .406.973L15.32 6.187a1.763 1.763 0 1 0 2.492 2.494l2.714-2.712a.57.57 0 0 1 .974.405c0 5.268.048 5.794-1.142 6.983Z\"/><path stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"m13.5 14.5l-6.172 6.172a2.829 2.829 0 0 1-4-4L9.5 10.5\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5.509 18.5H5.5\"/></g>","tools":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"m13 11l5-5\"/><path stroke-linejoin=\"round\" d=\"m19 7l-2-2l2.5-1.5l1 1zM4.025 8.975a3.5 3.5 0 0 1-.79-3.74l1.422 1.422h2v-2L5.235 3.235a3.5 3.5 0 0 1 4.529 4.53l6.47 6.471a3.5 3.5 0 0 1 4.53 4.529l-1.421-1.422h-2v2l1.422 1.422a3.5 3.5 0 0 1-4.53-4.528L7.763 9.765a3.5 3.5 0 0 1-3.738-.79Z\"/><path stroke-linejoin=\"round\" d=\"m12.203 14.5l-5.604 5.604a1.35 1.35 0 0 1-1.911 0l-.792-.792a1.35 1.35 0 0 1 0-1.911L9.5 11.797\"/></g>","location-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M13.618 21.367A2.37 2.37 0 0 1 12 22a2.37 2.37 0 0 1-1.617-.633C6.412 17.626 1.09 13.447 3.685 7.38C5.09 4.1 8.458 2 12.001 2s6.912 2.1 8.315 5.38c2.592 6.06-2.717 10.259-6.698 13.987Z\"/><path d=\"M15.5 11a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0Z\"/></g>","user":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M20 21a7.53 7.53 0 0 0-7.005-6.934L12 14q-.531.015-1 .038c-3.7.181-6.716 3.268-7 6.962\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></g>","discount-tag-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"m17.243 6.243l-3.536-3.536a2.414 2.414 0 0 0-3.414 0L6.757 6.243c-.867.867-1.3 1.3-1.529 1.852C5 8.645 5 9.259 5 10.485V16c0 2.828 0 4.243.879 5.121C6.757 22 8.172 22 11 22h2c2.828 0 4.243 0 5.121-.879C19 20.243 19 18.828 19 16v-5.515c0-1.226 0-1.84-.228-2.39c-.229-.552-.662-.985-1.53-1.852\"/><path d=\"M12.25 7H12m.5 0a.5.5 0 1 1-1 0a.5.5 0 0 1 1 0m2 6l-5 5m.375-4.75H9.75m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m4.375 4.5h-.125m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0\"/></g>","fire-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M12 22a7.5 7.5 0 0 0 7.5-7.5c0-1 0-3-2-5.5c0 0-.1 2.854-2.074 2.44c-3.193-.667.93-6.937-4.926-9.44c0 5-6 6.5-6 12.5A7.5 7.5 0 0 0 12 22Z\"/><path d=\"M12 19.001c1.933 0 3.5-2.015 3.5-4.5c-3.2 1.2-4.333-1.563-4.5-3.501c-1.446.553-2.5 2.826-2.5 4c0 2.485 1.567 4.001 3.5 4.001Z\"/></g>","sofa-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" d=\"M6 17v3m12-3v3m2-11c0-1.87 0-2.804-.402-3.5A3 3 0 0 0 18.5 4.402C17.804 4 16.87 4 15 4H9c-1.87 0-2.804 0-3.5.402A3 3 0 0 0 4.402 5.5C4 6.196 4 7.13 4 9\"/><path d=\"M20 9a2 2 0 0 0-2 2v2c0 .827-.173 1-1 1H7c-.827 0-1-.173-1-1v-2a2 2 0 1 0-3 1.732V13c0 1.886 0 2.828.586 3.414S5.114 17 7 17h10c1.886 0 2.828 0 3.414-.586S21 14.886 21 13v-.268A2 2 0 0 0 20 9Z\"/></g>","dumbbell-02":"<g fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M16 8a2.62 2.62 0 0 1-1.455 1.608q-3.421 1.515-4.937 4.937A2.62 2.62 0 0 1 8 16\"/><path stroke-linecap=\"round\" d=\"M3.2 20.8L2 22M20.8 3.2L22 2m-4.212.422l-1.512 1.453l3.84 3.877l1.478-1.435c.444-.522.58-.916.027-1.64l-1.105-1.164l-1.121-1.106c-.717-.642-1.281-.296-1.607.015\"/><path stroke-linecap=\"round\" d=\"M14.012 3.758c1.11-1.174 1.87-.339 2.261.126l3.808 3.823c.474.38 1.34 1.11.195 2.244c-.185.183-.366.375-.567.54c-.742.61-1.454.105-1.831-.36l-3.876-3.876c-.408-.366-1.113-1.03-.518-1.918c.16-.205.349-.39.527-.58M4.587 21.62l-1.14-1.128l-1.085-1.142c-.643-.643-.272-1.287.046-1.606L3.89 16.26l3.856 3.874l-1.518 1.49c-.53.434-.895.567-1.608 0m1.603-7.7c-.39-.465-1.15-1.3-2.262-.126c-.178.189-.366.374-.527.579c-.595.888.11 1.552.518 1.918l3.876 3.876c.377.465 1.089.97 1.83.36c.202-.165.383-.357.568-.54c1.146-1.135.279-1.864-.195-2.244z\"/></g>","van":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"m12 6l.954 3.86A1.5 1.5 0 0 0 14.41 11H20\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M2 6h11.069c1.549 0 2.323 0 2.98.346c.656.346 1.094.985 1.97 2.262c.613.896 1.258 1.546 2.164 2.125c.912.582 1.346.867 1.586 1.324c.231.437.231.955.231 1.992c0 1.367 0 2.05-.413 2.484l-.054.054C21.1 17 20.416 17 19.05 17M5 17c-.32 0-.615 0-.77-.033c-.156-.034-.302-.1-.595-.231L2 16c0-3.194.479-5.038 1.106-6.55c.41-.992.616-1.488.53-1.93C3.553 7.08 2.5 6 2.5 6M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/></g>","package":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M12 22c-.818 0-1.6-.33-3.163-.99C4.946 19.366 3 18.543 3 17.16V7m9 15c.818 0 1.6-.33 3.163-.99C19.054 19.366 21 18.543 21 17.16V7m-9 15V11.355M8.326 9.691L5.405 8.278C3.802 7.502 3 7.114 3 6.5s.802-1.002 2.405-1.778l2.92-1.413C10.13 2.436 11.03 2 12 2s1.871.436 3.674 1.309l2.921 1.413C20.198 5.498 21 5.886 21 6.5s-.802 1.002-2.405 1.778l-2.92 1.413C13.87 10.564 12.97 11 12 11s-1.871-.436-3.674-1.309M6 12l2 1m9-9L7 9\"/>","information-circle":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4m.125-3.75H12m.25 0a.25.25 0 1 0-.5 0a.25.25 0 0 0 .5 0\"/></g>","call":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m4.912 10.541l2.64-2.64a2.08 2.08 0 0 0 .507-2.064a27 27 0 0 1-.49-1.844C7.453 3.45 6.976 3 6.42 3H4.912c-1.11 0-2.023.904-1.901 2.008c.926 8.392 7.59 15.055 15.981 15.981c1.104.122 2.008-.79 2.008-1.9v-1.51c0-.554-.452-1.01-.998-1.11a15 15 0 0 1-1.774-.459c-.767-.244-1.619-.072-2.188.496l-2.581 2.582\"/>","note":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path d=\"m12.88 7.017l4.774 1.271m-5.796 2.525l2.386.636m-2.267 6.517l.954.255c2.7.72 4.05 1.079 5.114.468c1.063-.61 1.425-1.953 2.148-4.637l1.023-3.797c.724-2.685 1.085-4.027.471-5.085s-1.963-1.417-4.664-2.136l-.954-.255c-2.7-.72-4.05-1.079-5.113-.468c-1.064.61-1.426 1.953-2.15 4.637l-1.022 3.797c-.724 2.685-1.086 4.027-.471 5.085c.614 1.057 1.964 1.417 4.664 2.136Z\"/><path d=\"m12 20.946l-.952.26c-2.694.733-4.04 1.1-5.102.477c-1.06-.622-1.422-1.991-2.143-4.728l-1.021-3.872c-.722-2.737-1.083-4.106-.47-5.184C2.842 6.966 4 7 5.5 7\"/></g>","sparkles":"<path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"m15 2l.539 2.392a5.39 5.39 0 0 0 4.07 4.07L22 9l-2.392.539a5.39 5.39 0 0 0-4.07 4.07L15 16l-.539-2.392a5.39 5.39 0 0 0-4.07-4.07L8 9l2.392-.539a5.39 5.39 0 0 0 4.07-4.07zM7 12l.385 1.708a3.85 3.85 0 0 0 2.907 2.907L12 17l-1.708.385a3.85 3.85 0 0 0-2.907 2.907L7 22l-.385-1.708a3.85 3.85 0 0 0-2.907-2.907L2 17l1.708-.385a3.85 3.85 0 0 0 2.907-2.907z\"/>","map-pin":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\"><path stroke-linejoin=\"round\" d=\"M7 9.002c-2.175.013-3.353.117-4.121.95C2 10.904 2 12.436 2 15.5s0 4.596.879 5.548C3.757 22 5.172 22 8 22h8c2.828 0 4.243 0 5.121-.952S22 18.564 22 15.5s0-4.596-.879-5.548c-.768-.833-1.946-.937-4.121-.95M6 12l4.5 2.625M18 19l-4.2-2.45m0 0l4.2-2.8m-4.2 2.8l-3.3-1.925m0 0L6 17.6\"/><path d=\"M12 7a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5Zm0 0v4\"/></g>","delivery-truck-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M19.5 17.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Zm-10 0a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0Z\"/><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14.5 17.5h-5m10 0h.763c.22 0 .33 0 .422-.012a1.5 1.5 0 0 0 1.303-1.302c.012-.093.012-.203.012-.423V13a6.5 6.5 0 0 0-6.5-6.5M2 4h10c1.414 0 2.121 0 2.56.44C15 4.878 15 5.585 15 7v8.5M2 12.75V15c0 .935 0 1.402.201 1.75a1.5 1.5 0 0 0 .549.549c.348.201.815.201 1.75.201M2 7h6m-6 3h4\"/></g>","license":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\" d=\"M20.5 14v-4c0-3.771 0-5.657-1.172-6.828S16.271 2 12.5 2h-1C7.729 2 5.843 2 4.672 3.172S3.5 6.229 3.5 10v4c0 3.771 0 5.657 1.172 6.828S7.729 22 11.5 22h1c3.771 0 5.657 0 6.828-1.172S20.5 17.771 20.5 14M8 7h8m-8 5h8m-8 5h4\"/>","copy-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M7.5 14.5c0-3.3 0-4.95 1.025-5.975S11.2 7.5 14.5 7.5s4.95 0 5.975 1.025S21.5 11.2 21.5 14.5s0 4.95-1.025 5.975S17.8 21.5 14.5 21.5s-4.95 0-5.975-1.025S7.5 17.8 7.5 14.5\"/><path d=\"M7.5 16.5c-1.396 0-2.095 0-2.656-.196a3.5 3.5 0 0 1-2.148-2.148C2.5 13.595 2.5 12.896 2.5 11.5v-2c0-3.3 0-4.95 1.025-5.975S6.2 2.5 9.5 2.5h2c1.396 0 2.095 0 2.656.196a3.5 3.5 0 0 1 2.148 2.148c.196.561.196 1.26.196 2.656\"/></g>","archive":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"1.5\" d=\"M13 2h-2C7.229 2 5.343 2 4.172 3.172S3 6.229 3 10v4c0 3.771 0 5.657 1.172 6.828S7.229 22 11 22h2c3.771 0 5.657 0 6.828-1.172S21 17.771 21 14v-4c0-3.771 0-5.657-1.172-6.828S16.771 2 13 2Zm8 10H3m12-5H9m6 10H9\"/>","mail-01":"<g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><rect x=\"2.5\" y=\"4.5\" width=\"19\" height=\"15\" rx=\"2.5\"/><path d=\"m3.5 6.5 7.3 5.6c.7.5 1.7.5 2.4 0l7.3-5.6\"/></g>"};
const RULES={"vat":0,"minimum":55,"sunday":20,"sundays":true,"evening":20,"eveningOn":false,"flexOff":0.1,"freeFloors":2,"stairsCap":25,"sameDayCutoff":13,"leadHours":2,"windows":[8,10,12,14,16],"eveningWindow":18,"daysAhead":14,"houseClearanceFrom":749};
const COVERAGE={"core":{"RG1":"Reading","RG2":"Whitley and Shinfield","RG4":"Caversham","RG5":"Woodley","RG6":"Earley","RG7":"Theale and Burghfield","RG8":"Pangbourne","RG10":"Twyford","RG30":"Tilehurst","RG31":"Tilehurst and Calcot","RG40":"Wokingham","RG41":"Wokingham and Winnersh"},"edge":{"RG9":"Henley-on-Thames","RG12":"Bracknell","RG42":"Bracknell","RG45":"Crowthorne","GU47":"Sandhurst","RG14":"Newbury","RG18":"Thatcham","RG19":"Thatcham","SL6":"Maidenhead","RG21":"Basingstoke","RG22":"Basingstoke","RG23":"Basingstoke","RG24":"Basingstoke","RG26":"Tadley","RG27":"Hook"},"towns":{"reading":["Reading","core"],"earley":["Earley","core"],"lower-earley":["Lower Earley","core"],"woodley":["Woodley","core"],"tilehurst":["Tilehurst","core"],"caversham":["Caversham","core"],"emmer-green":["Emmer Green","core"],"whitley":["Whitley","core"],"shinfield":["Shinfield","core"],"spencers-wood":["Spencers Wood","core"],"sonning":["Sonning","core"],"theale":["Theale","core"],"burghfield":["Burghfield","core"],"mortimer":["Mortimer","core"],"calcot":["Calcot","core"],"pangbourne":["Pangbourne","core"],"purley":["Purley-on-Thames","core"],"goring":["Goring","core"],"twyford":["Twyford","core"],"wargrave":["Wargrave","core"],"charvil":["Charvil","core"],"southcote":["Southcote","core"],"wokingham":["Wokingham","core"],"finchampstead":["Finchampstead","core"],"winnersh":["Winnersh","core"],"arborfield":["Arborfield","core"],"henley":["Henley-on-Thames","edge"],"henley-on-thames":["Henley-on-Thames","edge"],"bracknell":["Bracknell","edge"],"binfield":["Binfield","edge"],"warfield":["Warfield","edge"],"crowthorne":["Crowthorne","edge"],"sandhurst":["Sandhurst","edge"],"newbury":["Newbury","edge"],"thatcham":["Thatcham","edge"],"maidenhead":["Maidenhead","edge"],"basingstoke":["Basingstoke","edge"],"tadley":["Tadley","edge"],"hook":["Hook","edge"]}};
const BMCONF={"brand":"B.M Waste","phone":"07407 045213","tel":"+447407045213","wa":"447407045213","submitUrl":"/api/booking","quoteUrl":"/api/quote","timeoutMs":8000,"termsUrl":"/terms","prototype":false};
const STOP = new Set('a an the my our some old used broken unwanted spare of for and with to from in on at please need needs want wanted get rid removal removals remove removed collection collections collect collected disposal dispose disposed pickup pick up take away i me can you do how much price cost about around approx approximately roughly few couple full stuff lots lot load loads'.split(' '));
function nnorm(s){
  return String(s).toLowerCase()
    .replace(/¼/g,' quarter ').replace(/½/g,' half ').replace(/¾/g,' three quarter ')
    .replace(/\btwo[\s-]+seater/g,'2 seater').replace(/\bthree[\s-]+seater/g,'3 seater')
    .replace(/&/g,' and ').replace(/(\d),(\d{3})\b/g,'$1$2').replace(/(\d)\s*\/\s*(\d)/g,'$1/$2')
    .replace(/\b1\/4\b/g,' quarter ').replace(/\b1\/2\b/g,' half ').replace(/\b3\/4\b/g,' three quarter ')
    .replace(/(\d)(kgs?|kilos?|m2|m²|sqm)\b/g, '$1 $2').replace(/m²/g, 'm2')
    .replace(/[^a-z0-9\/\s]/g,' ').replace(/\s+/g,' ').trim();
}
function stem(t){
  if (t.length > 5 && t.endsWith('ves')) return t.slice(0,-3) + 'f';
  if (t.length > 4 && t.endsWith('ies')) return t.slice(0,-3) + 'y';
  if (t.length > 4 && /(ss|x|z|ch|sh)es$/.test(t)) return t.slice(0,-2);
  if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss')) return t.slice(0,-1);
  return t;
}
function toks(s){ return nnorm(s).split(' ').filter(t => t && !STOP.has(t)).map(stem); }
function dist(a, b, lim){
  const n = a.length, m = b.length; if (Math.abs(n - m) > lim) return lim + 1;
  let p2 = null, p = Array.from({ length:m + 1 }, (_, j) => j);
  for (let i = 1; i <= n; i++){
    const c = [i]; let rowMin = i;
    for (let j = 1; j <= m; j++){
      let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
      c.push(v); if (v < rowMin) rowMin = v;
    }
    if (rowMin > lim) return lim + 1;
    p2 = p; p = c;
  }
  return p[m];
}
const CAT_WORDS = { loads:'van load', sofas:'sofas chairs seating', beds:'beds bedroom', furniture:'furniture', kitchen:'kitchen laundry appliances', electronics:'electronics electrical', garden:'garden outdoor', diy:'diy building bathroom', bags:'bags bins rubbish', more:'' };
function buildIndex(items){
  const vocab = new Set();
  const idx = items.map(it => {
    const terms = [];
    const add = (s, w) => { const t = toks(s); if (t.length) terms.push({ str:t.join(' '), toks:t, w }); };
    add(it.n, 1);
    (it.al || []).forEach(a => add(a, 0.96));
    (it.tg || '').split('|').filter(Boolean).forEach(r => add(r, 0.6));
    (it.c || []).forEach(c => { if (CAT_WORDS[c]) add(CAT_WORDS[c], 0.55); });
    terms.forEach(t => t.toks.forEach(w => vocab.add(w)));
    return { it, terms };
  });
  idx.vocab = vocab;
  idx.exact = new Set(); idx.forEach(e => e.terms.forEach(t => { if (t.w >= 0.9) idx.exact.add(t.str); }));
  idx.rawExact = new Set(); items.forEach(it => [it.n].concat(it.al || []).forEach(a => idx.rawExact.add(nnorm(a))));
  return idx;
}
function tokScore(qt, tt, known){
  if (tt === qt) return 1;
  const k = known ? 0.6 : 1;
  if (qt.length >= 2 && tt.startsWith(qt)) return (0.6 + 0.3 * qt.length / tt.length) * (qt.length >= 3 ? 1 : 0.7) * k;
  if (tt.length >= 5 && qt.startsWith(tt) && qt.length - tt.length <= 3) return 0.75;
  const L = Math.max(qt.length, tt.length), lim = L >= 8 ? 2 : L >= 5 ? 1 : 0;
  if (lim && dist(qt, tt, lim) <= lim) return 0.72 * k;
  return 0;
}
function scoreTerm(q, qs, term, vocab){
  if (term.str === qs) return 1100;
  if (qs.length >= 3 && term.str.startsWith(qs) && !(q.length === 1 && vocab.has(q[0]))) return 820 + 100 * qs.length / term.str.length;
  let sum = 0; const used = new Set();
  for (const qt of q){
    let b = 0, bi = -1;
    const known = vocab.has(qt);
    term.toks.forEach((tt, i) => { const m = tokScore(qt, tt, known); if (m > b) { b = m; bi = i; } });
    if (b < 1) for (let i = 0; i < term.toks.length - 1; i++) if (term.toks[i] + term.toks[i + 1] === qt) { b = 1; bi = i; used.add(i + 1); }
    sum += b; if (b > 0) used.add(bi);
  }
  const cov = sum / q.length, prec = used.size / term.toks.length;
  if (cov < 0.5) return 0;
  const head = term.toks.length > 1 && !used.has(term.toks.length - 1) ? 0.7 : 1;
  return 1000 * cov * cov * (0.55 + 0.45 * prec) * head;
}
function rank(index, q){
  const qs = q.join(' ');
  const scored = index.map(e => {
    let best = 0;
    for (const t of e.terms){ const s = scoreTerm(q, qs, t, index.vocab) * t.w; if (s > best) best = s; }
    return { it:e.it, s: best ? best + Math.log1p(e.it.o) * 4 : 0 };
  }).filter(r => r.s > 0).sort((a, b) => b.s - a.s);
  if (!scored.length) return [];
  const top = scored[0].s, cut = Math.max(330, top * (top >= 950 ? 0.8 : 0.6));
  return scored.filter(r => r.s >= cut);
}
function fixToks(index, q){
  q = q.map(t => (!index.vocab.has(t) && t.endsWith('s') && index.vocab.has(t.slice(0, -1))) ? t.slice(0, -1) : t);
  const out = [];
  for (let i = 0; i < q.length; i++){
    if (i < q.length - 1 && !index.vocab.has(q[i] + ' ') && index.vocab.has(q[i] + q[i + 1])) { out.push(q[i] + q[i + 1]); i++; }
    else out.push(q[i]);
  }
  return out;
}
const NUMW = { a:1, an:1, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10 };
function segment(index, q){
  const n = q.length, best = Array(n + 1).fill(null); best[0] = [];
  for (let i = 0; i < n; i++){
    if (!best[i]) continue;
    for (let j = n; j > i; j--){
      const seg = q.slice(i, j).join(' ');
      let ok = index.exact.has(seg);
      if (!ok && QTY.test(q[i]) && qtyOf(q[i]) > 0 && j > i + 1) ok = index.exact.has(q.slice(i + 1, j).join(' '));
      if (ok){ const c = best[i].concat([seg]); if (!best[j] || c.length < best[j].length) best[j] = c; }
    }
  }
  return best[n];
}
const UNITW = { one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14, fifteen:15, sixteen:16, seventeen:17, eighteen:18, nineteen:19 };
const TENW = { twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90 };
const QTY = /^(?:x?(\d{1,4})x?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|dozen)$/;
const qtyOf = t => { const m = t.match(/^x?(\d{1,4})x?$/); return m ? +m[1] : UNITW[t] || TENW[t] || ({ hundred:100, thousand:1000, dozen:12 })[t] || 0; };
function numRun(w, i){
  if (/^x?\d{1,4}x?$/.test(w[i])) return { n:qtyOf(w[i]), len:1 };
  let total = 0, cur = 0, j = i, seen = false;
  if ((w[j] === 'a' || w[j] === 'an') && /^(?:hundred|dozen|thousand)$/.test(w[j + 1] || '')) { cur = 1; j++; }
  for (; j < w.length; j++) {
    const t = w[j];
    if (UNITW[t]) cur += UNITW[t]; else if (TENW[t]) cur += TENW[t];
    else if (t === 'hundred') cur = (cur || 1) * 100; else if (t === 'dozen') cur = (cur || 1) * 12;
    else if (t === 'thousand') { total += (cur || 1) * 1000; cur = 0; }
    else break;
    seen = true;
  }
  return seen ? { n:total + cur, len:j - i } : null;
}
const BAGWORD = /\b(?:bags?|sacks?|binbags?|bin\s+bags?|liners?|black\s+bags?|tonne\s+bags?)\b/;
const MATERIAL = [
  [/\b(?:rubble|plaster|hardcore|debris|concrete|cement|builders?\s+waste|building\s+waste|construction\s+waste|renovation\s+waste|diy\s+waste)\b/, 'rubble-sack'],
  [/\b(?:soil|earth|topsoil|mud|compost|dirt|turf)\b/, 'soil-per-bag'],
  [/\b(?:sand|gravel|aggregate|stones?|pebbles|ballast)\b/, 'sand-per-bag'],
  [/\b(?:garden\s+waste|green\s+waste|garden\s+rubbish|leaves|leaf|grass|hedge|hedges|cuttings|clippings|prunings|branches|twigs|weeds)\b/, 'garden-waste-bag'],
  [/\b(?:clothes|clothing|toys|books|shoes|papers?|linen|junk|stuff|household|general|rubbish|waste|bits|odds)\b/, 'rubbish-bag'],
];
const PIECES = [
  [/\bbricks?\b/, 'brick', 1, 1],
  [/\b(?:plaster\s*boards?|drywall|gypsum)\b/, 'plasterboard', 1, 3],
  [/\bmdf\b|\bchipboard\b|\bplywood\b/, 'mdf-board', 1, 3],
  [/\b(?:laminate|flooring)\b/, 'flooring', 1, 1],
  [/\b(?:planks?|timber|floorboards?|lengths?\s+of\s+wood)\b/, 'timber-plank', 1, 1],
  [/\btiles?\b/, 'tiles', 20, 1],
];
function numify(text){
  const parts = String(text).split(/\s+/), bare = parts.map(x => x.toLowerCase().replace(/[^a-z0-9]/g, '')), out = [];
  for (let i = 0; i < parts.length; i++) {
    const r = numRun(bare, i);
    if (r && r.n > 0 && (r.len > 1 || /^(?:dozen|hundred|thousand)$/.test(bare[i]))) { out.push(String(r.n) + (parts[i + r.len - 1].match(/[^a-z0-9]*$/i) || [''])[0]); i += r.len - 1; }
    else out.push(parts[i]);
  }
  return out.join(' ');
}
const WITH_FEATURE = /\s+with\s+(?:drawers?|storage|mirrors?|doors?|shelves|shelf|wheels|legs|cushions|frame|base)\b[^,+;\n]*/g;
const byId = (index, id) => { const e = index.find(x => x.it.id === id); return e ? e.it : null; };
const SIZE_WORDS = [[/\b(?:super\s*king|emperor)\b/, 'emperor'], [/\b(?:king|queen)\b/, 'king'], [/\bsingle\b/, 'single'], [/\bdouble\b/, 'double']];
const FAMILY = { mattress:{ single:'single-mattress', double:'double-mattress', king:'king-size-mattress', emperor:'emperor-mattress' },
  frame:{ single:'single-bed-frame', double:'double-bed-frame', king:'king-size-bed-frame' }, divan:{ single:'single-divan-base', double:'double-divan-base', king:'king-size-divan-base' } };
const sizeIn = t => { const m = SIZE_WORDS.find(([re]) => re.test(t)); return m ? m[1] : null; };
const familyOf = id => Object.keys(FAMILY).find(f => Object.values(FAMILY[f]).includes(id));
const KILOS = /\b(?:kgs?|kilos?|kilograms?)\b/, AREA = /\b(?:m2|sqm|square|metres?|meters?)\b/;
function materialPart(index, rest, qty){
  const r = ' ' + rest + ' ', kg = KILOS.test(r);
  for (const [re, id, per, sheet] of PIECES) if (re.test(r)) {
    const it = byId(index, id); if (!it) continue;
    let n = qty;
    if (kg) n = Math.ceil(qty / (it.kg || 20));                        // "100 kg of tiles" = 5 lots of 20 kg
    else if (per > 1 && !/\bbox(?:es)?\b|\bbags?\b/.test(r)) n = Math.ceil(qty / per);  // 20 loose tiles ≈ 20 kg
    else if (sheet > 1 && !AREA.test(r)) n = qty * sheet;            // boards and sheets are about 3 m² each
    return { list:[{ it, s:1000 }], closest:false, qty:Math.max(1, n) };
  }
  for (const [re, id] of MATERIAL) if (re.test(r) && (BAGWORD.test(r) || kg)) {
    const it = byId(index, id); if (it) return { list:[{ it, s:1000 }], closest:false, qty:kg ? Math.max(1, Math.ceil(qty / (it.kg || 20))) : qty };
  }
  return null;
}
function searchOne(index, part){
  part = String(part).replace(WITH_FEATURE, '');
  const words = nnorm(part).split(' ').filter(Boolean);
  let qi = -1, run = null;
  for (let i = 0; i < words.length && qi < 0; i++) { const r = numRun(words, i); if (r && r.n > 0) { qi = i; run = r; } }
  if (qi >= 0){
    const rest = words.filter((_, i) => i < qi || i >= qi + run.len).join(' '), n = run.n;
    const m = materialPart(index, rest, n); if (m) return Object.assign(m, { qty: Math.min(9999, m.qty) });
    const whole = searchOne1(index, part);
    if (whole.list.length && whole.list[0].s >= 950 && !whole.closest) return whole;
    const r = searchOne1(index, rest);
    if (r.list.length) return Object.assign(r, { qty: Math.min(9999, n) });
    return whole;
  }
  const m = BAGWORD.test(' ' + words.join(' ') + ' ') && materialPart(index, words.join(' '), 1);
  return m || searchOne1(index, part);
}
function searchOne1(index, part){
  let q = toks(part); if (!q.length) return { list:[], closest:false };
  q = fixToks(index, q);
  let list = rank(index, q);
  if (list.length) return { list, closest:false };
  const known = q.filter(t => index.vocab.has(t) || [...index.vocab].some(v => Math.abs(v.length - t.length) <= 1 && t.length >= 5 && dist(t, v, 1) <= 1));
  if (known.length && known.length < q.length){ list = rank(index, known); if (list.length) return { list, closest:true }; }
  return { list:[], closest:false };
}
const HEAVY = /\b(?:tonnes?|tons?)\b|\b(?:bulk|dumpy|hippo|skip|builders?|builder s|jumbo|fibc)\s*bags?\b/;
const BY_LOAD = /\b(?:tip\s*runs?|tip\s+trips?|end\s+of\s+tenancy|tenancy\s+clear\w*|(?:garden\s+)?sheds?|summer\s*houses?|hot\s*tubs?|jacuzzis?|pianos?|boilers?|greenhouses?|decking|trampolines?|kitchen\s+units?|fitted\s+kitchen)\b/;
const PHOTO_ONLY = /\b(?:tyres?|tires?|asbestos|gas\s+bottles?|gas\s+cylinders?|engine\s+oil|chemicals?|clinical|needles)\b/;
const SERVICE = /\bman\s*(?:and|n|with)?\s*(?:a\s+)?van\b|\b(?:2|two)\s*(?:man|men)\b/;
const HOMEN = { one:1, two:2, three:3, four:4, five:5, six:6 };
function homeOf(q){
  if (/\b(?:studio|bedsit)\b/.test(q)) return 'studio';
  const m = q.match(/\b([1-9]|one|two|three|four|five|six)\s*(?:-\s*bed\b|bed(?:room)?s?\s+(?:flat|apartment|house|home|property|maisonette|clear\w*)|bedroom(?:ed)?s?\b)/);
  if (m) { const n = +m[1] || HOMEN[m[1]]; return n === 1 ? '1bed' : n === 2 ? '2bed' : 'house'; }
  if (/\b(?:house|home|property)\s+clear\w*|\bwhole\s+(?:house|home|flat|property)\b|\b(?:clear\w*|empty\w*)\s+(?:out\s+)?(?:\w+\s+){0,2}(?:house|home)\b/.test(q)) return 'house';
  return null;
}
const HOME_LOADS = { studio:['half-van', 'three-quarter-van'], '1bed':['three-quarter-van', 'full-van'], '2bed':['full-van'], house:['full-van'] };
function search(index, query){
  query = numify(String(query).replace(/(\d),(\d{3})\b/g, '$1$2')).replace(WITH_FEATURE, '');
  const raw = nnorm(query);
  if (raw.replace(/\s/g, '').length < 2) return { results:[], closest:false, idle:true };
  const low = String(query).toLowerCase().replace(/[’']/g, ' ');
  if (HEAVY.test(low)) return { results:[], closest:false, list:null, heavy:true };
  const home = homeOf(low);
  if (home) return { results:HOME_LOADS[home].map(id => byId(index, id)).filter(Boolean), closest:false, list:null, home };
  if (SERVICE.test(low)) return { results:index.filter(e => (e.it.c || []).includes('loads')).map(e => e.it).sort((a, b) => a.v - b.v), closest:false, list:null, service:true };
  if (PHOTO_ONLY.test(low)) return { results:[], closest:false, list:null, photo:true };
  if (BY_LOAD.test(low) && !/,|\band\b|\+/.test(low)) return { results:index.filter(e => (e.it.c || []).includes('loads')).map(e => e.it).sort((a, b) => a.v - b.v), closest:false, list:null, byload:true };
  const rawParts = String(query).toLowerCase().split(/\s*[,+;\n]\s*|\s+(?:and|plus|&|with)\s+/).map(nnorm).filter(Boolean);
  if (raw.replace(/\s/g, '').length === 2){
    const p = raw.replace(/\s/g, '');
    const hits = index.filter(e => e.terms.some(t => t.w > 0.9 && t.toks.some(w => w.startsWith(p)))).map(e => e.it).sort((a, b) => b.o - a.o);
    return { results:hits.slice(0, 18), closest:false };
  }
  let parts = !/[,+;\n&]/.test(String(query)) && index.rawExact.has(raw) ? [raw] : rawParts.length ? rawParts : [raw];
  const counted = p => { const w = nnorm(p).split(' ').filter(Boolean), i = w.findIndex(x => QTY.test(x) && qtyOf(x) > 0); return i >= 0 ? !!materialPart(index, w.filter((_, j) => j !== i).join(' '), qtyOf(w[i])) : BAGWORD.test(' ' + w.join(' ') + ' ') && !!materialPart(index, w.join(' '), 1); };
  if (parts.length === 1 && !counted(parts[0])){
    const q = fixToks(index, toks(parts[0]));
    if (q.length >= 2){
      const whole = rank(index, q);
      if (!whole.length || whole[0].s < 950){
        let seg = segment(index, q);
        if (!seg){ // fall back: cut before each quantity word ("sofa mattress 10 bags")
          const cuts = []; let cur = [];
          q.forEach(t => { if (QTY.test(t) && qtyOf(t) > 0 && cur.length) { cuts.push(cur.join(' ')); cur = [t]; } else cur.push(t); });
          if (cur.length) cuts.push(cur.join(' '));
          for (let k = cuts.length - 1; k > 0; k--) if (cuts[k].split(' ').length === 1 && QTY.test(cuts[k])) { cuts[k - 1] = cuts[k] + ' ' + cuts[k - 1]; cuts.splice(k, 1); }
          if (cuts.length === 1 && cuts[0] !== q.join(' ')) { parts = cuts; }
          if (cuts.length >= 2) seg = cuts.flatMap(c => { const sq = c.split(' '); const sg = segment(index, sq); return sg && sg.length ? sg : [c]; });
        }
        if (seg && seg.length >= 2) parts = seg;
      }
    }
  }
  const seen = new Set(), results = [], tops = []; let closest = false;
  for (const part of parts){
    const r = searchOne(index, part);
    if (r.closest) closest = true;
    if (r.list.length) tops.push({ part, it:r.list[0].it, qty:r.qty || 1 });
    r.list.forEach(x => { if (!seen.has(x.it.id)) { seen.add(x.it.id); results.push(x.it); } });
  }
  const said = sizeIn(raw);
  if (said) tops.forEach(t => { if (sizeIn(nnorm(t.part))) return; const f = familyOf(t.it.id), id = f && FAMILY[f][said]; if (id && id !== t.it.id) { const it = byId(index, id); if (it) t.it = it; } });
  if (tops.some(t => /table/.test(t.it.id) && t.it.id !== 'garden-table' || /\btable\b/.test(nnorm(t.part)) && !/garden|patio/.test(t.part))) tops.forEach(t => { if (/^(?:\S+\s+)?chairs?$/.test(nnorm(t.part)) && t.it.id !== 'dining-chair') { const it = byId(index, 'dining-chair'); if (it) t.it = it; } });
  let list = (parts.length > 1 && tops.length === parts.length) || (parts.length === 1 && tops[0] && tops[0].qty > 1) ? tops.map(t => ({ it:t.it, qty:t.qty })) : null;
  if (list){ const m = new Map(); list.forEach(x => { const o = m.get(x.it.id); if (!o || x.qty > o.qty) m.set(x.it.id, x); }); list = [...m.values()]; if (list.length === 1 && list[0].qty === 1 && parts.length > 1) list = null; }
  if (results.length) return { results, closest, list };
  const grams = s => { const g = new Set(); const t = ' ' + s + ' '; for (let i = 0; i < t.length - 2; i++) g.add(t.slice(i, i + 3)); return g; };
  const qg = grams(toks(raw).join(' '));
  const sim = index.map(e => {
    let b = 0;
    for (const t of e.terms){ if (t.w < 0.9) continue; const tg = grams(t.str); let inter = 0; qg.forEach(g => { if (tg.has(g)) inter++; }); const d = 2 * inter / (qg.size + tg.size); if (d > b) b = d; }
    return { it:e.it, s:b };
  }).filter(r => r.s >= 0.5).sort((a, b) => b.s - a.s).slice(0, 6);
  return { results: sim.map(r => r.it), closest: sim.length > 0 };
}
if (typeof module !== 'undefined') module.exports = { search, buildIndex, toks, dist };

const PRICING = RULES;
const FRIDGES = new Set(['fridge-freezer', 'american-fridge-freezer', 'under-counter-fridge', 'mini-fridge', 'chest-freezer', 'commercial-fridge']);
const CONFIG = Object.assign({}, BMCONF, { sameDayCutoff:RULES.sameDayCutoff }, window.BM_CONFIG || {});
const SECTIONS = [['popular','Popular'], ['loads','By the load'], ['sofas','Sofas and chairs'], ['beds','Beds'], ['furniture','Furniture'], ['kitchen','Kitchen and laundry'], ['electronics','Electronics'], ['garden','Garden'], ['diy','DIY and bathroom'], ['bags','Bags and bins'], ['more','Everything else']];
const hr = h => h === 12 ? '12pm' : h > 12 ? (h - 12) + 'pm' : h + 'am';
const span = s => { const a = hr(s), b = hr(s + 2); return (a.slice(-2) === b.slice(-2) ? a.slice(0, -2) : a) + '–' + b; };
const WIN = RULES.windows.concat(RULES.eveningOn ? [RULES.eveningWindow] : []);
const SLOTS = [{ id:'anytime', t:'Anytime', h:`${hr(WIN[0])}–${hr(RULES.windows[RULES.windows.length - 1] + 2)}, we text first` }]
  .concat(WIN.map(s => ({ id:'w' + s, s, t:span(s), h:s >= 18 ? 'Evening' : s >= 12 ? 'Afternoon' : 'Morning' })));
const isEvening = id => { const x = SLOTS.find(s => s.id === id); return !!x && x.s >= 18; };
const SLOT_IC = { anytime:'clock-01' };
const WHERE = [['outside', 'Outside'], [0, 'Ground'], [1, '1st'], [2, '2nd'], [3, '3rd'], [4, '4th'], [5, '5th+']];
const BYID = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const QTY_IDS = ['rubbish-bag', 'flattened-box', 'garden-waste-bag', 'rubble-sack', 'soil-per-bag', 'sand-per-bag', 'brick', 'tiles'];
const PLURAL = { 'rubbish-bag':'Rubbish bags', 'flattened-box':'Flattened boxes', 'garden-waste-bag':'Garden bags', 'rubble-sack':'Rubble sacks', 'soil-per-bag':'Soil sacks', 'sand-per-bag':'Sand sacks', 'brick':'Bricks', 'tiles':'Tiles' };
const QTY_PICKS = { 'brick':[10, 25, 50, 100, 200], 'flattened-box':[5, 10, 20, 30, 50], 'tiles':[1, 2, 5, 10, 20] };
const picksFor = id => QTY_PICKS[id] || [1, 5, 10, 15, 20];
const POPULAR = ['g-sofa', 'g-mattress', 'g-bed-frame', 'rubbish-bag', 'washing-machine', 'g-fridge', 'g-wardrobe', 'chest-of-drawers', 'armchair', 'g-desk', 'flattened-box', 'tv'];
const PRESETS = {
  rubbish:{ t:'Rubbish and bags', ids:['rubbish-bag', 'quarter-van', 'half-van', 'flattened-box', 'g-bin', 'garden-waste-bag', 'rubble-sack', 'carpet-or-rug'] },
  sofa:{ t:'Sofas and chairs', ids:['3-seater-sofa', '2-seater-sofa', 'corner-sofa', 'sofa-bed', 'armchair', 'large-corner-sofa', 'footstool', 'g-table'] },
  mattress:{ t:'Mattresses and beds', ids:['double-mattress', 'single-mattress', 'king-size-mattress', 'emperor-mattress', 'g-bed-frame', 'g-divan', 'mattress-topper', 'g-wardrobe'] },
  furniture:{ t:'Furniture', ids:['g-wardrobe', 'chest-of-drawers', 'g-bed-frame', 'g-sofa', 'g-table', 'g-desk', 'g-bookcase', 'sideboard', 'dining-chair', 'dressing-table', 'tv-stand', 'office-chair'] },
  appliance:{ t:'Appliances', ids:['fridge-freezer', 'washing-machine', 'american-fridge-freezer', 'tumble-dryer', 'dishwasher', 'g-cooker', 'tv', 'under-counter-fridge', 'chest-freezer', 'microwave', 'mini-fridge', 'g-radiator'] },
  clearance:{ t:'Clearances', ids:['house', 'quarter-van', 'half-van', 'three-quarter-van', 'full-van'] },
  garden:{ t:'Garden', ids:['garden-waste-bag', 'quarter-van', 'half-van', 'fence-panel', 'g-table', 'garden-chair', 'g-bbq', 'lawnmower', 'g-pot', 'soil-per-bag', 'concrete-slab-or-post', 'parasol'] },
  loads:{ t:'By the load', ids:['quarter-van', 'half-van', 'three-quarter-van', 'full-van', 'house'] }
};
const TOWNS = COVERAGE.towns;
const HOME_TXT = { studio:'A studio or 1-bed flat is usually about a ¾ load.', '1bed':'A 1-bed flat is about a ¾ load, or a full load with the kitchen.', '2bed':'A 2-bed flat or small house is usually a full load or more. Send photos for a fixed price.', house:`A 3-bed house clearance is from ${'£' + RULES.houseClearanceFrom}. Send photos and we’ll fix the price within the hour.` };
const GBYID = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const IN_GROUP = {}; GROUPS.forEach(g => g.opts.forEach(([id, lab]) => { IN_GROUP[id] = { g, lab }; }));
const LOAD_IDS = ITEMS.filter(i => i.c.includes('loads')).map(i => i.id);
const INDEX = buildIndex(ITEMS);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phoneMQ = matchMedia('(max-width:960px)');
const S = { step:'pick', q:'', basket:{}, order:[], fresh:null, bump:null, where:null, lift:false, apart:{}, out:{}, asLoad:false, plan:null, fold:false, bfold:false, apartAll:false, stale:'', pc:'', addr:'', date:null, slot:null, name:'', phone:'', email:'', emailOpen:false, notes:'', noteOpen:false, photos:[], ref:'', area:null, areaTier:'core', listKey:'', listAdded:false, lastList:null, hp:'',
  qtext:'', qphotos:[], qref:'', qsent:'' };

let ROOT = null, LAYER = null, EMBED = false;
const $ = s => (ROOT && ROOT.querySelector(s)) || (LAYER && LAYER.querySelector(s)) || null;
const $$ = s => [...(ROOT ? ROOT.querySelectorAll(s) : []), ...(LAYER ? LAYER.querySelectorAll(s) : [])];
const elId = id => $('#' + id);
const mine = el => !!el && ((ROOT && ROOT.contains(el)) || (LAYER && LAYER.contains(el)));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gbp = n => { const v = Math.round(n * 100) / 100; return '£' + v.toLocaleString('en-GB', { minimumFractionDigits:Number.isInteger(v) ? 0 : 2, maximumFractionDigits:2 }); };
const nb = s => String(s).replace(/-/g, '‑');
const ic = (k, cls = 'ic', px) => ICONS[k] ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"${px ? ` style="width:${px}px;height:${px}px"` : ''}>${ICONS[k]}</svg>` : '';

const inc = n => n * (1 + PRICING.vat);
const isInside = () => S.where !== null && S.where !== 'outside';
const extraFloors = () => isInside() && !S.lift ? Math.max(0, S.where - PRICING.freeFloors) : 0;
const isSunday = ymd => !!ymd && new Date(ymd + 'T12:00:00Z').getUTCDay() === 0;
const canApart = it => it.d != null && it.d > 0;
const isLoad = it => it.c.includes('loads');
const carry = it => (it.i || 0) + (extraFloors() ? (it.st || 0) : 0);
const isOut = it => S.where === 'outside' || !!it.oo || !!S.out[it.id];
const OWN = new Set([...FRIDGES, 'single-mattress', 'double-mattress', 'king-size-mattress', 'emperor-mattress', '2-seater-sofa', '3-seater-sofa', 'corner-sofa', 'large-corner-sofa', 'sofa-bed', 'armchair',
  'car-battery', 'fluorescent-tube', 'paint', 'adhesives-sealants', 'tv', 'monitor', 'pool-table']);
const LOADS = LOAD_IDS.map(id => BYID[id]).sort((a, b) => a.v - b.v), FULL = LOADS[LOADS.length - 1];
const room = it => isLoad(it) || it.u ? it.v : Math.max(it.v, (it.b || 0) / 100);
function cost(lines){
  const up = extraFloors();
  let items = 0, insideAdd = 0, apartAdd = 0, loadFloor = 0, perFloor = 0, inRoom = 0;
  for (const l of lines) {
    const st = l.it.st || 0;
    items += l.q * l.it.p;
    if (l.inside) { insideAdd += l.q * (l.it.i || 0); if (isLoad(l.it)) loadFloor += l.q * st; else { perFloor += l.q * st; inRoom += l.q * room(l.it); } }
    if (l.apart) apartAdd += l.q * l.it.d;
  }
  const stairsAdd = up ? Math.round(inc(up * (loadFloor + Math.min(perFloor, PRICING.stairsCap * Math.max(1, inRoom / 0.25))))) / (1 + PRICING.vat) : 0;
  return { items, insideAdd, apartAdd, stairsAdd, up, sub:items + insideAdd + apartAdd + stairsAdd, allOut:S.where !== null && lines.every(l => !l.inside) };
}
function settle(P){
  const sunday = isSunday(S.date) ? PRICING.sunday : 0, evening = isEvening(S.slot) ? PRICING.evening : 0;
  const off = P.allOut && S.slot === 'anytime' ? P.sub * PRICING.flexOff : 0;
  const goods = inc(P.sub - off), floored = Math.max(goods, PRICING.minimum), total = floored + inc(sunday + evening);
  return Object.assign({}, P, { sunday, evening, off, goods, minTop:floored - goods, total, vat:PRICING.vat ? total / (1 + PRICING.vat) * PRICING.vat : 0 });
}
function asLoad(lines){
  const go = lines.filter(l => !OWN.has(l.it.id)), own = lines.filter(l => OWN.has(l.it.id));
  if (!go.length) return null;
  const unit = l => ({ l, r:room(l.it), w:isLoad(l.it) ? l.it.cap : (l.it.kg || 0), c:l.it.p + (l.inside ? (l.it.i || 0) + (l.apart ? l.it.d : 0) : 0) });
  const dens = u => u.c / Math.max(1e-6, u.r);
  const ways = [(a, b) => dens(b) - dens(a), (a, b) => b.r - a.r || dens(b) - dens(a)];
  const insAll = go.filter(l => l.inside).map(unit), outsAll = go.filter(l => !l.inside).map(unit);
  const sets = us => { const need = us.reduce((t, u) => t + u.l.q * u.r, 0), out = [[]]; if (!need) return out;
    for (let k = Math.max(0, Math.floor(need) - 1); k <= Math.min(12, Math.ceil(need)); k++) [null, ...LOADS.slice(0, -1)].forEach(L => { const v = Array(k).fill(FULL).concat(L ? [L] : []); if (v.length) out.push(v); });
    return out; };
  const pack = (vans, us, left) => vans.forEach(v => { for (const u of us) { const n0 = left.get(u); if (!n0) continue;
    const n = Math.min(n0, u.r > 0 ? Math.floor((v.space + 1e-9) / u.r) : n0, u.w > 0 ? Math.floor((v.kg + 1e-9) / u.w) : n0);
    if (n > 0) { left.set(u, n0 - n); v.space -= n * u.r; v.kg -= n * u.w; v.n += n; if (u.l.inside) v.inside = true; if (u.l.apart) v.apart = true; v.got.set(u.l.it.id, (v.got.get(u.l.it.id) || 0) + n); } } });
  let best = null;
  const van = L => ({ L, space:L.v, kg:L.cap, n:0, inside:false, apart:false, got:new Map() });
  const plans = [];
  for (const way of ways) {
    const ins = [...insAll].sort((a, b) => (b.l.apart - a.l.apart) || way(a, b)), outs = [...outsAll].sort(way), all = [...insAll, ...outsAll].sort(way);
    for (const a of sets(ins)) for (const b of sets(outs)) if (a.length || b.length) plans.push(() => { const inV = a.map(van), outV = b.map(van), left = new Map(all.map(u => [u, u.l.q]));
      pack(inV, ins, left); pack(inV, outs, left); pack(outV, outs, left); return [inV.concat(outV), left]; });
    if (ins.length && outs.length) for (const a of sets(all)) if (a.length) plans.push(() => { const V = a.map(van), left = new Map(all.map(u => [u, u.l.q])); pack(V, all, left); return [V, left]; });
  }
  const units = [...insAll, ...outsAll], elId = new Map(units.map(u => [u.l.it.id, u]));
  if (S.plan) plans.push(() => { const left = new Map(units.map(u => [u, u.l.q])), V = [];
    S.plan.forEach(p => { const L = BYID[p.L]; if (!L) return; const v = van(L);
      Object.entries(p.got).forEach(([id, n]) => { const u = elId.get(id), m = u ? Math.min(n, left.get(u)) : 0;
        if (m > 0) { left.set(u, left.get(u) - m); v.n += m; if (u.l.inside) v.inside = true; if (u.l.apart) v.apart = true; v.got.set(id, (v.got.get(id) || 0) + m); } });
      V.push(v); });
    return [V, left]; });
  for (const plan of plans) {
    const [V, left] = plan(), vans = V.filter(v => v.n);
    if (!vans.length || (vans.length === 1 && vans[0].got.size === 1 && vans[0].got.get(vans[0].L.id) === 1)) continue;
    const loose = units.filter(u => left.get(u)).map(u => Object.assign({}, u.l, { q:left.get(u) }));
    const P = settle(cost([...vans.map(v => ({ it:v.L, q:1, inside:v.inside, apart:v.inside && v.apart })), ...own, ...loose]));
    if (!best || P.total < best.total - 0.004) {
      const packed = {}; vans.forEach(v => v.got.forEach((n, id) => { packed[id] = (packed[id] || 0) + n; }));
      best = Object.assign(P, { vans:vans.map(v => v.L), packed, n:Object.entries(packed).reduce((t, [id, n]) => t + (isLoad(BYID[id]) ? 0 : n), 0),
        plan:vans.map(v => ({ L:v.L.id, got:Object.fromEntries(v.got) })) });
    }
  }
  return best;
}
function vansName(vans){
  const full = vans.filter(v => v === FULL).length, rest = vans.filter(v => v !== FULL);
  return [full > 1 ? full + ' full loads' : full ? 'Full load' : '', ...rest.map(v => v.n)].filter(Boolean).join(' + ');
}
function quote(){
  const lines = [], ooInside = [];
  let count = 0;
  for (const it of ITEMS) {
    const q = S.basket[it.id] || 0; if (!q) continue;
    const inside = S.where !== null && !isOut(it), apart = inside && canApart(it) && !!S.apart[it.id];
    if (!isLoad(it)) count += q;
    if (it.oo && isInside()) ooInside.push(it);
    lines.push({ it, q, inside, apart });
  }
  const priced = lines.filter(l => l.inside && !l.it.oo && carry(l.it) > 0);
  if (extraFloors() && !priced.length && lines.some(l => isOut(l.it) && !l.it.oo)) lines.forEach(l => { if (!(carry(l.it) > 0)) l.inside = false; });
  const at = id => S.order.indexOf(id);
  lines.sort((a, b) => at(b.it.id) - at(a.it.id));
  const any = lines.length > 0;
  const plain = settle(cost(lines)), alt = any ? asLoad(lines) : null;
  const load = any && S.asLoad && alt && alt.total < plain.total - 0.5 ? alt : null;
  const P = load || plain;
  lines.forEach(l => { l.inLoad = load ? Math.min(l.q, load.packed[l.it.id] || 0) : 0; });
  if (load) load.name = vansName(load.vans);
  return Object.assign({}, P, any ? {} : { total:0, vat:0, goods:0, minTop:0, off:0 }, { lines, any, count, ooInside, load, alt, plain,
    space:lines.reduce((t, l) => t + l.q * room(l.it), 0), hasLoad:lines.some(l => isLoad(l.it)) });
}
function breakdown(Q){
  const R = n => Math.round(n * 100) / 100, r = [], goods = R(Q.goods);
  const rows = [['Items', Q.items], ['Carrying from inside', Q.insideAdd], ['Taking apart', Q.apartAdd], [`Stairs, ${floorName(S.where).toLowerCase()} without a lift`, Q.stairsAdd]]
    .filter(([a, v], k) => !k || v > 0.004).map(([a, v]) => [a, R(inc(v))]);
  if (!Q.off) { const pre = rows.reduce((t, x) => t + x[1], 0); rows[rows.length - 1][1] = R(rows[rows.length - 1][1] + goods - pre); }
  const pre = rows.reduce((t, x) => t + x[1], 0);
  rows.forEach(([a, v], k) => r.push([a, (k ? '+' : '') + gbp(v)]));
  if (Q.off) r.push(['10% off: ready at the door, any time', '−' + gbp(R(pre - goods))]);
  if (Q.minTop > 0.004) r.push([`Up to the ${gbp(PRICING.minimum)} minimum`, '+' + gbp(R(PRICING.minimum - goods))]);
  if (Q.sunday) r.push(['Sunday collection', '+' + gbp(inc(Q.sunday))]);
  if (Q.evening) r.push(['Evening window', '+' + gbp(inc(Q.evening))]);
  return r;
}
function quoteIf(change){
  const keep = {}; Object.keys(change).forEach(k => { keep[k] = S[k]; }); Object.assign(S, change);
  const Q = quote(); Object.assign(S, keep); return Q;
}
const vs = (a, b) => (Math.round(quoteIf(a).total * 100) - Math.round(quoteIf(b).total * 100)) / 100;
const costOf = adds => { const b = Object.assign({}, S.basket); Object.entries(adds).forEach(([id, n]) => { b[id] = (b[id] || 0) + n; }); return Math.max(0, quoteIf({ basket:b }).goods - quote().goods); };
function loadOffer(Q){
  if (!Q.any || S.asLoad || !Q.alt || S.step === 'done') return null;
  const save = Math.round((Q.total - Q.alt.total) * 100) / 100;
  return save >= 20 && save >= (Q.total - inc(Q.sunday + Q.evening)) * 0.1 ? { name:vansName(Q.alt.vans), total:Q.alt.total, save } : null;
}
function switchLoad(){
  const Q = quote(), c = loadOffer(Q); if (!c) return;
  S.asLoad = true; S.why = 'as ' + (/^\d/.test(c.name) ? '' : 'a ') + lc1(c.name); syncTiles(); refreshVan(0); if (S.step === 'where') redrawWhere(); dip();
  if (phoneMQ.matches && !host().innerHTML) toast(`Priced as ${/^\d/.test(c.name) ? '' : 'a '}${lc1(c.name)}`, 'Undo', undoLoad);
  else setTimeout(() => { const u = $(host().innerHTML ? '#sheetHost .undo' : '#vanpane .undo'); if (u) u.focus({ preventScroll:true }); }, 30);
}
function undoLoad(){
  if (!S.asLoad) return;
  S.asLoad = false; S.why = 'item by item'; syncTiles(); refreshVan(0); if (S.step === 'where') redrawWhere();
  $$('.toast').forEach(t => t.remove());
  setTimeout(() => { const w = $(host().innerHTML ? '#sheetHost .swap' : phoneMQ.matches ? '#dswap .swap' : '#vanpane .swap'); if (w) w.focus({ preventScroll:true }); }, 30);
}
function switchHTML(Q){
  const c = loadOffer(Q); if (!c) return '';
  return `<button class="swap" data-act="switch-load"><span><b>Save ${gbp(c.save)}</b> · ${esc(c.name)} ${gbp(c.total)}</span><em>Switch</em></button>`;
}
const priceTxt = Q => (Q.any || S.step === 'done') ? gbp(Q.total) : 'From ' + gbp(PRICING.minimum);
const VATTXT = PRICING.vat ? 'incl. VAT' : 'no VAT to add';
const asName = n => (/^\d/.test(n) ? '' : 'a ') + n.charAt(0).toLowerCase() + n.slice(1);
const itemsTxt = Q => Q.count ? `${Q.count} item${Q.count > 1 ? 's' : ''}${Q.load ? ' · as ' + asName(Q.load.name) : ''}` : Q.load ? 'As ' + asName(Q.load.name) : '';
const unitPrice = it => gbp(inc(it.p)) + (it.u ? ' ' + it.u : '');
const unitShort = it => gbp(inc(it.p)) + (it.u ? ' ' + it.u.split(',')[0] : '');
const floorName = w => w === 'outside' ? 'Outside' : w === 0 ? 'Ground floor' : w === 5 ? '5th floor or higher' : (WHERE.find(x => x[0] === w) || [0, ''])[1] + ' floor';
const known = () => S.where !== null && !!S.slot;
function subTxt(Q){
  if (S.step === 'done') return 'Booked' + (S.ref ? ' · ' + S.ref : '') + ' · ' + VATTXT;
  if (!Q.any) return 'The price you see is the price you pay';
  return [itemsTxt(Q), Q.space > 1 && !Q.load ? 'more than a full load' : '', VATTXT].filter(Boolean).join(' · ');
}
const fixTxt = Q => !Q.any || S.step === 'done' ? '' : known() ? `<span class="fx ok">${ic('tick-02')}Fixed</span>` : '<span class="fx">so far</span>';
const footTxt = Q => !Q.any && S.step === 'pick' ? 'Tap what’s going, or send photos and we text you a fixed price.' : S.step === 'book' ? `Pay ${gbp(Q.total)} when it’s gone. Extras priced before we load.` : known() ? 'Fixed for what you list. Pay when it’s gone.' : S.step === 'pick' ? 'Carried from inside. Stairs and the day are priced next.' : 'Pick where and when to fix the price.';
function floorTxt(){
  if (S.where === null) return '';
  if (S.where === 'outside' || S.where <= PRICING.freeFloors) return floorName(S.where);
  return `${floorName(S.where)}, ${S.lift ? 'lift' : 'no lift'}`;
}
const outsideNames = () => quote().lines.filter(l => isInside() && !l.inside && !isLoad(l.it)).map(l => (l.q > 1 ? l.q + ' × ' : '') + l.it.n.toLowerCase()).join(', ');
const whenTxt = long => { const slot = SLOTS.find(x => x.id === S.slot); return S.date ? fmt(S.date, long ? { weekday:'short', day:'numeric', month:'short' } : { weekday:'short', day:'numeric' }) + (slot ? ', ' + slot.t.toLowerCase() : '') : ''; };
const lc1 = t => t ? t.charAt(0).toLowerCase() + t.slice(1) : t;
function loadLine(Q){
  if (!Q.load) return '';
  const own = Q.lines.filter(l => l.inLoad < l.q).map(l => { const n = l.q - l.inLoad; return (n > 1 ? n + ' × ' : '') + l.it.n.toLowerCase(); });
  return `Priced as ${asName(Q.load.name)}${own.length ? `, plus ${own.join(', ')} at ${own.length > 1 ? 'their' : 'its'} own price` : ''}.`;
}

function ukNow(){
  if (CONFIG.now) return CONFIG.now;
  const f = new Intl.DateTimeFormat('en-GB', { timeZone:'Europe/London', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', hourCycle:'h23' });
  const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, x.value]));
  return { ymd:`${p.year}-${p.month}-${p.day}`, hour:(+p.hour) % 24 };
}
const addDays = (ymd, n) => { const d = new Date(ymd + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const fmt = (ymd, o) => new Date(ymd + 'T12:00:00Z').toLocaleDateString('en-GB', Object.assign({ timeZone:'UTC' }, o));
const inRange = ymd => !!ymd && days().includes(ymd);
function slotOpen(id, ymd){
  const now = ukNow(); if (ymd && !inRange(ymd)) return false;
  if (ymd && !RULES.sundays && isSunday(ymd)) return false;
  if (ymd !== now.ymd) return true; if (now.hour >= CONFIG.sameDayCutoff) return false;
  const x = SLOTS.find(s => s.id === id); return !x || !x.s || x.s >= now.hour + RULES.leadHours;
}
const dayOpen = ymd => inRange(ymd) && SLOTS.some(s => slotOpen(s.id, ymd));
const days = () => { const t = ukNow().ymd; return Array.from({ length:RULES.daysAhead }, (_, i) => addDays(t, i)); };

/* ---------- the truck: a meter of the space the things take ----------
   B.M's white caged tipper truck, side on: cab on the left, a steel-mesh cage on a tipper bed.
   The cage fills from the left (.vused); its posts mark ¼, ½ and ¾ of a load. */
const VX = 96, VW = 250;
function vanSVG(id){
  const mesh = [];
  for (let x = VX + VW / 16; x < VX + VW - 1; x += VW / 16) if (Math.abs(((x - VX) / VW * 4) % 1) > 0.01) mesh.push(`<line class="vmesh" x1="${x}" x2="${x}" y1="20" y2="104"/>`);
  for (const y of [38, 60, 82]) mesh.push(`<line class="vmesh" x1="${VX}" x2="${VX + VW}" y1="${y}" y2="${y}"/>`);
  return `<svg class="bigvan" viewBox="0 0 360 168" aria-hidden="true">
    <defs>
    <clipPath id="bm${id}c"><rect x="96" y="16" width="250" height="116" rx="3"/></clipPath></defs>
    <path class="vroad" d="M6 155H354"/>
    <g class="vbody">
      <g clip-path="url(#bm${id}c)"><rect class="vbg" x="96" y="16" width="250" height="116"/><rect class="vused" x="96" y="16" width="0" height="116"/>
        ${mesh.join('')}</g>
      <g class="vline" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
        <rect x="96" y="16" width="250" height="116" rx="3"/>
        ${[0.25, 0.5, 0.75].map(t => `<path d="M${VX + VW * t} 16V104"/>`).join('')}
        <path d="M96 104H346"/><path d="M92 132H346"/><circle cx="338" cy="140" r="3"/>
        <path d="M92 46H62c-5 0-9 2-11 6L30 86c-2 4-3 8-3 12v26c0 5 4 9 9 9h56z"/>
        <path d="M84 56H64c-3 0-5 1-7 4L44 82c-1.5 2.5.3 5 3 5h37z"/><path d="M34 112h12"/></g>
      <rect class="vlight" x="27" y="104" width="7" height="5" rx="2"/>
      <g class="vwheel" stroke-width="2.4"><circle cx="64" cy="138" r="15"/><circle cx="300" cy="138" r="15"/></g>
      <g class="vhub"><circle cx="64" cy="138" r="5"/><circle cx="300" cy="138" r="5"/></g>
    </g></svg>`;
}
const vanBlock = (id, cls) => `<div class="vanwrap ${cls || ''}" id="${id}" data-keep>${vanSVG(id)}</div>`;
const VSTATE = {};
const spring = t => { const c1 = 1.3, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function setMeter(id, u, animate){
  const w = elId(id); if (!w) return;
  const ru = w.querySelector('.vused'), from = (VSTATE[id] || { u:0 }).u;
  VSTATE[id] = { u };
  const put = a => ru.setAttribute('width', Math.max(0, VW * a));
  if (!animate || reduce || document.hidden) return put(u);
  const t0 = performance.now(), D = 420;
  const tick = now => { const k = Math.min(1, Math.max(0, (now - t0) / D)); put(from + (u - from) * spring(k)); if (k < 1 && w.isConnected) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  setTimeout(() => { if (w.isConnected && VSTATE[id].u === u) put(u); }, D + 80);
}
function paintMeter(id, Q){ const prev = (VSTATE[id] || { u:0 }).u; setMeter(id, prev, false); setMeter(id, Math.min(1, Q.space), true); }
function dip(){ if (reduce) return; $$('.vanwrap').forEach(w => { w.classList.remove('dip'); void w.offsetWidth; w.classList.add('dip'); }); }
function morph(from, to){
  if (from.nodeType !== to.nodeType || from.nodeName !== to.nodeName) { from.replaceWith(to.cloneNode(true)); return; }
  if (from.nodeType === 3) { if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue; return; }
  if (from.nodeType !== 1) return;
  if (from.hasAttribute('data-keep') && from.id && from.id === to.id) return;
  for (const a of [...from.attributes]) if (!to.hasAttribute(a.name)) from.removeAttribute(a.name);
  for (const a of [...to.attributes]) if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value);
  if (from.tagName === 'INPUT') from.checked = to.hasAttribute('checked');
  const fc = [...from.childNodes], tc = [...to.childNodes];
  for (let i = 0; i < Math.max(fc.length, tc.length); i++) { if (i >= fc.length) from.appendChild(tc[i].cloneNode(true)); else if (i >= tc.length) fc[i].remove(); else morph(fc[i], tc[i]); }
}
function patch(el, html){
  if (!el) return; const t = document.createElement('div'); t.innerHTML = html;
  const fc = [...el.childNodes], tc = [...t.childNodes];
  for (let i = 0; i < Math.max(fc.length, tc.length); i++) { if (i >= fc.length) el.appendChild(tc[i].cloneNode(true)); else if (i >= tc.length) fc[i].remove(); else morph(fc[i], tc[i]); }
}
const CUR = {}, TO = {};
function countTo(el, key, to, text){
  if (!el) return;
  if (to == null || reduce || CUR[key] == null) { el.textContent = text; CUR[key] = to; TO[key] = to; return; }
  const from = CUR[key]; TO[key] = to;
  if (Math.abs(to - from) < 0.005) { el.textContent = text; CUR[key] = to; return; }
  const whole = Math.abs(Math.round(to * 100) / 100 - Math.round(to)) < 0.005, t0 = performance.now(), D = 300;
  const tick = now => { if (TO[key] !== to) return; const k = Math.min(1, Math.max(0, (now - t0) / D)), e = 1 - Math.pow(1 - k, 3); CUR[key] = from + (to - from) * e; el.textContent = gbp(whole ? Math.round(CUR[key]) : CUR[key]); if (k < 1) requestAnimationFrame(tick); else { CUR[key] = to; el.textContent = text; } };
  requestAnimationFrame(tick);
  setTimeout(() => { if (TO[key] === to) { CUR[key] = to; el.textContent = text; } }, D + 80);
}
function flashSub(k, diff, why){
  const el = elId('vs-' + k); if (!el) return;
  clearTimeout(el._t);
  if (!diff || reduce) return;
  el.innerHTML = `<span class="why ${diff < 0 ? 'down' : 'up'}">${signed(diff)}${why ? ' · ' + esc(why) : ''}</span>`;
  el._t = setTimeout(() => { if (el.isConnected) el.textContent = subTxt(quote()); }, 1600);
}
function animateHead(k, Q, prev, why){
  const el = elId('pp-' + k); if (!el) return;
  countTo(el, k, Q.any || S.step === 'done' ? Q.total : null, priceTxt(Q));
  if (!prev || !prev.any || !Q.any) return;
  flashSub(k, Math.round((Q.total - prev.total) * 100) / 100, why);
}
function fly(fromEl, Q){
  if (reduce || !fromEl) return 0;
  const wrap = elId(phoneMQ.matches ? 'vdock' : 'vpane'), svg = wrap && wrap.querySelector('svg'); if (!svg) return 0;
  const a = fromEl.getBoundingClientRect(), t = svg.getBoundingClientRect();
  if (!a.width || !t.width || t.bottom < 0 || t.top > innerHeight) return 0;
  const k = Math.min(t.width / 360, t.height / 168), ox = t.left + (t.width - 360 * k) / 2, oy = t.top + (t.height - 168 * k) / 2, u = Math.min(1, Q.space);
  const tx = ox + (VX + Math.max(14, VW * u - 16)) * k, ty = oy + 76 * k;
  const c = fromEl.cloneNode(true); c.classList.add('fly'); c.removeAttribute('style');
  Object.assign(c.style, { left:a.left + 'px', top:a.top + 'px', width:a.width + 'px', height:a.height + 'px' });
  LAYER.appendChild(c);
  const dx = tx - (a.left + a.width / 2), dy = ty - (a.top + a.height / 2), end = Math.max(0.3, Math.min(0.6, 30 * k / a.width)), D = 400;
  c.animate([{ transform:'translate(0,0) scale(1)', opacity:1 }, { transform:`translate(${dx * .5}px,${dy * .5 - 80}px) scale(${(1 + end) / 2})`, opacity:1, offset:.5 },
    { transform:`translate(${dx}px,${dy}px) scale(${end})`, opacity:1, offset:.9 }, { transform:`translate(${dx}px,${dy + 8}px) scale(${end * .8})`, opacity:0 }],
    { duration:D, easing:'cubic-bezier(.45,.05,.55,.95)' }).finished.then(() => c.remove(), () => c.remove());
  setTimeout(dip, D - 40);
  return D - 60;
}

function entries(cat){
  const out = [];
  GROUPS.forEach(g => { if (g.c.includes(cat)) out.push({ kind:'g', g }); });
  ITEMS.forEach(it => { if (!IN_GROUP[it.id] && it.c.includes(cat)) out.push({ kind:'i', it }); });
  if (cat === 'loads') return out.sort((a, b) => a.it.v - b.it.v);
  return out.sort((a, b) => (b.g ? b.g.o : b.it.o) - (a.g ? a.g.o : a.it.o));
}
const entryOf = k => k === 'house' ? { kind:'h' } : k.startsWith('g-') ? { kind:'g', g:GBYID[k] } : { kind:'i', it:BYID[k] };
function popular(){ return POPULAR.map(entryOf).filter(e => e.kind === 'h' || e.g || e.it); }
const presetList = () => S.preset && PRESETS[S.preset] ? PRESETS[S.preset].ids.map(entryOf).filter(e => e.kind === 'h' || e.g || e.it) : [];
function groupQty(g){ return g.opts.reduce((n, [id]) => n + (S.basket[id] || 0), 0); }
const FROM_SKIP = new Set(['mattress-topper']);
const groupFrom = g => Math.min(...g.opts.filter(([id]) => !FROM_SKIP.has(id)).map(([id]) => BYID[id].p));
let TQ = null;   // the quote the tiles are drawn from, so 130 tiles share one sum
function tilePrice(k){
  const Q = TQ || quote(), inL = id => !!S.basket[id] && !!Q.load && (Q.load.packed[id] || 0) > 0, inName = () => Q.load.vans.length > 1 ? 'the loads' : Q.load.name;
  if (k.startsWith('g-')) { const g = GBYID[k], q = groupQty(g); if (!q) return 'from ' + gbp(inc(groupFrom(g)));
    if (g.opts.some(([id]) => inL(id))) return (q > 1 ? q + ' · ' : '') + 'In ' + inName();
    return (q > 1 ? q + ' · ' : '') + gbp(inc(g.opts.reduce((t, [id]) => t + (S.basket[id] || 0) * BYID[id].p, 0))); }
  const it = BYID[k], q = S.basket[k] || 0; if (!it || isLoad(it)) return '';
  if (inL(k)) return (q > 1 ? q + ' · ' : '') + 'In ' + inName();
  return q > 1 ? `${q} · ${gbp(inc(q * it.p))}` : unitShort(it);
}
const badgeHTML = (q, act, name) => `<span class="tbadge" aria-hidden="true">${q || ''}</span><button class="tminus" data-act="${act}" aria-label="Remove one ${esc(name)}"><span>${ic('minus-sign')}</span></button>`;
const houseTile = () => `<div class="tile load house" data-tile="house"><button class="add" data-act="photo" data-what="House clearance" aria-haspopup="dialog" aria-label="House clearance, from ${gbp(RULES.houseClearanceFrom)}, get a fixed price from photos">${ic('home-01')}<span class="tn">House clearance</span><span class="tp">from ${gbp(RULES.houseClearanceFrom)}</span><span class="tsub">3-bed house · price from photos</span></button></div>`;
function tileHTML(e){
  if (e.kind === 'h') return houseTile();
  if (e.kind === 'g') { const g = e.g, q = groupQty(g);
    return `<div class="tile${q ? ' on' : ''}" data-tile="${g.id}"><button class="add" data-act="group" aria-haspopup="dialog" aria-label="${esc(g.n)}, from ${gbp(inc(groupFrom(g)))}, choose a size">${ic(g.ic)}<span class="tn">${esc(g.n)}</span><span class="tpr">${tilePrice(g.id)}</span></button>${badgeHTML(q, 'gminus', g.n.toLowerCase())}</div>`; }
  const it = e.it, q = S.basket[it.id] || 0;
  if (it.c.includes('loads')) return `<div class="tile load${q ? ' on' : ''}" data-tile="${it.id}"><button class="add" data-act="inc" aria-pressed="${q > 0}" aria-label="Book ${esc(it.n)}, ${gbp(inc(it.p))}. ${esc(it.spec || '')}">${miniVan(it.v)}<span class="tn">${esc(it.n)}</span><span class="tp">${gbp(inc(it.p))}</span><span class="tsub">${esc(it.spec || '')}</span></button><span class="tbadge tcheck" aria-hidden="true">${ic('tick-02')}</span></div>`;
  const qty = QTY_IDS.includes(it.id), name = qty ? (PLURAL[it.id] || it.n) : it.n;
  return `<div class="tile${q ? ' on' : ''}" data-tile="${it.id}"><button class="add" data-act="${qty ? 'qty' : 'inc'}"${qty ? ' aria-haspopup="dialog"' : ''} aria-label="Add ${esc(name.toLowerCase())}, ${unitPrice(it)}">${ic(it.ic)}<span class="tn">${esc(nb(name))}</span><span class="tpr">${esc(tilePrice(it.id))}</span></button>${badgeHTML(q, 'dec', it.n.toLowerCase())}</div>`;
}
function miniVanInner(f){
  return `<rect x="22.5" y="4.5" width="40" height="19" rx="1.5" style="fill:var(--bg2)"/><rect x="22.5" y="4.5" width="${40 * Math.min(1, f)}" height="19" rx="1.5" style="fill:var(--grad)"/><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="22.5" y="4.5" width="40" height="19" rx="1.5"/><path d="M32.5 4.5v13M42.5 4.5v13M52.5 4.5v13M22.5 17.5h40"/><path d="M22 9.5h-7.2c-.8 0-1.5.4-1.9 1L8 17.3c-.4.5-.5 1.1-.5 1.7v3.4c0 .8.7 1.5 1.5 1.5h13z"/></g><g stroke="currentColor" stroke-width="1.6"><circle cx="15" cy="26.5" r="3.6" style="fill:var(--card)"/><circle cx="53" cy="26.5" r="3.6" style="fill:var(--card)"/></g>`;
}
const miniVan = f => `<svg viewBox="0 0 66 34" class="ic" aria-hidden="true">${miniVanInner(f)}</svg>`;
const ghost = (act, icon, label) => `<div class="tile ghost"><button class="add" data-act="${act}"${act === 'photo' ? ' aria-haspopup="dialog"' : ''}>${icon}<span class="tn">${label}</span></button></div>`;
const HX = () => EMBED ? 'h2' : 'h1';
const secList = () => (S.preset && PRESETS[S.preset] ? [['preset', PRESETS[S.preset].t]] : []).concat(SECTIONS);
const chipList = () => secList().filter(([k, t], i, a) => k === 'preset' || !(S.preset && PRESETS[S.preset] && PRESETS[S.preset].t === t));
function headlineHTML(t){
  t = String(t);
  let i = t.indexOf('. '), k = 2;
  if (i < 0) { i = t.indexOf(': '); }
  if (i <= 0 || !t.slice(i + k).trim()) return esc(t);
  return `${esc(t.slice(0, i + 1))} <em>${esc(t.slice(i + k))}</em>`;
}
function vPick(){
  const has = !!S.q.trim(), town = S.area || 'Reading', h = HX();
  return `<p class="eyebrow-area">${S.preset === 'clearance' ? 'House clearance' : S.areaTier === 'edge' ? 'Rubbish removal' : 'Same-day rubbish removal'} in ${esc(town)}</p>
  <${h} class="h1">${headlineHTML(S.headline || 'What needs to go?')}</${h}>
  <div class="searchhero">${ic('search-01')}<input id="q" type="search" enterkeyhint="search" placeholder="Search: sofa, fridge, 10 bags" aria-label="Search for what needs to go" autocomplete="off" value="${esc(S.q)}"><button class="clr" data-act="clearq" aria-label="Clear search"${S.q ? '' : ' hidden'}>${ic('cancel-01')}</button></div>
  <div class="intro" id="intro"${has ? ' hidden' : ''}><p class="lede">${esc(S.sub || 'The price you see is the price you pay. No VAT to add.')}</p>
    <p class="proof"><span>${ic('tick-02')}Carried from inside</span><span>${ic('tick-02')}Free 2-hour window</span><span>${ic('tick-02')}Pay when it’s gone</span></p></div>
  <div class="probe" id="probe"></div>
  <div class="chipsbar" id="chipsbar"${has ? ' hidden' : ''}><nav class="chips" id="chips" aria-label="Jump to a section">${chipList().map(([k, t], i) => `<button class="chip" data-jump="${k}" aria-current="${i === 0}">${k === 'preset' ? esc(t) : t}</button>`).join('')}</nav></div>
  <div id="list"></div>`;
}
function renderList(){ TQ = quote(); try { renderList0(); } finally { TQ = null; } }
function renderList0(){
  const el = $('#list'); if (!el) return;
  const q = S.q.trim();
  const r = q ? search(INDEX, q) : { idle:true };
  if (!(r.results && r.results.length && !r.heavy && !r.home && !r.service)) el.dataset.k = '';
  if (r.idle) { el.innerHTML = sectionsHTML(); return observeSections(); }
  const photoTiles = (a, b) => `<div class="grid">${ghost('photo', ic('camera-01'), a)}${ghost('showloads', miniVan(b), 'By the load')}</div>`;
  if (r.heavy) { el.innerHTML = `<p class="empty">Tonne bags are priced by weight. Send a photo and we’ll give you a fixed price.</p>${photoTiles('Send a photo', 0.5)}`; return; }
  if (r.home === 'house') { el.innerHTML = `<div class="resline"><span>${HOME_TXT.house}</span></div><div class="grid">${houseTile()}${r.results.map(it => tileHTML({ kind:'i', it })).join('')}${ghost('photo', ic('camera-01'), 'Send photos')}</div>`; return; }
  if (r.photo) { el.innerHTML = `<p class="empty">We price these from a photo. Send one and we’ll fix the price.</p>${photoTiles('Send a photo', 0.5)}`; return; }
  if (r.home || r.service || r.byload) { el.innerHTML = `<div class="resline"><span>${r.home ? HOME_TXT[r.home] : r.byload ? 'Priced by the load. Send a photo for a fixed price.' : 'Two-man crew, priced by the load.'}</span></div><div class="grid">${r.results.map(it => tileHTML({ kind:'i', it })).join('')}${ghost('photo', ic('camera-01'), 'Not sure? Send a photo')}</div>`; return; }
  if (!r.results.length) { el.innerHTML = `<p class="empty">Nothing called <b>“${esc(q)}”</b> on our list yet. Send a photo and we’ll price it, or book by the load.</p>${photoTiles('Send a photo', 0.5)}`; return; }
  const key = q.toLowerCase();
  if (S.listKey !== key) { S.listKey = key; S.listAdded = false; }
  S.lastList = r.list;
  if (S.listAdded && r.list && r.list.some(x => !S.basket[x.it.id])) S.listAdded = false;
  const n = r.list ? r.list.length : 0, listSum = r.list ? costOf(Object.fromEntries(r.list.map(x => [x.it.id, x.qty]))) : 0, sumTxt = listSum < 0.005 && TQ.load ? 'in your ' + lc1(TQ.load.name) : gbp(listSum);
  const listCard = r.list ? `<div class="listcard"><div class="lcitems">${r.list.map(x => `<span class="lci">${isLoad(x.it) ? miniVan(x.it.v) : ic(IN_GROUP[x.it.id] ? IN_GROUP[x.it.id].g.ic : x.it.ic)}${x.qty > 1 ? x.qty + ' × ' : ''}${esc(nb(x.it.n))}</span>`).join('')}</div>${S.listAdded ? `<span class="added">${ic('tick-02')}Added${S.listSum ? ' · +' + gbp(S.listSum) : ''}</span>` : r.list.every(x => (S.basket[x.it.id] || 0) >= x.qty) ? `<span class="added">${ic('tick-02')}In your list</span>` : `<button class="addall" data-act="addall">${ic('plus-sign')}${n === 1 ? 'Add' : n === 2 ? 'Add both' : 'Add these ' + n} · ${sumTxt}</button>`}</div>` : '';
  const label = r.list ? 'Or pick exactly' : r.closest ? `Closest to <b>“${esc(q)}”</b>` : (r.results.length === 1 ? '1 match for' : r.results.length + ' matches for') + ` <b>“${esc(q)}”</b>`;
  let res = r.results; if (res.length > 2 && res.every(it => it.c.includes('loads'))) res = [...res].sort((a, b) => a.v - b.v);
  const html = `${listCard}<div class="resline"><span>${label}</span></div><div class="grid">${res.map(it => tileHTML({ kind:'i', it })).join('')}${ghost('photo', ic('camera-01'), 'Not it? Send a photo')}</div>`;
  if (el.dataset.k === key) patch(el, html); else el.innerHTML = html;
  el.dataset.k = key;
}
const SHORT = ['preset', 'popular', 'loads'];
const shortList = () => EMBED && !S.more;
function sectionsHTML(){
  const rest = secList().filter(([k]) => !SHORT.includes(k));
  return secList().filter(([k]) => !shortList() || SHORT.includes(k)).map(([k, t]) => {
    const list = k === 'preset' ? presetList() : k === 'popular' ? popular() : entries(k).concat(k === 'loads' ? [{ kind:'h' }] : []);
    const hide = k === 'popular' && !S.preset;
    return `<section class="sec" id="sec-${k}"><h3${hide ? ' class="vh"' : ''}>${esc(t)}</h3><div class="grid">${list.map(tileHTML).join('')}${k === 'more' || k === 'preset' && S.preset === 'clearance' ? ghost('photo', ic('camera-01'), k === 'more' ? 'Not listed? Send a photo' : 'Send photos for a price') : ''}</div></section>`;
  }).join('') + (shortList() ? `<button class="showall" data-act="showall">${ic('arrow-down-01')}<span>Show everything else<small>${esc(rest.map(([, t]) => t.toLowerCase()).slice(0, 4).join(', '))} and more</small></span></button>` : '');
}
function openSec(k){ let el = elId('sec-' + k); if (!el && shortList()) { S.more = true; renderList(); el = elId('sec-' + k); } return el; }
let io, stuckIO;
function observeSections(){
  if (io) io.disconnect();
  if (!('IntersectionObserver' in window)) return;
  io = new IntersectionObserver(es => { es.forEach(e => { if (!e.isIntersecting) return; const k = e.target.id.slice(4); $$('.chip').forEach(c => c.setAttribute('aria-current', c.dataset.jump === k)); const c = $(`.chip[data-jump="${k}"]`), bar = $('#chips'); if (c && bar) bar.scrollTo({ left:Math.max(0, c.offsetLeft - bar.offsetLeft - 40), behavior:reduce ? 'auto' : 'smooth' }); }); }, { rootMargin:'-140px 0px -65% 0px' });
  $$('.sec').forEach(s => io.observe(s));
}
function watchStuck(){
  if (stuckIO) stuckIO.disconnect();
  const probe = $('#probe'), bar = $('#chipsbar'); if (!probe || !bar || !('IntersectionObserver' in window)) return;
  stuckIO = new IntersectionObserver(([e]) => bar.classList.toggle('stuck', !e.isIntersecting && e.boundingClientRect.top < 80), { rootMargin:'-65px 0px 0px 0px' });
  stuckIO.observe(probe);
  const chips = $('#chips');
  const fade = () => { const left = chips.scrollLeft, right = chips.scrollWidth - chips.clientWidth - left; chips.style.setProperty('--fl', left > 4 ? '32px' : '0px'); chips.style.setProperty('--fr', right > 4 ? '32px' : '0px'); };
  chips.addEventListener('scroll', fade, { passive:true }); fade();
}

const signed = d => d > 0.004 ? '+' + gbp(d) : d < -0.004 ? '−' + gbp(-d) : '';
const lineIcon = it => isLoad(it) ? miniVan(it.v) : ic(IN_GROUP[it.id] ? IN_GROUP[it.id].g.ic : it.ic);
const lineName = l => isLoad(l.it) ? esc(l.it.n) : (l.q > 1 ? l.q + ' × ' : '') + esc(nb(l.it.n));
const toggled = (key, id) => Object.assign({}, S[key], { [id]:!S[key][id] });
const with1 = (key, id, v) => Object.assign({}, S[key], { [id]:v });
function whereNote(Q){
  if (S.where === null) return 'Pick one to see what it adds.';
  if (S.where === 'outside') return 'Ready at the door: 10% off with an Anytime slot.';
  if (S.where <= PRICING.freeFloors) return `Carrying from inside included${S.where > 0 ? ', up to the 2nd floor' : ''}.`;
  return S.lift ? 'No stairs charge with a lift.' : Q.stairsAdd > 0.004 ? `Stairs above the 2nd floor +${gbp(inc(Q.stairsAdd))}. A lift makes it free.` : 'Carrying from inside included.';
}
function floorLabel(v){
  if (v === 'outside') return 'Free';
  const d = vs({ where:v }, { where:'outside' });
  return d < 0.005 ? 'Included' : '+' + gbp(d);
}
const outable = Q => isInside() ? Q.lines.filter(l => !l.it.oo && carry(l.it) > 0) : [];
let OUTF = null;   // each thing's saving, measured when the sheet opens and held while it is open
function outChips(){
  const Q = quote(), rows = outable(Q).concat(Q.lines.filter(l => isInside() && S.out[l.it.id] && !outable(Q).includes(l)));
  if (!OUTF) OUTF = Object.fromEntries(rows.map(l => [l.it.id, vs({ out:with1('out', l.it.id, false) }, { out:with1('out', l.it.id, true) })]));
  const all = vs({ out:{} }, {});
  return rows.map(l => { const on = !!S.out[l.it.id], save = OUTF[l.it.id] || 0;
    return `<button class="orow2" data-act="out" data-id="${l.it.id}" aria-pressed="${on}">${lineIcon(l.it)}<span>${isLoad(l.it) ? 'All of the ' + esc(l.it.n) : lineName(l)}</span><small class="down">${save > 0.004 ? '−' + gbp(save) : ''}</small><i class="tk">${ic('tick-02')}</i></button>`; }).join('')
    + `<button class="cta sm outdone" data-act="close">${all > 0.004 ? 'Done · −' + gbp(all) : 'Done'}</button>`;
}
function apartChip(l){
  const on = !!S.apart[l.it.id], d = vs({ apart:with1('apart', l.it.id, true) }, { apart:with1('apart', l.it.id, false) });
  return `<button class="achip" data-act="apart" data-id="${l.it.id}" aria-pressed="${on}">${lineIcon(l.it)}${isLoad(l.it) ? 'Furniture in the ' + esc(l.it.n) : lineName(l)}<small class="up">${d > 0.004 ? '+' + gbp(d) : 'Included'}</small></button>`;
}
function whereHTML(){
  const Q = quote(), inside = isInside(), outs = outable(Q), note = whereNote(Q);
  const apartable = Q.lines.filter(l => l.inside && canApart(l.it));
  const liftSave = inside && S.where > PRICING.freeFloors ? vs({ lift:false }, { lift:true }) : 0;
  const outOn = outs.filter(l => S.out[l.it.id]), outSave = outOn.length ? vs({ out:Object.assign({}, S.out, Object.fromEntries(outOn.map(l => [l.it.id, false]))) }, {}) : 0;
  const shown = apartable.filter((l, i) => S.apartAll || i < 4 || S.apart[l.it.id]), more = apartable.length - shown.length;
  return `<div class="blk" id="whereBlk"><div class="lblrow"><span class="lbl" id="whereLbl">Outside, or which floor?</span></div>
    <div class="wgrid" role="radiogroup" aria-labelledby="whereLbl">${WHERE.map(([v, t]) => { const f = floorLabel(v); return `<button role="radio" data-act="where" data-val="${v}" aria-checked="${S.where === v}"><b>${t}</b><small class="${f.startsWith('+') ? 'up' : ''}">${f}</small></button>`; }).join('')}</div>
    <div class="ferr" data-for="where"></div>
    ${liftSave > 0.004 ? `<label class="switch"><input type="checkbox" id="lift" role="switch" ${S.lift ? 'checked' : ''}><span class="sw" aria-hidden="true"></span>There’s a lift <em class="down">−${gbp(liftSave)}</em></label>` : ''}
    ${note ? `<p class="note">${ic('information-circle')}<span>${esc(note)}</span></p>` : ''}
    ${inside && Q.ooInside.length ? `<p class="note">${ic('location-01')}<span>${esc(Q.ooInside.map(it => it.n).join(', '))}: collected from outside only.</span></p>` : ''}
    ${outs.length ? `<button class="orow" data-act="out-sheet" aria-haspopup="dialog">${ic('location-01')}<span>${outOn.length ? `${outOn.length === outs.length ? 'All' : outOn.length} already outside` : 'Some things already outside?'}</span>${outSave > 0.004 ? `<small class="down">−${gbp(outSave)}</small>` : ''}<em>${outOn.length ? 'Edit' : 'Choose'}</em></button>` : ''}
  </div>
  ${apartable.length ? `<div class="blk"><span class="lbl">Anything to take apart?</span>
    <div class="apart">${shown.map(apartChip).join('')}${more > 0 ? `<button class="achip more" data-act="apart-more">+${more} more</button>` : ''}</div></div>` : ''}`;
}
function vWhere(){
  const ds = days(), today = dayOpen(ds[0]);
  if (!S.stale && (!S.date || !dayOpen(S.date))) S.date = ds.find(d => dayOpen(d) && !isSunday(d)) || ds.find(dayOpen);
  if (S.slot && S.date && !slotOpen(S.slot, S.date)) S.slot = null;
  const p = parsePC(S.pc), area = areaOf(p);
  return `<button class="back" data-act="go" data-val="pick">${ic('arrow-left-01')}Items</button>
  <${HX()} class="h1">Where and when?</${HX()}>
  <p class="sub">${today ? `Same day if you book by ${hr(CONFIG.sameDayCutoff)}.` : `Same day if you book by ${hr(CONFIG.sameDayCutoff)}, so the earliest now is tomorrow.`} Free 2-hour arrival window, and we text when we’re on the way.</p>
  <div id="whereZone">${whereHTML()}</div>
  <div class="blk" id="dayBlk"><span class="lbl" id="dayLbl">Day</span>
    <div id="staleMsg">${staleHTML()}</div>
    <div class="dates" id="dates" role="radiogroup" aria-labelledby="dayLbl">${datesHTML(ds, today)}</div>
    <div class="ferr" data-for="date"></div>
    ${today ? '' : `<p class="note">${ic('whatsapp')}<span>Need it gone today? <a href="#" data-act="wa-today">WhatsApp us</a> and we’ll try to fit you in.</span></p>`}
  </div>
  <div class="blk"><span class="lbl" id="slotLbl">Time</span><div class="slots" id="slots" role="radiogroup" aria-labelledby="slotLbl">${slotsHTML()}</div><div class="ferr" data-for="slot"></div></div>
  <div class="blk"><div class="lblrow"><span class="lbl">Address</span><span class="areaok" id="pcOk">${area ? ic('checkmark-circle-02') + esc(area) : ''}</span></div>
    <div class="inrow">
      <div class="field" id="pcField"><input id="pc" class="pc" value="${esc(S.pc)}" placeholder="Postcode" aria-label="Postcode" autocomplete="postal-code" autocapitalize="characters" spellcheck="false" maxlength="8"></div>
      <div class="field"><input id="addr" value="${esc(S.addr)}" placeholder="House number and street" aria-label="House number and street" autocomplete="address-line1"></div>
    </div>
    <div class="ferr" data-for="pc"></div><div class="ferr" data-for="addr"></div><div id="pcMsg">${pcWarn()}</div>
  </div>`;
}
const staleTxt = () => ({ passed:`${S.staleDay ? fmt(S.staleDay, { weekday:'short', day:'numeric' }) : 'That day'} has passed. Pick a new day.`, cutoff:`Same-day booking closed at ${hr(CONFIG.sameDayCutoff)}. Pick another day.`, range:'Pick a day in the next 2 weeks.', time:'That time has closed. Pick a new one.' })[S.stale] || '';
const staleHTML = () => S.stale ? `<div class="msg warn">${ic('calendar-03')}<span>${esc(staleTxt())}</span></div>` : '';
function datesHTML(ds, today){
  return ds.map((d, i) => {
    if (i === 0 && !today) return '';
    const sun = isSunday(d), tag = sun ? '+' + gbp(inc(PRICING.sunday)) : '';
    return `<button class="date" role="radio" data-act="date" data-val="${d}" aria-checked="${S.date === d}" aria-label="${fmt(d, { weekday:'long', day:'numeric', month:'long' })}${sun ? ', plus ' + gbp(inc(PRICING.sunday)) : ''}"><span class="dw">${i === 0 ? 'Today' : fmt(d, { weekday:'short' })}</span><span class="dn">${fmt(d, { day:'numeric' })}</span><span class="dt${sun ? ' up' : ''}">${tag}</span></button>`;
  }).join('');
}
function slotsHTML(){
  const base = 'w' + WIN[0];
  return SLOTS.map(s => { const o = slotOpen(s.id, S.date); if (!o && s.id !== 'anytime') return '';
    const d = s.id === 'anytime' || isEvening(s.id) ? vs({ slot:s.id }, { slot:base }) : 0, em = Math.abs(d) > 0.004 && o ? `<em class="${d > 0 ? 'up' : 'down'}">${signed(d)}</em>` : '';
    if (s.id === 'anytime') return `<button class="slot any" role="radio" data-act="slot" data-val="${s.id}" aria-checked="${S.slot === s.id}" ${o ? '' : 'disabled'}>${ic(SLOT_IC.anytime)}<span class="st"><b>${s.t}</b><span>${o ? s.h : 'Closed today'}</span></span>${em}</button>`;
    return `<button class="slot" role="radio" data-act="slot" data-val="${s.id}" aria-checked="${S.slot === s.id}" aria-label="${s.t}, ${s.h.toLowerCase()}${em ? ', ' + signed(d) : ''}"><b>${s.t}</b><span>${s.h}</span>${em}</button>`; }).join('');
}
function rove(){
  $$('[role="radiogroup"]').forEach(g => {
    const rs = [...g.querySelectorAll('[role="radio"]:not([disabled])')]; if (!rs.length) return;
    const on = rs.find(r => r.getAttribute('aria-checked') === 'true') || rs[0];
    rs.forEach(r => { r.tabIndex = r === on ? 0 : -1; });
  });
}
function redrawWhere(){
  patch($('#whereZone'), whereHTML());
  patch($('#slots'), slotsHTML());
  const ds = $('#dates'); if (ds) { const all = days(); patch(ds, datesHTML(all, dayOpen(all[0]))); }
  const sm = $('#staleMsg'); if (sm) patch(sm, staleHTML());
  const pm = $('#pcMsg'); if (pm) pm.innerHTML = pcWarn();
  rove();
}
const areaOf = p => p && p.complete ? COVERAGE.core[p.district] || '' : '';
const edgeOf = p => p && p.complete && !areaOf(p) ? COVERAGE.edge[p.district] || '' : '';
const nearby = p => !!edgeOf(p);
const tierOf = p => areaOf(p) ? 'core' : edgeOf(p) ? 'edge' : p && p.complete ? 'outside' : null;
function parsePC(v){ const s = (v || '').toUpperCase().replace(/\s+/g, ''); const m = s.match(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})?$/); return m ? { district:m[1], full:m[2] ? m[1] + ' ' + m[2] : m[1], complete:!!m[2] } : null; }
function pcWarn(){
  const p = parsePC(S.pc); if (!p || !p.complete || areaOf(p)) return '';
  if (nearby(p)) return `<div class="msg info">${ic('location-01')}<span>You can book. ${esc(edgeOf(p))} is on the edge of our area, so we’ll confirm within the hour${S.date === ukNow().ymd ? ' (same day isn’t promised there)' : ''}.</span></div>`;
  return `<div class="msg warn">${ic('location-01')}<span>${esc(p.district)} is outside our usual area. <a href="#" data-act="wa-area">WhatsApp us</a> or call <a href="tel:${CONFIG.tel}">${CONFIG.phone}</a> and we’ll check.</span></div>`;
}

const itemChips = Q => Q.lines.map(l => `<span>${l.q > 1 ? l.q + ' × ' : ''}${esc(nb(l.it.n))}${l.apart ? ', taken apart' : ''}${!l.inside && isInside() && !isLoad(l.it) ? ', outside' : ''}</span>`).join('');
function bdRows(Q, rows){
  return breakdown(Q).map(([a, b], k) => {
    const sign = /^[+−]/.test(b) ? b[0] : '', val = `<b><i>${sign}</i>${sign ? b.slice(1) : b}</b>`;
    if (k === 0 && rows != null) return `<button class="bdfold" data-act="fold" aria-expanded="${S.fold}" data-k="${esc(a)}" data-v="${esc(b)}"><span>${Q.count ? Q.count + ' item' + (Q.count > 1 ? 's' : '') : 'Items'}${ic('arrow-down-01')}</span>${val}</button>${loadRow(Q)}<div class="rfold"${S.fold ? '' : ' hidden'}>${rows}</div>`;
    return `<div data-k="${esc(a)}" data-v="${esc(b)}"><span>${esc(a)}</span>${val}</div>`;
  }).join('');
}
const bdTotal = Q => `<div class="bdt"><span>Total</span><b>${gbp(Q.total)}</b></div><p class="bdv">${PRICING.vat ? 'Includes ' + gbp(Q.vat) + ' VAT' : 'No VAT to add'}</p>`;
const bdHTML = (Q, cls) => `<div class="bd ${cls || ''}">${bdRows(Q)}${bdTotal(Q)}</div>`;
function bookCard(Q, open){
  return `<div class="bookitems mobonly"><div class="bihead"><span>${esc(itemsTxt(Q) || 'Load space')}</span><b>${gbp(Q.total)}</b></div>
    <button class="bitog" data-act="bfold" aria-expanded="${!!open}">Breakdown${ic('arrow-down-01')}</button>
    <div class="bfold"${open ? '' : ' hidden'}>${Q.load ? `<p class="bilead">${esc(loadLine(Q))}</p>` : ''}<div class="bilist">${itemChips(Q)}</div>${bdHTML(Q, 'inbook')}</div></div>`;
}
const placeTxt = () => { const p = parsePC(S.pc); return [S.addr.trim(), p && p.complete ? p.full : ''].filter(Boolean).join(', ') + (floorTxt() ? ', ' + lc1(floorTxt()) : ''); };
function vBook(){
  const Q = quote(), h = HX();
  return `<button class="back" data-act="go" data-val="where">${ic('arrow-left-01')}Where and when</button>
  <${h} class="h1">Book it in</${h}>
  <p class="sub booksub">${esc([whenTxt(true), placeTxt()].filter(Boolean).join(' · '))}</p>
  <div class="blk"><span class="lbl">Your details</span>
    <div class="inrow">
      <div class="field"><input id="nm" value="${esc(S.name)}" placeholder="Name" aria-label="Name" autocomplete="name"></div>
      <div class="field"><input id="ph" value="${esc(S.phone)}" placeholder="Mobile" aria-label="Mobile" autocomplete="tel" inputmode="tel"></div>
    </div>
    <div class="ferr" data-for="nm"></div><div class="ferr" data-for="ph"></div>
    ${S.emailOpen ? `<div class="field"><input id="em" type="email" value="${esc(S.email)}" placeholder="Email for a confirmation (optional)" aria-label="Email (optional)" autocomplete="email" inputmode="email"></div><div class="ferr" data-for="em"></div>` : ''}
    <div class="extras"><div class="photos" id="photos">${photosHTML()}</div>${S.noteOpen ? '' : `<button class="chipbtn" data-act="note">${ic('note')}Note</button>`}${S.emailOpen ? '' : `<button class="chipbtn" data-act="email">${ic('mail-01')}Email copy</button>`}</div>
    ${S.noteOpen ? `<div class="field" style="margin-top:12px"><textarea id="nt" placeholder="Parking, gate code, anything we should know">${esc(S.notes)}</textarea></div>` : ''}
    <input id="photoIn" class="vh" type="file" accept="image/*" multiple tabindex="-1" aria-hidden="true">
    <input id="hp" class="vh" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" value="">
  </div>
  ${bookCard(Q, S.bfold)}
  <ul class="promise">
    <li>${ic('tick-02')}<span><b>The price you see is the price you pay.</b> No VAT to add. It only changes if there’s more than you listed, and we show you before we load.</span></li>
    <li>${ic('tick-02')}<span><b>No deposit.</b> Pay by card when it’s gone.</span></li>
  </ul>
  <div class="ferr" data-for="book" role="alert"></div>
  <p class="fine">Licensed waste carrier: registration number on request. By booking you agree to our <a href="${esc(CONFIG.termsUrl)}" target="_blank" rel="noopener">terms</a>.</p>`;
}
const photosHTML = () => S.photos.map((src, i) => `<div class="ph" style="background-image:url('${src}')"><button data-act="rmph" data-i="${i}" aria-label="Remove photo">${ic('cancel-01')}</button></div>`).join('') + (S.photos.length < 4 ? `<button class="chipbtn" data-act="addphoto">${ic('camera-01')}${S.photos.length ? 'More' : 'Photos'}</button>` : '');

function vDone(){
  const slot = SLOTS.find(s => s.id === S.slot), Q = quote(), first = S.name.trim().split(/\s+/)[0] || 'there', h = HX();
  return `<div class="done"><div class="tick deskonly"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M7 15.5l5.2 5.2L23.5 9.5"/></svg></div>
    <div class="donevan mobonly">${vanBlock('vdone', 'park')}</div>
    <${h} class="h1">${S.sent === 'wa' ? 'Nearly done' : 'Booked'}, ${esc(first)}.</${h}>
    <p class="ref">${fmt(S.date, { weekday:'long', day:'numeric', month:'long' })}, ${slot ? (slot.id === 'anytime' ? 'anytime' : slot.t) : ''} · Ref ${S.ref}</p>
    ${bookCard(Q, true)}
    <ul class="next">
      <li>${ic('whatsapp')}${S.sent === 'wa' ? 'Press send in WhatsApp so we get it. We reply within the hour.' : `We’ll confirm by text to ${esc(S.phone.trim())}, usually within the hour.`}</li>
      <li>${ic('delivery-truck-01')}We text you when we’re on our way${slot && slot.id !== 'anytime' ? `, inside your ${slot.t} window` : ''}.</li>
      <li>${ic('wallet-01')}We carry it all out. Pay ${gbp(Q.total)} by card when it’s gone.</li>${S.sent === 'wa' && S.photos.length ? `
      <li>${ic('camera-01')}Send your photos in the same WhatsApp chat.</li>` : ''}
    </ul>
    <div class="doneacts">${S.sent === 'wa' ? `<a class="ghostbtn" href="https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(waText('new'))}" target="_blank" rel="noopener">${ic('whatsapp')}Open WhatsApp again</a>` : `<button class="ghostbtn" data-act="wa-book">${ic('whatsapp')}Change or cancel on WhatsApp</button>`}<button class="ghostbtn plain" data-act="again">Book another collection</button></div>
    ${CONFIG.prototype ? '<p class="demo">Test mode: nothing was sent.</p>' : ''}</div>`;
}

const NEXT = { pick:['where', 'Next: where and when'], where:['book', 'Next: your details'], book:['done', null] };
function holdsTxt(Q){
  const L = Q.load, loads = Object.keys(L.packed).filter(id => isLoad(BYID[id])).map(id => BYID[id].n);
  if (!L.n) return 'holds your ' + loads.join(' and ');
  return `holds ${L.n === Q.count ? (Q.count > 1 ? 'all ' : '') + Q.count : L.n + ' of ' + Q.count} item${Q.count > 1 ? 's' : ''}${loads.length ? ' and your ' + loads.join(' and ') : ''}`;
}
const loadRow = Q => Q.load ? `<div class="rrow lrow"><span class="ri">${miniVan(Math.min(1, Q.load.vans[Q.load.vans.length - 1].v))}</span><span class="rn">As ${esc(asName(Q.load.name))}<small>${esc(holdsTxt(Q))}</small></span>${S.step === 'done' ? '' : '<button class="undo" data-act="undo-load">Undo</button>'}</div>` : '';
function rowsHTML(Q, fresh, bump){
  const done = S.step === 'done', lock = S.step !== 'pick' && Q.lines.length === 1, L = Q.load;
  return Q.lines.map(l => {
    const what = l.inLoad >= l.q ? 'In the ' + esc(L.vans.length > 1 ? 'loads' : lc1(L.name)) : l.inLoad ? `${l.inLoad} in the load + ${gbp(inc((l.q - l.inLoad) * l.it.p))}` : gbp(inc(l.q * l.it.p)), tags = (l.apart ? ' · taken apart' : '') + (!l.inside && isInside() ? ' · outside' : '');
    return `<div class="rrow${l.it.id === fresh ? ' rin' : l.it.id === bump ? ' bump' : ''}" data-id="${l.it.id}"><span class="ri">${lineIcon(l.it)}</span><span class="rn">${esc(nb(l.it.n))}<small>${what}${tags}${l.q > 1 && !done ? ` · <button class="rm" data-act="rm">Remove</button>` : ''}</small></span>${done ? `<b class="rq">×${l.q}</b>` : `<span class="stp"><button data-act="dec" aria-label="Remove one ${esc(l.it.n.toLowerCase())}"${lock && l.q === 1 ? ' disabled' : ''}>${ic('minus-sign')}</button><b>${l.q}</b><button data-act="inc" aria-label="Add one ${esc(l.it.n.toLowerCase())}">${ic('plus-sign')}</button></span>`}</div>`; }).join('');
}
function receiptHTML(Q, fresh, bump){
  const rows = rowsHTML(Q, fresh, bump), done = S.step === 'done';
  if (S.step === 'pick') return loadRow(Q) + rows + (showBd(Q) ? `<div class="bd incard">${bdRows(Q)}</div>` : '');
  const when = S.step === 'where' ? '' : `<div class="rrow wrow"><span class="ri">${ic('calendar-03')}</span><span class="rn">${esc(whenTxt(true))}<small>${esc(placeTxt())}</small></span>${done ? '' : '<button class="redit" data-act="go" data-val="where">Edit</button>'}</div>`;
  return when + `<div class="bd incard">${done ? loadRow(Q) + rows + bdRows(Q) + bdTotal(Q) : bdRows(Q, rows)}</div>`;
}
function ctaHTML(Q, short){
  if (S.step === 'done') return '';
  if (!Q.any) return S.step === 'pick' ? `<button class="cta alt" data-act="photo" aria-haspopup="dialog">${ic('camera-01')}${short ? 'Photo quote' : 'Not sure? Get a price from photos'}</button>` : '';
  if (S.step === 'book') return `<button class="cta" data-act="book">Book · ${gbp(Q.total)}</button>`;
  return `<button class="cta" data-act="next">${short ? 'Next' : NEXT[S.step][1]}${ic('arrow-right-01')}</button>`;
}
const vanHead = (Q, k) => `<div class="vhead"><div class="vprice"><b class="pp" id="pp-${k}" data-keep>${priceTxt(Q)}</b>${fixTxt(Q)}</div><p class="vsub" id="vs-${k}">${esc(subTxt(Q))}</p></div>`;
const showBd = Q => Q.any && (S.step !== 'pick' || Q.minTop > 0.004 || S.where !== null || !!S.slot || !!Q.sunday);
function fadeReceipt(){ const r = $('#rcpt'); if (!r) return; const f = () => r.classList.toggle('more', r.scrollHeight - r.clientHeight - r.scrollTop > 4); f(); r.onscroll = f; }
function paneHTML(Q, fresh, bump){
  const done = S.step === 'done';
  return `<div class="vcard${S.step !== 'pick' ? ' compact' : ''}${S.step === 'book' ? ' book' : ''}">${vanHead(Q, 'pane')}${vanBlock('vpane', done ? 'park' : '')}
    ${Q.any ? `<div class="receipt" id="rcpt">${receiptHTML(Q, fresh, bump)}</div>` : '<div class="vgap"></div>'}
    ${done ? '' : `<div class="vfoot">${switchHTML(Q)}${showBd(Q) ? `<div class="bd incard tot">${bdTotal(Q)}</div>` : ''}${ctaHTML(Q)}<p class="trust1">${footTxt(Q)}</p></div>`}</div>`;
}
const BDV = {};
function flashRows(root, key){
  if (!root) return; const first = !BDV[key + '#']; BDV[key + '#'] = 1;
  root.querySelectorAll('.bd [data-k]').forEach(r => { const k = key + r.dataset.k, v = r.dataset.v;
    if (!first && BDV[k] !== v && !reduce) { r.classList.remove('bump'); void r.offsetWidth; r.classList.add('bump'); } BDV[k] = v; });
}
function renderPane(Q, prev, fresh, bump, full, why){
  const pane = $('#vanpane'); if (!pane) return;
  if (full || !pane.firstElementChild) pane.innerHTML = paneHTML(Q, fresh, bump); else patch(pane, paneHTML(Q, fresh, bump));
  animateHead('pane', Q, prev, why); paintMeter('vpane', Q); fadeReceipt(); flashRows(pane, 'pane');
}
function renderDock(Q, prev, why){
  const d = $('#dock'); if (!d) return;
  const show = S.step !== 'done' && (Q.any || inView);
  document.documentElement.classList.toggle('bm-dock', show && phoneMQ.matches);
  if (S.step === 'done') { d.innerHTML = ''; d.hidden = true; return; }
  if (!show) { d.hidden = true; return; }
  d.hidden = false; d.classList.toggle('book', S.step === 'book');
  if (!d.firstElementChild) d.innerHTML = `<div class="dswap" id="dswap"></div><div class="dockin"><button class="dsum" data-act="van-sheet" aria-label="See your load, items and price">${vanBlock('vdock', 'dvan')}<span class="dtxt"><b id="dmain"></b><small id="dline"></small></span></button><span class="dcta" id="dcta"></span></div>`;
  const main = $('#dmain'), book = S.step === 'book';
  if (book) { main.dataset.k = 'book'; main.innerHTML = `<span class="dwhen">${esc(whenTxt(false))}</span>`; CUR.dock = null; }
  else { if (main.dataset.k !== 'price') { main.dataset.k = 'price'; main.innerHTML = `<span class="pp" id="pp-dock">${priceTxt(Q)}</span><span class="dfx"></span>`; CUR.dock = null; } main.querySelector('.dfx').innerHTML = fixTxt(Q); }
  patch($('#dswap'), switchHTML(Q));
  const dl = $('#dline'), diff = prev && prev.any && Q.any ? Math.round((Q.total - prev.total) * 100) / 100 : 0;
  clearTimeout(dl._t);
  const plain = () => { const q = quote(); return `<span>${esc(S.step === 'book' ? [itemsTxt(q), S.addr.trim()].filter(Boolean).join(' · ') : [itemsTxt(q), VATTXT].filter(Boolean).join(' · ') || 'No VAT to add')}</span>${q.any ? ic('arrow-up-01') : ''}`; };
  if (diff && !reduce && !book) { dl.innerHTML = `<span class="why ${diff < 0 ? 'down' : 'up'}">${signed(diff)}${why ? ' · ' + esc(why) : ''}</span>`; dl._t = setTimeout(() => { dl.innerHTML = plain(); }, 1600); }
  else dl.innerHTML = plain();
  const slot = $('#dcta'), html = ctaHTML(Q, true);
  if (!html) { slot.innerHTML = ''; slot.dataset.k = ''; }
  else if (slot.dataset.k !== S.step + (Q.any ? '' : '0')) { const first = !slot.dataset.k || !Q.any; slot.innerHTML = html; slot.dataset.k = S.step + (Q.any ? '' : '0'); if (first && !reduce) slot.firstElementChild.classList.add('enter'); }
  else if (book) slot.firstElementChild.textContent = `Book · ${gbp(Q.total)}`;
  if (!book) animateHead('dock', Q, prev, null);
  paintMeter('vdock', Q);
}
let lastQ = null, rv = 0;
function refreshVan(delay, full){
  const Q = quote(), prev = lastQ, fresh = S.fresh, bump = S.bump, my = ++rv;
  let why = S.why;
  if (prev && prev.any && Q.any) {
    const join = (a, b) => [a, b].filter(Boolean).join(', ');
    if (prev.off > 0.004 && !(Q.off > 0.004)) why = join(why, 'no 10% off'); else if (!(prev.off > 0.004) && Q.off > 0.004) why = join(why, '10% off');
    const pl = prev.load ? prev.load.name : '', ql = Q.load ? Q.load.name : '';
    if (pl !== ql && !/^as |^item by item/.test(S.why || '')) why = join(why, ql ? 'as ' + asName(ql) : 'item by item');
  }
  lastQ = Q; S.fresh = null; S.bump = null; S.why = null;
  if (Q.any && prev && !prev.any) { let seen = false; try { seen = !!sessionStorage.getItem('bm-started'); sessionStorage.setItem('bm-started', '1'); } catch (e) { seen = !!window.__bmStarted; } if (!seen && !window.__bmStarted) push('bm_book_start'); window.__bmStarted = true; }
  if (Q.alt) S.plan = Q.alt.plan; else if (!Q.any) S.plan = null;
  syncSheet();
  const apply = () => { if (my !== rv) return; renderPane(Q, prev, fresh, bump, full, why); renderDock(Q, prev, why);
    if (S.step === 'pick' && S.q.trim() && !full) { const lc = $('#list .listcard'); if (lc) renderList(); }
    const live = $('#live'), diff = prev && prev.any ? Math.round((Q.total - prev.total) * 100) / 100 : 0;
    if (live && diff) live.textContent = `Total ${gbp(Q.total)}, ${diff > 0 ? 'up' : 'down'} ${gbp(Math.abs(diff))}${why ? ', ' + why : ''}`; };
  delay ? setTimeout(apply, delay) : apply();
  save();
}

const KEEP = ['basket', 'order', 'where', 'lift', 'apart', 'out', 'asLoad', 'plan', 'pc', 'addr', 'date', 'slot', 'name', 'phone', 'email', 'notes', 'ref', 'sent'];
const STORE = 'bm-booking';
const store = () => { try { return window.localStorage; } catch (e) { return null; } };
function save(){ try { store().setItem(STORE, JSON.stringify(Object.assign({ t:Date.now() }, Object.fromEntries(KEEP.map(k => [k, S[k]]))))); } catch (e) {} }
function restore(){
  try {
    const d = JSON.parse(store().getItem(STORE) || 'null'); if (!d) return;
    if (!d.t || Date.now() - d.t > 7 * 864e5 || (d.ref && Date.now() - d.t > 2 * 36e5)) { store().removeItem(STORE); return; }
    KEEP.forEach(k => { if (k in d) S[k] = d[k]; });
    if (S.ref) S.step = 'done'; else checkWhen();
  } catch (e) {}
}
function checkWhen(){
  if (S.date && !dayOpen(S.date)) { const t = ukNow().ymd; S.stale = S.date < t ? 'passed' : S.date === t ? 'cutoff' : 'range'; S.staleDay = S.date; S.date = null; }
  else if (S.slot && S.date && !slotOpen(S.slot, S.date)) { S.slot = null; S.stale = 'time'; }
  return !S.stale;
}
let NI = 0;
function go(step){
  if (step === S.step) return;
  const order = ['pick', 'where', 'book', 'done'];
  if (NI > 0 && order.indexOf(step) < order.indexOf(S.step) && history.state && history.state.bm === S.step) { history.back(); return; }
  NI++; try { history.pushState({ bm:step, i:NI }, ''); } catch (e) {}
  S.step = step; render();
}
addEventListener('popstate', e => { if (!ROOT) return; if (S.ref) { if (S.step !== 'done') { S.step = 'done'; render(); } return; } const st = e.state; if (!st || !st.bm) { if (S.step !== 'pick') { S.step = 'pick'; NI = 0; render(); } return; } NI = st.i || 0; if (st.bm !== S.step) { S.step = st.bm === 'done' && !S.ref ? 'book' : st.bm; render(); } });

let booted = false;
const stickyTop = () => parseFloat(getComputedStyle(ROOT).getPropertyValue('--bm-top')) || 0;
function toTop(){ const y = ROOT.getBoundingClientRect().top + scrollY - stickyTop() - 8; if (Math.abs(scrollY - y) > 2) window.scrollTo({ top:Math.max(0, y) }); }
function render(){
  if (S.step === 'book' && (!checkWhen() || !S.date || !S.slot)) { S.step = 'where'; try { history.replaceState({ bm:'where', i:NI }, ''); } catch (e) {} }
  const v = { pick:vPick, where:vWhere, book:vBook, done:vDone }[S.step]();
  closeSheet();
  $('#panel').innerHTML = `<div class="view in">${v}</div>`;
  if (S.step === 'pick') { renderList(); watchStuck(); }
  if (S.step === 'done') { VSTATE.vdone = { u:0 }; paintMeter('vdone', quote()); }
  refreshVan(0, true); rove();
  if (booted) toTop(); booted = true;
  if (S.step === 'where' && S.stale) setTimeout(() => { const d = $('#dayBlk'); if (d) d.scrollIntoView({ block:'center', behavior:'auto' }); toast(staleTxt()); }, 80);
}
function syncTiles(){
  TQ = quote();
  $$('[data-tile]').forEach(t => {
    const k = t.dataset.tile, q = k.startsWith('g-') ? groupQty(GBYID[k]) : (S.basket[k] || 0);
    t.classList.toggle('on', q > 0);
    const b = t.querySelector('.tbadge:not(.tcheck)'); if (b) b.textContent = q || '';
    const pr = t.querySelector('.tpr'); if (pr) pr.textContent = tilePrice(k);
    const a = t.querySelector('.add[aria-pressed]'); if (a) a.setAttribute('aria-pressed', q > 0);
  });
  TQ = null;
}
function setQty(id, q, delay){
  q = Math.max(0, Math.min(9999, q));
  const before = S.basket[id] || 0;
  if (q) S.basket[id] = q; else { delete S.basket[id]; delete S.apart[id]; delete S.out[id]; }
  if (!before && q) { S.order = S.order.filter(x => x !== id); S.order.push(id); S.fresh = id; } else if (q > before) S.bump = id;
  if (!q) S.order = S.order.filter(x => x !== id);
  if (!Object.keys(S.basket).length) S.asLoad = false;
  if (!S.why) S.why = q > before ? BYID[id].n : q ? 'one less ' + BYID[id].n.toLowerCase() : BYID[id].n + ' removed';
  syncTiles(); refreshVan(delay || 0);
  if (S.step === 'where') redrawWhere();
}
function addOne(id, fromEl){
  if (LOAD_IDS.includes(id)) {
    if (S.basket[id] > 0) return setQty(id, 0);
    S.basket[id] = 1; S.order.push(id); S.fresh = id;
    const loose = Object.keys(S.basket).filter(k => k !== id && !isLoad(BYID[k]) && !OWN.has(k));
    if (loose.length && !S.asLoad) setTimeout(() => {
      const n = loose.reduce((t, k) => t + S.basket[k], 0), what = loose.length === 1 ? `the ${n > 1 ? n + ' ' : ''}${(n > 1 ? PLURAL[loose[0]] || BYID[loose[0]].n + 's' : BYID[loose[0]].n).toLowerCase()}` : `your other ${n} things`;
      toast(`Do ${what} go in this ${BYID[id].n}?`, 'Yes', () => { if (!S.basket[id]) return; delete S.basket[id]; S.order = S.order.filter(x => x !== id); S.asLoad = true; S.why = 'in the ' + BYID[id].n; syncTiles(); refreshVan(0); if (S.step === 'where') redrawWhere(); });
    }, 450);
  } else {
    const before = S.basket[id] || 0;
    S.basket[id] = Math.min(9999, before + 1);
    if (!before) { S.order.push(id); S.fresh = id; } else S.bump = id;
  }
  S.why = BYID[id].n;
  const delay = fly(fromEl, quote());
  syncTiles(); refreshVan(delay);
  if (!delay) dip();
}

const host = () => $('#sheetHost');
let popEl = null, curGroup = null;
let opener = null;
function openSheet(kind, inner, anchor){
  if (!host().innerHTML) opener = document.activeElement;
  const pop = anchor && !phoneMQ.matches;
  host().dataset.kind = kind; popEl = pop ? anchor : null;
  host().innerHTML = pop
    ? `<div class="popwrap"><button class="popcatch" data-act="close" aria-label="Close" tabindex="-1"></button><div class="pop" role="dialog" aria-modal="true">${inner}</div></div>`
    : `<div class="sheetwrap"><button class="scrim" data-act="close" aria-label="Close"></button><div class="sheet" role="dialog" aria-modal="true"><div class="grab" aria-hidden="true"></div>${inner}</div></div>`;
  if (pop) placePop();
  const f = host().querySelector('.pop .add, .pop .qpick, .pop .achip, .sheet .add, .sheet .qpick, .sheet .achip'); if (f && !reduce) f.focus({ preventScroll:true });
}
function placePop(){
  const p = host().querySelector('.pop'); if (!p || !popEl) return;
  if (!popEl.isConnected) return closeSheet();
  p.style.maxHeight = '';
  let r = popEl.getBoundingClientRect();
  const w = p.offsetWidth, h = p.offsetHeight, panel = $('#panel').getBoundingClientRect(), room = rr => [innerHeight - 16 - (rr.bottom + 12), rr.top - 12 - 76];
  let [below, above] = room(r);
  if (h > below && h > above && !p._moved) { p._moved = true; scrollBy({ top:Math.max(0, r.top - 84), behavior:'auto' }); r = popEl.getBoundingClientRect(); [below, above] = room(r); }
  const up = h > below && above >= h, top = up ? r.top - h - 12 : r.bottom + 12;
  if (!up) p.style.maxHeight = Math.max(180, innerHeight - 16 - top) + 'px';
  const left = Math.max(16, Math.min(Math.max(panel.left, r.left + r.width / 2 - w / 2), Math.max(panel.left, panel.right - w), innerWidth - w - 16));
  p.style.left = left + 'px'; p.style.top = top + 'px';
  p.style.setProperty('--ax', Math.min(w - 24, Math.max(24, r.left + r.width / 2 - left)) + 'px'); p.classList.toggle('up', up);
}
addEventListener('scroll', () => { if (popEl) placePop(); }, { passive:true });
addEventListener('resize', () => { if (popEl) placePop(); });
function closeSheet(){ if (!host()) return; const had = !!host().innerHTML; host().innerHTML = ''; host().dataset.kind = ''; popEl = null; OUTF = null;
  if (had && opener && opener.isConnected && opener !== document.body) opener.focus({ preventScroll:true }); opener = null; }
const popHead = (t, sub) => `<div class="pophead"><b>${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ''}</b><button class="popx" data-act="close" aria-label="Close">${ic('cancel-01')}</button></div>`;
function qtySheet(id, anchor){
  const it = BYID[id], q = S.basket[id] || 0, Q = quote();
  const without = Object.assign({}, S.basket); delete without[id];
  const costSet = n => Math.max(0, quoteIf({ basket:Object.assign({}, without, { [id]:n }) }).goods - quoteIf({ basket:without }).goods);
  const one = costSet(1), here = S.where !== null && Math.abs(one - inc(it.p)) > 0.004 ? ` · ${gbp(one)} ${S.where === 'outside' ? 'outside' : 'on the ' + floorName(S.where).toLowerCase()}` : '';
  const pick = n => { const c = costSet(n); return c < 0.005 && Q.load ? 'in load' : gbp(c); };
  openSheet('qty', `${popHead(PLURAL[id] || it.n, unitPrice(it) + here)}<div class="qpicks" data-id="${id}">${picksFor(id).map(n => `<button class="qpick" data-act="setqty" data-n="${n}" aria-pressed="${q === n}">${n}<small>${pick(n)}</small></button>`).join('')}</div>
    <div class="qexact" data-id="${id}"><label for="qin">Exactly</label><span class="stp"><button data-act="dec" aria-label="Remove one">${ic('minus-sign')}</button><input id="qin" class="qin" type="number" inputmode="numeric" min="0" max="9999" value="${q}" aria-label="How many"><button data-act="inc" aria-label="Add one">${ic('plus-sign')}</button></span></div>`, anchor);
}
function glyphSizes(g){
  const b = g.opts.map(([id]) => BYID[id].b || BYID[id].v * 100), lo = Math.min(...b), hi = Math.max(...b), px = {};
  g.opts.forEach(([id], i) => { px[id] = hi > lo ? Math.round(26 + 18 * (b[i] - lo) / (hi - lo)) : 40; });
  return px;
}
function sizeSheet(g, anchor){
  curGroup = g;
  const px = glyphSizes(g);
  openSheet('size', `${popHead(g.n)}<div class="vgrid">${g.opts.map(([id, lab]) => { const q = S.basket[id] || 0, it = BYID[id];
    return `<div class="vt${q ? ' on' : ''}" data-id="${id}"><button class="add" data-act="pickSize" aria-label="Add ${esc(it.n.toLowerCase())}, ${unitPrice(it)}"><span class="vtic">${ic(it.ic, 'ic', px[id])}</span><span class="tn">${esc(nb(lab))}</span><span class="tpr">${gbp(inc(it.p))}</span></button><span class="stp vstp"><button data-act="dec" aria-label="Remove one ${esc(it.n.toLowerCase())}">${ic('minus-sign')}</button><b>${q}</b><button data-act="inc" aria-label="Add one ${esc(it.n.toLowerCase())}">${ic('plus-sign')}</button></span></div>`; }).join('')}</div>`, anchor);
}
function syncSheet(){
  const k = host() && host().dataset.kind;
  if (k === 'qty' || k === 'size') host().querySelectorAll('[data-id]').forEach(el => {
    const q = S.basket[el.dataset.id] || 0;
    el.classList.toggle('on', q > 0);
    el.querySelectorAll('.stp b').forEach(b => { b.textContent = q; });
    el.querySelectorAll('.qin').forEach(i => { if (document.activeElement !== i) i.value = q; });
    el.querySelectorAll('.qpick').forEach(x => x.setAttribute('aria-pressed', +x.dataset.n === q));
  });
  if (k === 'van') vanSheet(true);
  if (k === 'out') { const l = host().querySelector('.outlist'); if (l) patch(l, outChips()); }
}
function vanSheet(keep){
  const Q = quote(), old = host().querySelector('.sheet');
  const inner = `${vanHead(Q, 'sheet')}${vanBlock('vsheet', S.step !== 'pick' ? 'small' : '')}${Q.any ? `<div class="receipt">${receiptHTML(Q)}</div>` : ''}${switchHTML(Q)}${showBd(Q) ? `<div class="bd insheet tot">${bdTotal(Q)}</div>` : ''}${ctaHTML(Q) || '<button class="cta" data-act="close">Done</button>'}<p class="trust1">${footTxt(Q)}</p>`;
  if (keep && old) { patch(old, `<div class="grab" aria-hidden="true"></div>${inner}`); animateHead('sheet', Q, null, null); paintMeter('vsheet', Q); flashRows(old, 'sheet'); return; }
  openSheet('van', inner);
  VSTATE.vsheet = { u:0 }; CUR.sheet = null;
  setMeter('vsheet', 0, false); setTimeout(() => paintMeter('vsheet', Q), 120);
  flashRows(host(), 'sheet');
}
function outSheet(anchor){
  OUTF = null;
  openSheet('out', `${popHead('Already outside?', 'No carrying charge for these')}<div class="outlist">${outChips()}</div>`, anchor);
}
document.addEventListener('pointerdown', e => {
  const sh = e.target.closest && e.target.closest('.sheet'); if (!mine(sh)) return; if (!sh || !e.target.closest('.grab, .pophead, .vhead')) return;
  const y0 = e.clientY; let dy = 0; sh.style.transition = 'none';
  const move = ev => { dy = Math.max(0, ev.clientY - y0); sh.style.transform = `translateY(${dy}px)`; };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); sh.style.transition = 'transform .2s'; if (dy > 80) closeSheet(); else sh.style.transform = ''; };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
const makeRef = () => 'BM-' + String(Math.floor(1000 + Math.random() * 9000)) + '-' + String(Date.now()).slice(-4);
function bookingData(){
  const Q = quote(), p = parsePC(S.pc), slot = SLOTS.find(s => s.id === S.slot), email = S.email.trim();
  return { type:'booking', ref:S.ref || S.pref, createdAt:new Date().toISOString(),
    customer:Object.assign({ name:S.name.trim(), mobile:S.phone.trim(), notes:S.notes.trim() }, okEmail(email) ? { email } : {}),
    address:{ line1:S.addr.trim(), postcode:p ? p.full : S.pc.trim(), area:areaOf(p) || edgeOf(p) || null, confirmArea:nearby(p), tier:tierOf(p) },
    where:{ floor:S.where === 'outside' ? 'outside' : S.where, lift:!!S.lift, text:floorTxt() },
    when:{ date:S.date, slot:S.slot, slotHours:slot ? (slot.id === 'anytime' ? slot.h.split(',')[0] : slot.t) : null, text:whenTxt(true) },
    items:Q.lines.map(l => ({ id:l.it.id, name:l.it.n, qty:l.q, takenApart:!!l.apart, alreadyOutside:!l.inside && isInside(), inVanLoad:l.inLoad || 0, unitPriceIncVat:Math.round(inc(l.it.p) * 100) / 100 })),
    vanLoad:Q.load ? Q.load.name : null,
    breakdown:breakdown(Q).map(([label, amount]) => ({ label, amount })),
    total:Math.round(Q.total * 100) / 100, vat:Math.round(Q.vat * 100) / 100, currency:'GBP',
    photos:S.photos, summary:waText('new'), source:{ page:location.pathname, preset:S.preset || null, area:S.area || null }, hp:S.hp || '' };
}
function quoteData(){
  const p = parsePC(S.pc), Q = quote(), email = S.email.trim();
  return { type:'photo-quote', ref:S.qref, createdAt:new Date().toISOString(),
    customer:Object.assign({ name:S.name.trim(), mobile:S.phone.trim(), notes:S.qtext.trim() }, okEmail(email) ? { email } : {}),
    address:{ line1:'', postcode:p ? p.full : S.pc.trim(), area:areaOf(p) || edgeOf(p) || null, confirmArea:nearby(p), tier:tierOf(p) },
    items:Q.lines.map(l => ({ id:l.it.id, name:l.it.n, qty:l.q, unitPriceIncVat:Math.round(inc(l.it.p) * 100) / 100 })),
    total:Q.any ? Math.round(Q.total * 100) / 100 : 0, currency:'GBP',
    photos:S.qphotos, summary:waText('photo'), source:{ page:location.pathname, preset:S.preset || null, area:S.area || null }, hp:S.hp || '' };
}
const HI = 'Hi ' + CONFIG.brand;
function waText(kind){
  const Q = quote(), p = parsePC(S.pc), slot = SLOTS.find(s => s.id === S.slot);
  const items = Q.any ? 'Items: ' + Q.lines.map(l => l.it.n + (l.q > 1 ? ' x' + l.q : '') + (l.apart ? ' (taken apart)' : '')).join(', ') : '';
  const price = Q.any ? `Price: ${gbp(Q.total)}, ${VATTXT} (${breakdown(Q).map(([a, b]) => a.toLowerCase() + ' ' + b).join(', ')})` : '';
  if (kind === 'photo') return [`${HI}, can you give me a price for this? I'll send the photos here.${S.qref ? ' Ref ' + S.qref + '.' : ''}`, S.qtext.trim() || S.q.trim() ? 'It is: ' + (S.qtext.trim() || S.q.trim()) : '', items,
    p ? 'Postcode: ' + p.full : '', S.name.trim() ? 'Name: ' + S.name.trim() : '', S.phone.trim() ? 'Mobile: ' + S.phone.trim() : '', S.qphotos.length ? `Photos: ${S.qphotos.length}, sending now.` : ''].filter(Boolean).join('\n');
  if (kind === 'area') return [`${HI}, do you collect from ${p ? p.full : 'my postcode'}?`, items, price, floorTxt() ? 'Where: ' + floorTxt() : '', S.date ? 'When: ' + whenTxt(true) : ''].filter(Boolean).join('\n');
  if (kind === 'today') return `${HI}, can you collect today?${items ? '\n' + items : ''}${price ? '\n' + price : ''}${p ? '\nPostcode: ' + p.full : ''}`;
  if (kind === 'help' && !Q.any) return `${HI}, I have a question about a collection.`;
  const ref = S.ref || S.pref;
  const L = [kind === 'new' ? `${HI}, please book this collection. Ref ${ref}.` : ref ? `${HI}, about my booking ${ref}.` : `${HI}, I'd like to book a collection.`];
  if (items) L.push(items);
  if (Q.load) L.push(loadLine(Q));
  if (outsideNames()) L.push('Already outside: ' + outsideNames());
  if (price) L.push(price);
  if (S.addr || (p && p.complete)) L.push('Where: ' + [S.addr, p && p.full].filter(Boolean).join(', ') + (floorTxt() ? ` (${floorTxt()})` : '') + (nearby(p) ? ' (please confirm you cover this postcode)' : ''));
  if (S.step !== 'pick' && S.date) L.push('When: ' + fmt(S.date, { weekday:'short', day:'numeric', month:'short' }) + (slot ? ', ' + (slot.id === 'anytime' ? 'anytime' : slot.t) : ''));
  if (S.name) L.push('Name: ' + S.name);
  if (kind === 'new') { if (S.phone) L.push('Mobile: ' + S.phone.trim()); if (S.email.trim()) L.push('Email: ' + S.email.trim()); if (S.notes.trim()) L.push('Note: ' + S.notes.trim()); if (S.photos.length) L.push(`I'll send ${S.photos.length} photo${S.photos.length > 1 ? 's' : ''} here.`); }
  return L.join('\n');
}
const waLink = text => `https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(text)}`;
function waSheet(kind, title, lead){
  const text = waText(kind === 'fail' ? 'new' : kind === 'qfail' ? 'photo' : kind), sent = kind === 'fail' ? 'wa-sent' : kind === 'qfail' ? 'wa-qsent' : '';
  openSheet('wa', `<h3>${esc(title || 'Send on WhatsApp')}</h3><p>${esc(lead || `Opens WhatsApp with this message, ready to send to ${CONFIG.brand}.`)}</p><div class="bubble" id="waMsg">${esc(text)}</div>
    <div class="acts"><button class="ghostbtn" data-act="copy">${ic('copy-01')}Copy</button><a class="cta" href="${waLink(text)}" target="_blank" rel="noopener"${sent ? ` data-act="${sent}"` : ''}>${ic('whatsapp')}Open WhatsApp</a></div>
    ${kind === 'fail' ? `<button class="ghostbtn plain retry" data-act="book">Try sending again</button>` : kind === 'qfail' ? `<button class="ghostbtn plain retry" data-act="send-quote">Try sending again</button>` : ''}
    <p class="numline">It goes to ${esc(CONFIG.brand)}’s number, <b>${CONFIG.phone}</b>. Or call us on <a href="tel:${CONFIG.tel}">${CONFIG.phone}</a>.</p>`);
}
const qphotosHTML = () => S.qphotos.map((src, i) => `<div class="ph" style="background-image:url('${src}')"><button data-act="rmqph" data-i="${i}" aria-label="Remove photo">${ic('cancel-01')}</button></div>`).join('') + (S.qphotos.length < 6 ? `<button class="chipbtn${S.qphotos.length ? '' : ' big'}" data-act="addqphoto">${ic('camera-01')}${S.qphotos.length ? 'Add more' : 'Add photos'}</button>` : '');
function quoteSheet(what){
  if (what) S.qtext = what; else if (!S.qtext && S.q.trim()) S.qtext = S.q.trim();
  if (S.qsent === 'web') S.qsent = ''; 
  openSheet('quote', quoteInner());
}
function quoteInner(){
  if (S.qsent === 'web') return `${popHead('Sent. Thank you!')}<p class="qdone">We’ll text ${esc(S.phone.trim())} a fixed price, usually within the hour. Ref ${esc(S.qref)}.</p><button class="cta" data-act="close">Done</button>`;
  return `${popHead('Get a fixed price from photos', 'We text you a price, usually within the hour')}
    <div class="photos qphotos" id="qphotos">${qphotosHTML()}</div><div class="ferr" data-for="qphotos"></div>
    <div class="field"><textarea id="qtxt" placeholder="What needs to go? A 3-bed house, a garage, a hot tub…" aria-label="What needs to go">${esc(S.qtext)}</textarea></div>
    <div class="inrow q2">
      <div class="field"><input id="qmob" value="${esc(S.phone)}" placeholder="Mobile" aria-label="Mobile" autocomplete="tel" inputmode="tel"></div>
      <div class="field"><input id="qpc" class="pc" value="${esc(S.pc)}" placeholder="Postcode" aria-label="Postcode" autocomplete="postal-code" autocapitalize="characters" spellcheck="false" maxlength="8"></div>
    </div>
    <div class="ferr" data-for="qmob"></div>
    <input id="qphotoIn" class="vh" type="file" accept="image/*" multiple tabindex="-1" aria-hidden="true">
    <div class="ferr" data-for="quote" role="alert"></div>
    <button class="cta" data-act="send-quote">Send for a price</button>
    <p class="numline">Or <a href="#" data-act="wa-photo">send them on WhatsApp</a>, or call <a href="tel:${CONFIG.tel}">${CONFIG.phone}</a>.</p>`;
}
function fail(key, msg, shakeId){
  $$(`.ferr[data-for="${key}"]`).forEach(e => e.textContent = msg);
  const f = elId(key) || $(`.ferr[data-for="${key}"]`);
  if (f) { if (f.focus) f.focus({ preventScroll:true }); f.scrollIntoView({ block:'center', behavior:reduce ? 'auto' : 'smooth' }); }
  if (shakeId && !reduce) { const s = elId(shakeId); if (s) { s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); } }
}
const clearErr = k => $$(`.ferr[data-for="${k}"]`).forEach(e => e.textContent = '');
const okPhone = v => /^(\+?44|0)7\d{9}$/.test(v.replace(/[\s()-]/g, ''));
const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
function next(){
  closeSheet();
  if (!quote().any) { if (S.step !== 'pick') go('pick'); return; }
  if (S.step === 'pick') return go('where');
  if (S.step === 'where') {
    const p = parsePC(S.pc);
    if (S.where === null) return fail('where', 'Pick where the items are. It changes the price.', 'whereBlk');
    if (!S.date || !dayOpen(S.date)) return fail('date', 'Pick a day.', 'dates');
    if (!S.slot || !slotOpen(S.slot, S.date)) return fail('slot', 'Pick a time.', 'slots');
    if (!p || !p.complete) return fail('pc', 'Enter your full postcode, like SW4 7AA.', 'pcField');
    if (!areaOf(p) && !nearby(p)) { const f = $('#pc'); if (f) f.focus(); const s2 = $('#pcField'); if (s2 && !reduce) { s2.classList.remove('shake'); void s2.offsetWidth; s2.classList.add('shake'); } return; }
    if (!S.addr.trim()) return fail('addr', 'Add your house number and street.');
    return go('book');
  }
}
const e164 = v => { const d = String(v || '').replace(/[^\d+]/g, ''); return d.startsWith('+') ? d : d.startsWith('44') ? '+' + d : d.startsWith('0') ? '+44' + d.slice(1) : ''; };
function push(ev, extra){
  try {
    const ud = {}, ph = e164(S.phone), em = S.email.trim(); if (ph) ud.phone_number = ph; if (okEmail(em)) ud.email = em;
    (window.dataLayer = window.dataLayer || []).push(Object.assign({ event:ev }, extra || {}, Object.keys(ud).length ? { user_data:ud } : {}));
  } catch (e) {}
}
function post(url, data){
  const ctl = 'AbortController' in window ? new AbortController() : null;
  let timer;
  const slow = new Promise((_, no) => { timer = setTimeout(() => { if (ctl) ctl.abort(); no(new Error('timeout')); }, CONFIG.timeoutMs); });
  const req = fetch(url, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(data), signal:ctl ? ctl.signal : undefined })
    .then(r => r.status === 200 ? r.json().catch(() => ({})) : Promise.reject(new Error('HTTP ' + r.status)))
    .then(j => j && j.ok ? (typeof j.ref === 'string' && j.ref ? j.ref : data.ref) : Promise.reject(new Error('not ok')));
  return Promise.race([req, slow]).finally(() => clearTimeout(timer));
}
function book(){
  if (S.ref || S.sending) return;
  closeSheet();
  if (!quote().any) return go('pick');
  if (!checkWhen() || !S.date || !S.slot) return go('where');
  if (!S.name.trim()) return fail('nm', 'Add your name.');
  if (!okPhone(S.phone)) return fail('ph', 'Enter a UK mobile number, like 07700 900123.');
  if (S.email.trim() && !okEmail(S.email.trim())) return fail('em', 'Check the email address, or leave it empty.');
  S.pref = S.pref || makeRef();
  const finish = (ref, how) => {
    S.ref = ref; S.sent = how; S.pref = '';
    push('bm_booking', { booking_ref:S.ref, value:Math.round(quote().total * 100) / 100, currency:'GBP', method:how === 'wa' ? 'whatsapp' : 'online' });
    const w = $(phoneMQ.matches ? '#vdock' : '#vpane');
    if (w && !reduce) { w.classList.add('drive'); setTimeout(() => go('done'), phoneMQ.matches ? 600 : 700); }
    else go('done');
  };
  if (CONFIG.prototype) return finish(S.pref, 'none');
  S.sending = true; busy(true);
  post(CONFIG.submitUrl, bookingData())
    .then(ref => { S.sending = false; busy(false); finish(ref, 'web'); })
    .catch(() => { S.sending = false; busy(false); waSheet('fail', 'We couldn’t send it online', 'Send it to us on WhatsApp instead. Your whole booking is written out below, ready to send.'); });
}
function sentOnWhatsApp(){ if (S.ref) return; const ref = S.pref || makeRef(); closeSheet(); S.ref = ref; S.sent = 'wa'; S.pref = '';
  push('bm_booking', { booking_ref:ref, value:Math.round(quote().total * 100) / 100, currency:'GBP', method:'whatsapp' }); go('done'); }
function sendQuote(){
  if (S.qsending) return;
  if (!S.qphotos.length) return fail('qphotos', 'Add at least one photo. Or send them on WhatsApp.');
  if (!okPhone(S.phone)) return fail('qmob', 'Enter a UK mobile number, like 07700 900123, so we can text the price.');
  S.qref = S.qref || makeRef();
  const done = ref => { S.qref = ref; S.qsent = 'web'; push('bm_photo_quote', { booking_ref:ref }); openSheet('quote', quoteInner()); };
  if (CONFIG.prototype) return done(S.qref);
  S.qsending = true; $$('[data-act="send-quote"]').forEach(b => { b.disabled = true; b.textContent = 'Sending…'; });
  post(CONFIG.quoteUrl, quoteData())
    .then(ref => { S.qsending = false; done(ref); })
    .catch(() => { S.qsending = false; waSheet('qfail', 'We couldn’t send it online', 'Send it on WhatsApp instead, then add your photos in the same chat.'); });
}
function busy(on){ $$('[data-act="book"]').forEach(b => { b.disabled = on; if (on) b.textContent = 'Sending…'; else b.textContent = `Book · ${gbp(quote().total)}`; }); }
function choose(fn){ fn(); clearErr('where'); refreshVan(0); redrawWhere(); }

document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-act],[data-jump]'); if (!b || !mine(b)) return;
  if (b.dataset.jump) { const s = openSec(b.dataset.jump); if (s) s.scrollIntoView({ behavior:reduce ? 'auto' : 'smooth', block:'start' }); return; }
  const act = b.dataset.act, holder = b.closest('[data-tile],[data-id]');
  const id = holder ? (holder.dataset.tile || holder.dataset.id) : null;
  switch (act) {
    case 'inc': return b.classList.contains('add') ? addOne(id, b.querySelector('svg')) : setQty(id, (S.basket[id] || 0) + 1);
    case 'dec': return setQty(id, (S.basket[id] || 0) - 1);
    case 'rm': return setQty(id, 0);
    case 'group': return sizeSheet(GBYID[id], holder);
    case 'qty': return qtySheet(id, holder);
    case 'setqty': setQty(id, +b.dataset.n); closeSheet(); return dip();
    case 'pickSize': if (S.basket[id]) return; addOne(id, b.querySelector('svg')); return closeSheet();
    case 'gminus': { const g = GBYID[id], picked = g.opts.map(([o]) => o).filter(o => S.basket[o]);
      if (picked.length > 1) return sizeSheet(g, holder);
      if (picked.length) setQty(picked[0], S.basket[picked[0]] - 1); return; }
    case 'addall': if (S.listAdded) return;
      S.listSum = Math.round((costOf(Object.fromEntries((S.lastList || []).map(x => [x.it.id, x.qty]))) || 0) * 100) / 100; S.why = 'your list';
      (S.lastList || []).forEach(x => { S.basket[x.it.id] = Math.min(9999, (S.basket[x.it.id] || 0) + x.qty); if (!S.order.includes(x.it.id)) S.order.push(x.it.id); });
      S.listAdded = true; syncTiles(); refreshVan(0); dip(); return renderList();
    case 'clearq': S.q = ''; $('#q').value = ''; b.hidden = true; $('#chipsbar').hidden = false; $('#intro').hidden = false; renderList(); return $('#q').focus();
    case 'showloads': S.q = ''; render(); setTimeout(() => { const s = $('#sec-loads'); if (s) s.scrollIntoView({ block:'start' }); }, 50); return;
    case 'showall': { S.more = true; const y = b.getBoundingClientRect().top; renderList(); const nx = $$('#list .sec')[SHORT.filter(k => k !== 'preset' || S.preset).length]; if (nx) window.scrollBy(0, nx.getBoundingClientRect().top - y); return; }
    case 'next': return next();
    case 'book': return book();
    case 'go': return go(b.dataset.val);
    case 'van-sheet': return vanSheet(false);
    case 'close': return closeSheet();
    case 'where': return choose(() => { const v = b.dataset.val; S.where = v === 'outside' ? 'outside' : +v; S.why = S.where === 5 ? '5th floor+' : floorName(S.where).toLowerCase(); });
    case 'out': return choose(() => { S.out = toggled('out', id); S.why = S.out[id] ? 'outside' : 'inside'; });
    case 'switch-load': return switchLoad();
    case 'undo-load': return undoLoad();
    case 'out-sheet': return outSheet(b);
    case 'apart-more': S.apartAll = true; redrawWhere(); { const m = $$('#whereZone [data-act="apart"]'); if (m[4]) m[4].focus({ preventScroll:true }); } return;
    case 'fold': S.fold = !S.fold; $$('.bdfold').forEach(x => x.setAttribute('aria-expanded', S.fold)); $$('.rfold').forEach(x => { x.hidden = !S.fold; }); return fadeReceipt();
    case 'bfold': S.bfold = !S.bfold; b.setAttribute('aria-expanded', S.bfold); { const f = b.parentElement.querySelector('.bfold'); if (f) f.hidden = !S.bfold; } return;
    case 'apart': return choose(() => { S.apart = toggled('apart', id); S.why = 'taking apart'; });
    case 'date': clearErr('date'); return choose(() => { S.date = b.dataset.val; if (S.stale && S.stale !== 'time') S.stale = ''; if (S.slot && !slotOpen(S.slot, S.date)) S.slot = null; S.why = isSunday(S.date) ? 'Sunday' : fmt(S.date, { weekday:'long' }); });
    case 'slot': clearErr('slot'); return choose(() => { S.slot = b.dataset.val; if (S.stale === 'time') S.stale = ''; S.why = SLOTS.find(x => x.id === S.slot).t.toLowerCase(); });
    case 'again': try { store().removeItem(STORE); } catch (err) {} Object.assign(S, { step:'pick', q:'', basket:{}, order:[], where:null, lift:false, apart:{}, out:{}, asLoad:false, plan:null, date:null, slot:null, notes:'', photos:[], ref:'', pref:'', sent:'', stale:'', fold:false, bfold:false, apartAll:false }); lastQ = null; NI = 0; try { history.replaceState({ bm:'pick', i:0 }, ''); } catch (err) {} return render();
    case 'note': S.noteOpen = true; render(); setTimeout(() => { const t = $('#nt'); if (t) t.focus(); }, 30); return;
    case 'addphoto': { const f = $('#photoIn'); if (f) f.click(); return; }
    case 'rmph': S.photos.splice(+b.dataset.i, 1); $('#photos').innerHTML = photosHTML(); return;
    case 'photo': e.preventDefault(); return quoteSheet(b.dataset.what);
    case 'wa-photo': e.preventDefault(); return waSheet('photo');
    case 'send-quote': return sendQuote();
    case 'addqphoto': { const f = $('#qphotoIn'); if (f) f.click(); return; }
    case 'rmqph': S.qphotos.splice(+b.dataset.i, 1); $('#qphotos').innerHTML = qphotosHTML(); return;
    case 'wa-sent': return sentOnWhatsApp();
    case 'wa-qsent': S.qref = S.qref || makeRef(); push('bm_photo_quote', { booking_ref:S.qref, method:'whatsapp' }); return setTimeout(closeSheet, 300);
    case 'email': S.emailOpen = true; render(); setTimeout(() => { const t = $('#em'); if (t) t.focus(); }, 30); return;
    case 'wa-area': e.preventDefault(); return waSheet('area');
    case 'wa-today': e.preventDefault(); return waSheet('today');
    case 'wa-help': return waSheet('help');
    case 'wa-book': return waSheet('booking');
    case 'wa-new': e.preventDefault(); { S.pref = S.pref || makeRef(); window.open(waLink(waText('new')), '_blank', 'noopener'); return sentOnWhatsApp(); }
    case 'copy': { const t = $('#waMsg').textContent; const sel = () => { const r = document.createRange(); r.selectNodeContents($('#waMsg')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Selected. Copy it from here.'); }; try { navigator.clipboard.writeText(t).then(() => toast('Copied'), sel); } catch (err) { sel(); } return; }
  }
});
document.addEventListener('input', e => {
  const t = e.target; if (!mine(t)) return;
  if (t.id === 'q') { S.q = t.value; const has = !!S.q.trim(); $('.searchhero .clr').hidden = !S.q; $('#chipsbar').hidden = has; $('#intro').hidden = has; return renderList(); }
  if (t.id === 'pc') { S.pc = t.value; save(); clearErr('pc'); const p = parsePC(S.pc), a = areaOf(p); $('#pcOk').innerHTML = a ? ic('checkmark-circle-02') + esc(a) : ''; $('#pcMsg').innerHTML = pcWarn(); return; }
  if (t.id === 'qpc') { S.pc = t.value; save(); return; }
  if (t.id === 'qmob') { S.phone = t.value; save(); return clearErr('qmob'); }
  if (t.id === 'qtxt') { S.qtext = t.value; return; }
  if (t.id === 'em') { S.email = t.value; save(); return clearErr('em'); }
  if (t.id === 'hp') { S.hp = t.value; return; }
  if (t.id === 'addr') { S.addr = t.value; save(); return clearErr('addr'); }
  if (t.id === 'nm') { S.name = t.value; save(); return clearErr('nm'); }
  if (t.id === 'ph') { S.phone = t.value; save(); return clearErr('ph'); }
  if (t.id === 'nt') { S.notes = t.value; save(); return; }
  if (t.id === 'qin') { if (!/\d/.test(t.value)) return; const id = t.closest('[data-id]').dataset.id, n = Math.max(0, Math.min(9999, parseInt(t.value, 10) || 0)); if (n !== (S.basket[id] || 0)) setQty(id, n); return; }
});
document.addEventListener('focusout', e => { if (mine(e.target) && e.target.id === 'qin' && !/\d/.test(e.target.value)) { const h = e.target.closest('[data-id]'); e.target.value = h ? (S.basket[h.dataset.id] || 0) : 0; } });
document.addEventListener('change', e => {
  const t = e.target; if (!mine(t)) return;
  if (t.id === 'lift') return choose(() => { S.lift = t.checked; S.why = S.lift ? 'lift' : 'no lift'; });
  if (t.id === 'qphotoIn') { clearErr('qphotos'); Array.from(t.files || []).filter(f => f.type.startsWith('image/')).slice(0, 6 - S.qphotos.length).forEach(f => shrink(f, url => { if (S.qphotos.length < 6) { S.qphotos.push(url); const q = $('#qphotos'); if (q) q.innerHTML = qphotosHTML(); } })); t.value = ''; return; }
  if (t.id === 'photoIn') { Array.from(t.files || []).filter(f => f.type.startsWith('image/')).slice(0, 4 - S.photos.length).forEach(f => shrink(f, url => { if (S.photos.length < 4) { S.photos.push(url); $('#photos').innerHTML = photosHTML(); } })); t.value = ''; }
});
function shrink(file, done){
  const r = new FileReader();
  r.onload = () => { const im = new Image();
    im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      try { c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); done(c.toDataURL('image/jpeg', 0.82)); } catch (e) { done(r.result); } };
    im.onerror = () => done(r.result); im.src = r.result; };
  r.readAsDataURL(file);
}
document.addEventListener('keydown', e => {
  if (/^Arrow(Left|Right|Up|Down)$/.test(e.key) && mine(e.target) && e.target.getAttribute && e.target.getAttribute('role') === 'radio') {
    const g = e.target.closest('[role="radiogroup"]'), rs = g ? [...g.querySelectorAll('[role="radio"]:not([disabled])')] : [], i = rs.indexOf(e.target);
    if (i >= 0) { e.preventDefault(); const n = rs[(i + (/Left|Up/.test(e.key) ? -1 : 1) + rs.length) % rs.length]; n.click(); const m = $(`[role="radio"][data-act="${n.dataset.act}"][data-val="${n.dataset.val}"]`); if (m) m.focus(); } return;
  }
  if (e.key === 'Escape') { const nt = $('#notes'); if (host().innerHTML) closeSheet(); else if (nt && !nt.hidden) { nt.hidden = true; document.body.style.overflow = ''; } }
  if (!mine(e.target)) return;
  if (e.key === 'Enter' && e.target.id === 'q') { e.preventDefault(); e.target.blur(); }
  if (e.key === 'Enter' && e.target.closest && e.target.closest('.field') && e.target.tagName === 'INPUT') { e.preventDefault(); if (e.target.closest('#sheetHost')) { if (host().dataset.kind === 'quote') sendQuote(); return; } S.step === 'book' ? book() : next(); }
});
phoneMQ.addEventListener('change', () => { closeSheet(); refreshVan(0); });
let toastT;
function toast(msg, label, fn){ $$('.toast').forEach(t => t.remove()); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  if (label) { const b = document.createElement('button'); b.textContent = label; b.addEventListener('click', () => { t.remove(); fn(); }); t.appendChild(b); }
  LAYER.appendChild(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), label ? 4000 : 2200); }

window.BM = { add:(id, n = 1) => { for (let i = 0; i < n; i++) addOne(id); }, setQty:(id, n) => setQty(id, n), step:s => { S.step = s; render(); }, set:(k, v) => { S[k] = v; refreshVan(0); if (S.step === 'where') redrawWhere(); }, quote, quoteIf, breakdown, commitIf:change => { const Q = quoteIf(change); if (Q.alt) S.plan = Q.alt.plan; return Q.total; },
  groupSheet:id => sizeSheet(GBYID[id], $(`[data-tile="${id}"]`)), qtySheet:id => qtySheet(id, $(`[data-tile="${id}"]`)), state:() => S, data:() => bookingData(), quoteData:() => quoteData(), slots:SLOTS, rules:RULES };
const DEFS = '';
let inView = true;
function mount(){
  ROOT = document.getElementById('bm-book'); if (!ROOT || ROOT.dataset.bmReady) return; ROOT.dataset.bmReady = '1';
  EMBED = !ROOT.hasAttribute('data-standalone');
  ROOT.classList.add('bmb'); ROOT.classList.toggle('bmb-embed', EMBED);
  const ds = ROOT.dataset, slug = v => String(v || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let qs = null; try { qs = new URLSearchParams(location.search); } catch (e) {}
  const preset = ds.preset || (qs && qs.get('preset')) || '', area = ds.area || (qs && qs.get('area')) || '';
  if (PRESETS[preset]) S.preset = preset;
  if (ds.headline) S.headline = ds.headline;
  if (ds.sub) S.sub = ds.sub;
  const hash = slug(location.hash.slice(1)), parts = hash.split('-');
  const town = [slug(area), hash, ...parts.map((_, i) => parts.slice(0, i + 1).join('-')).reverse()].find(k => k && TOWNS[k]);
  if (town) { S.area = TOWNS[town][0]; S.areaTier = TOWNS[town][1]; }
  ROOT.innerHTML = `${DEFS}<div class="shell"><section class="panel" id="panel"></section><aside class="vanpane" id="vanpane" aria-label="Your load"></aside></div><div class="vh" id="live" aria-live="polite"></div>`;
  LAYER = document.createElement('div'); LAYER.className = 'bmb bmb-layer';
  LAYER.innerHTML = `<div class="dock" id="dock" hidden></div><div id="sheetHost"></div>`;
  document.body.appendChild(LAYER);
  restore();
  const st0 = history.state;
  if (S.ref) { try { history.replaceState({ bm:'done', i:0 }, ''); } catch (e) {} }
  else if (st0 && st0.bm && st0.bm !== 'done' && Object.keys(S.basket).length) { S.step = st0.bm; NI = st0.i || 0; } else { try { history.replaceState({ bm:'pick', i:0 }, ''); } catch (e) {} }
  render();
  const sec = parts.find(h => SECTIONS.some(([k]) => k === h));
  if (sec) setTimeout(() => { const s = openSec(sec); if (s) s.scrollIntoView({ block:'start' }); }, 60);
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { inView = e.isIntersecting; renderDock(quote(), null, null); }).observe(ROOT);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

})();
