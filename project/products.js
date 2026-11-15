/* Product catalogue for Cast & Reel.
   Product names, sizes, prices and review scores are based on real product listings
   checked on 26 Oct 2026. Prices and ratings can change; products without reviews
   are explicitly shown as unrated rather than being given an invented score. */
const CURRENCY = 'RM';

const PRODUCTS = [
  // Real fishing rods and rod/reel combo. Every product has its own product photo.
  { 
id:'rod1',
cat:'rod',
name:'RYOKU RK 662MHS 12-25LB SPINNING ROD',
brand:'Seahawk',
price:105.00,
sizes:['2.0 m'],
rating:null,
reviews:0,
image:'images/rod1.png',
},

  {
id:'rod2',
cat:'rod', 
name:'STRIKER 662MHS 12-25LB SPINNING ROD', 
brand:'Seahawk', 
price:152.00, 
sizes:['2.0 m'], 
rating:null, 
reviews:0, 
image:'images/rod2.png', 
},

  {
 id:'rod3', 
cat:'rod', 
name:'HARIMAU POWER HPS 662MHS 15-30LB SPINNING ROD', 
brand:'Seahawk', 
price:70.00, 
sizes:['2.0 m'], 
rating:null, 
reviews:0, 
image:'images/rod3.png', 
},

  { 
id:'rod4', 
cat:'rod', 
name:'TOURNAMENT PRO TP 722XHS 30LB-50LB SPINNING ROD', 
brand:'Seahawk', 
price:240.00, 
sizes:['2.2 m'], 
rating:null, 
reviews:0, 
image:'images/rod4.png', 
},

  { 
id:'rod5', 
cat:'rod', 
name:'FISHING COMBO RESIFIGHT 100 COMPACT 2.40', 
brand:'Caperlan', 
price:99.00, 
sizes:['2.4 m'], 
rating:4.2, 
reviews:246, 
image:'images/rod5.png',
},

  { 
id:'rod6', 
cat:'rod', 
name:'Lure fishing rod and reel set WXM 100 Spinning 2.40 MH 10-30 g', 
brand:'Caperlan', 
price:119.00, 
sizes:['2.4 m'], 
rating:4.7, 
reviews:21, 
image:'images/rod6.png',
},

  // Real fishing lures. Weight/length, price and review score match their listings.

  { 
id:'bait1', 
cat:'bait', 
name:'CN Kit Soft Frogs', 
brand:'Caperlan', 
price:25.00, 
sizes:['Fixed'], 
rating:4.6, 
reviews:11, 
image:'images/bait1.png', 
},

{ 
id:'bait2', 
cat:'bait', 
name:'Lure fishing at sea CASTING JIG BIASTOS ASSIST 20 g - mullet', 
brand:'Caperlan', 
price:15.00, 
sizes:['Fixed'], 
rating:4.7, 
reviews:103, 
image:'images/bait2.png', 
},

{ 
id:'bait3', 
cat:'bait', 
name:'Sea Lure Fishing EXOFLY 130 F Blue', 
names:[
'Sea Lure Fishing EXOFLY 130 F Blue',
'Sea Lure Fishing EXOFLY 130 F Blanc',
],
brand:'Caperlan', 
price:39.00, 
colors:['Blue', 'Blanc'],
sizes:['Fixed'], 
rating:4.7, 
reviews:37, 
image:'images/bait3.png', 
images:[
'images/bait3.png',
'images/bait3Blanc.png',
]
},


{ 
id:'bait4', 
cat:'bait', 
name:'Lure fishing at sea Casting jig BIASTOS 10 g - pink', 
names:[
'Lure fishing at sea Casting jig BIASTOS 10 g - pink',
'Lure fishing at sea Casting jig BIASTOS 10 g - blue',
],
brand:'Caperlan',  
price:9.00,
colors:['Pink', 'Blue'],
sizes:['10 g'],
rating:4.6, 
reviews:132,
image:'images/bait4-10g-pink.png', 
images:[
'images/bait4-10g-pink.png',
'images/bait4-10g-blue.png'
]
},

{ 
id:'bait5', 
cat:'bait', 
name:'Lure fishing at sea Casting jig BIASTOS 40 g - pink', 
names:[
'Lure fishing at sea Casting jig BIASTOS 40 g - pink',
'Lure fishing at sea Casting jig BIASTOS 40 g - blue',
],
brand:'Caperlan',  
price:9.00,
colors:['Pink', 'Blue'],
sizes:['40 g'],
rating:4.6, 
reviews:132,
image:'images/bait4-40g-pink.png', 
images:[
'images/bait4-40g-pink.png',
'images/bait4-40g-blue.png'
]
},

{ 
id:'bait6', 
cat:'bait', 
name:'Lure fishing at sea Casting jig BIASTOS 20 g - pink', 
names:[
'Lure fishing at sea Casting jig BIASTOS 20 g - pink',
'Lure fishing at sea Casting jig BIASTOS 20 g - blue',
],
brand:'Caperlan',  
price:9.00,
colors:['Pink', 'Blue'],
sizes:['20 g'],
rating:4.6, 
reviews:132,
image:'images/bait4-20g-pink.png', 
images:[
'images/bait4-20g-pink.png',
'images/bait4-20g-blue.png'
]
}
];
