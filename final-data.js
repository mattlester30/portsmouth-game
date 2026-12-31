window.PF_DATA={
version:6,startYear:1970,endYear:2020,
districts:{
 downtown:{name:'Downtown / Boneyfiddle',storefronts:58,vacant:9,commercialAcres:3,industrialAcres:0,housing:{executive:40,single:760,apartments:310,manufactured:0},desirability:66,infrastructure:72},
 north:{name:'North End',storefronts:18,vacant:2,commercialAcres:8,industrialAcres:0,housing:{executive:220,single:2030,apartments:410,manufactured:80},desirability:72,infrastructure:70},
 newboston:{name:'New Boston / Steel District',storefronts:32,vacant:4,commercialAcres:9,industrialAcres:16,housing:{executive:30,single:1420,apartments:380,manufactured:120},desirability:59,infrastructure:69},
 shawnee:{name:'River / Future Shawnee District',storefronts:14,vacant:3,commercialAcres:7,industrialAcres:0,housing:{executive:35,single:585,apartments:250,manufactured:0},desirability:65,infrastructure:66},
 east:{name:'East End / Sciotoville',storefronts:29,vacant:5,commercialAcres:11,industrialAcres:8,housing:{executive:50,single:1750,apartments:420,manufactured:160},desirability:61,infrastructure:65},
 industrial:{name:'Industrial / Rail Corridor',storefronts:5,vacant:1,commercialAcres:4,industrialAcres:34,housing:{executive:0,single:160,apartments:40,manufactured:30},desirability:42,infrastructure:70}
},
market:{departmentStore:4,grocery:11,pharmacy:8,hardwareHome:7,restaurantFast:18,restaurantSitDown:24,bankFinance:6,hotel:5,localSpecialty:28},
businesses:[
{id:'sears',name:'Sears',category:'departmentStore',district:'downtown',jobs:105,health:82,tier:'regional',local:false,historical:true},
{id:'penney',name:'J.C. Penney',category:'departmentStore',district:'downtown',jobs:82,health:80,tier:'regional',local:false,historical:true},
{id:'martings',name:"Marting's",category:'departmentStore',district:'downtown',jobs:115,health:87,tier:'regional',local:true,historical:true},
{id:'patsys',name:"Patsy's Inn",category:'restaurantSitDown',district:'downtown',jobs:18,health:78,tier:'local',local:true,historical:true},
{id:'dari',name:'2nd Street Dari Cream',category:'restaurantFast',district:'downtown',jobs:10,health:76,tier:'local',local:true,historical:true},
{id:'nbank',name:'National Bank of Portsmouth',category:'bankFinance',district:'north',jobs:65,health:84,tier:'regional',local:true,historical:true}
],
employers:[
{id:'cyclops',name:'Empire-Detroit Steel / Cyclops',sector:'steel',district:'newboston',jobs:2200,risk:38,relationship:60,facility:74,wage:82,status:'Major anchor',historical:true},
{id:'williams',name:'Williams Manufacturing',sector:'shoes',district:'east',jobs:850,risk:42,relationship:55,facility:68,wage:70,status:'Major employer',historical:true},
{id:'harbison',name:'Harbison-Walker Refractories',sector:'materials',district:'industrial',jobs:520,risk:35,relationship:50,facility:70,wage:75,status:'Operating',historical:true},
{id:'dayton',name:'Dayton-Walther Portsmouth Division',sector:'manufacturing',district:'industrial',jobs:430,risk:32,relationship:50,facility:72,wage:73,status:'Operating',historical:true},
{id:'osco',name:'OSCO Industries / Portsmouth Casting',sector:'foundry',district:'industrial',jobs:360,risk:36,relationship:50,facility:69,wage:74,status:'Operating',historical:true}
],
schools:{portsmouth:{name:'Portsmouth City Schools',enrollment:6200,relationship:70},newboston:{name:'New Boston Schools',enrollment:1200,relationship:66},clay:{name:'Clay Schools',enrollment:900,relationship:62},east:{name:'East / Sciotoville Schools',enrollment:1500,relationship:64}},
institutions:{
 shawnee:{name:'OU-Portsmouth / Scioto Technical roots',stage:'pre-merger',enrollment:1600,jobs:220,campus:45,relationship:60,programs:['General Studies','Technical Training'],football:false,footballCampaign:0},
 healthcare:{name:'Scioto Memorial / local hospitals',stage:'separate hospitals',jobs:1100,capacity:65,relationship:65}
},
infrastructure:{
 grantBridge:{name:'U.S. Grant Bridge',condition:72,importance:100},
 perkinsBridge:{name:'Carl Perkins Bridge',condition:86,importance:92},
 streets:{name:'Local Streets',condition:68,importance:85},
 sewer:{name:'Sewer System',condition:64,total:42,used:14,importance:95},
 floodwall:{name:'Floodwall',condition:82,importance:100},
 parks:{name:'Parks & Recreation',condition:61,importance:65},
 spartan:{name:'Spartan Stadium',condition:72,importance:62},
 riverfront:{name:'Ohio Riverfront',condition:58,importance:70}
},
transport:{
 sr32:{name:'SR 32 / Appalachian Highway Access',progress:8,status:'Advocacy'},
 bypass:{name:'Portsmouth Bypass',progress:0,status:'Concept'},
 interstate:{name:'Interstate Connection Campaign',progress:0,status:'Not established'}
},
community:{youthOpportunity:58,recreation:55,mentalHealth:42,familyStability:72,communityConnection:66,treatment:20,prescriptionRisk:2,drugAvailability:4,enforcement:58,overdoses:0,resilience:60},
civic:{riverDays:{strength:78,tourism:55},riverfrontIdentity:70,tourismBrand:'Industrial River City'},
politics:{capital:55,ethics:88,exposure:4,officials:[
{id:'city',name:'Portsmouth City Council',level:'Local',relationship:72},
{id:'county',name:'Scioto County Commissioners',level:'County',relationship:68},
{id:'riffe',name:'Vern Riffe — Ohio House',level:'State',relationship:78},
{id:'governor',name:'Governor / Ohio Administration',level:'State',relationship:55},
{id:'federal',name:'Federal Delegation',level:'Federal',relationship:52},
{id:'labor',name:'Organized Labor',level:'Labor',relationship:78},
{id:'business',name:'Business Leadership',level:'Civic',relationship:74}
]},
recruitmentEras:[
{from:1970,to:1984,types:['heavyManufacturing','supplier','chemicals','warehousing','distribution']},
{from:1985,to:1994,types:['lightManufacturing','autoSupplier','distribution','healthServices','backOffice']},
{from:1995,to:2004,types:['advancedManufacturing','medicalSupplies','telecom','logistics','professionalServices']},
{from:2005,to:2014,types:['medicalDevices','healthServices','itData','advancedMaterials','foodProcessing','ecommerceLogistics']},
{from:2015,to:2020,types:['softwareIT','digitalHealth','biomedical','robotics','renewableSupply','professionalServices']}
],
recruitTypes:{
heavyManufacturing:{label:'Heavy manufacturer',jobs:320,industrial:10,sewer:8,cost:.18,baseChance:.45,sector:'manufacturing'},
supplier:{label:'Supplier / light manufacturer',jobs:160,industrial:6,sewer:5,cost:.12,baseChance:.62,sector:'manufacturing'},
chemicals:{label:'Chemical / materials plant',jobs:220,industrial:8,sewer:10,cost:.15,baseChance:.48,sector:'materials'},
warehousing:{label:'Warehousing employer',jobs:120,industrial:7,sewer:3,cost:.1,baseChance:.7,sector:'distribution'},
distribution:{label:'Distribution employer',jobs:140,industrial:7,sewer:4,cost:.1,baseChance:.7,sector:'distribution'},
lightManufacturing:{label:'Light manufacturer',jobs:180,industrial:6,sewer:5,cost:.12,baseChance:.62,sector:'manufacturing'},
autoSupplier:{label:'Auto supplier',jobs:240,industrial:8,sewer:6,cost:.15,baseChance:.52,sector:'manufacturing'},
healthServices:{label:'Healthcare services',jobs:140,commercial:3,sewer:5,cost:.12,baseChance:.62,sector:'healthcare'},
backOffice:{label:'Back-office services',jobs:110,commercial:2,sewer:3,cost:.1,baseChance:.58,sector:'professional'},
advancedManufacturing:{label:'Advanced manufacturer',jobs:220,industrial:7,sewer:6,cost:.16,baseChance:.5,sector:'advanced'},
medicalSupplies:{label:'Medical supplies',jobs:180,industrial:6,sewer:5,cost:.14,baseChance:.54,sector:'medical'},
telecom:{label:'Telecom / call center',jobs:130,commercial:3,sewer:3,cost:.12,baseChance:.58,sector:'professional'},
logistics:{label:'Logistics employer',jobs:180,industrial:8,sewer:4,cost:.13,baseChance:.65,sector:'distribution'},
professionalServices:{label:'Professional services',jobs:100,commercial:2,sewer:2,cost:.11,baseChance:.55,sector:'professional'},
medicalDevices:{label:'Medical devices',jobs:210,industrial:6,sewer:5,cost:.16,baseChance:.5,sector:'medical'},
itData:{label:'IT / data services',jobs:120,commercial:2,sewer:4,cost:.14,baseChance:.48,sector:'technology'},
advancedMaterials:{label:'Advanced materials',jobs:220,industrial:7,sewer:7,cost:.16,baseChance:.5,sector:'advanced'},
foodProcessing:{label:'Food processing',jobs:190,industrial:7,sewer:8,cost:.14,baseChance:.56,sector:'manufacturing'},
ecommerceLogistics:{label:'E-commerce logistics',jobs:190,industrial:9,sewer:4,cost:.14,baseChance:.64,sector:'distribution'},
softwareIT:{label:'Software / IT',jobs:95,commercial:2,sewer:2,cost:.13,baseChance:.45,sector:'technology'},
digitalHealth:{label:'Digital health',jobs:120,commercial:2,sewer:3,cost:.14,baseChance:.48,sector:'medical'},
biomedical:{label:'Biomedical manufacturing',jobs:190,industrial:6,sewer:6,cost:.17,baseChance:.46,sector:'medical'},
robotics:{label:'Robotics / advanced manufacturing',jobs:200,industrial:6,sewer:5,cost:.17,baseChance:.44,sector:'advanced'},
renewableSupply:{label:'Renewable-energy supply chain',jobs:200,industrial:7,sewer:5,cost:.16,baseChance:.5,sector:'advanced'}
}
};