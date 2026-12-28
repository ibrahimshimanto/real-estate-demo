/* Every home the search can find. Taken from the CPDL project page.
   id: picture name (img/sc-ID.webp in colour, img/sl-ID.webp as a drawing), slug: address of its page,
   h: height beside the tallest home (1), r: picture width divided by height.
   sky: light behind it on the All projects page (day, dusk, evening, and morning for Chattogram), cut: 1 when the picture ends at the building's side.
   A new project is one more line. Leave out `place` when the area is not confirmed. */
const PROJECTS=[
 {id:'charukabya',slug:'charukabya',name:'Charukabya',type:'Residential',city:'Chattogram',stage:'Completed',place:'O.R. Nizam Road',h:.76,r:.791,sky:'morning'},
 {id:'sq',slug:'sq-joljhiri',name:'SQ Joljhiri',type:'Residential',city:'Chattogram',stage:'Ongoing',place:'Firingeebazaar',h:.75,r:.769,sky:'dusk',cut:1},
 {id:'ayesha',slug:'ayesha-icon',name:'Ayesha Icon',type:'Residential',city:'Chattogram',stage:'Ongoing',place:'Jamal Khan',h:1,r:.533,sky:'day'},
 {id:'dokhinayan',slug:'dokhinayan',name:'Dokhinayan',type:'Brand Residence',city:'Chattogram',stage:'Ongoing',h:.84,r:.639,sky:'evening',cut:1},
 {id:'celestia',slug:'celestia',name:'Celestia',type:'Brand Residence',city:'Dhaka',stage:'Ongoing',h:.35,r:2.22,sky:'day'},
 {id:'abode',slug:'abode',name:'Abode',type:'Brand Residence',city:'Dhaka',stage:'Completed',h:.71,r:.872,sky:'dusk'},
 {id:'chandralok',slug:'chandralok',name:'Chandralok',type:'Brand Residence',city:'Chattogram',stage:'Completed',h:.82,r:.714,sky:'day'},
 {id:'nandan',slug:'nandan-valley',name:'Nandan Valley',type:'Brand Residence',city:'Chattogram',stage:'Completed',h:.6,r:1.002,sky:'evening',cut:1},
 {id:'cloud9',slug:'cloud-9',name:'Cloud 9',type:'Brand Residence',city:'Chattogram',stage:'Completed',h:.63,r:.994,sky:'morning'},
 {id:'anindya',slug:'anindya-arcade',name:'Anindya Arcade',type:'Brand Residence',city:'Dhaka',stage:'Ongoing',h:.75,r:.816,sky:'dusk'},
 {id:'karims',slug:'karims-aronnyok',name:'Karim’s Aronnyok',type:'Brand Residence',city:'Chattogram',stage:'Ongoing',h:.79,r:.744,sky:'day'},
 /* made-up homes, only here to try a longer list: remove every line with demo:1 before launch */
 {id:'akash',slug:'akashlina',name:'Akashlina',type:'Residential',city:'Dhaka',stage:'Ongoing',place:'Gulshan',h:0.97,r:0.615,sky:'day',demo:1},
 {id:'jora',slug:'jugolbondi',name:'Jugolbondi',type:'Brand Residence',city:'Chattogram',stage:'Ongoing',place:'Khulshi',h:0.9,r:0.806,sky:'dusk',demo:1},
 {id:'shishir',slug:'shishirbindu',name:'Shishirbindu',type:'Residential',city:'Chattogram',stage:'Completed',place:'Nasirabad',h:0.8,r:0.779,sky:'evening',cut:1,demo:1},
 {id:'swarna',slug:'swarnalata',name:'Swarnalata',type:'Residential',city:'Dhaka',stage:'Completed',place:'Banani',h:0.86,r:0.634,sky:'day',demo:1},
 {id:'jhinuk',slug:'jhinukmala',name:'Jhinukmala',type:'Residential',city:'Chattogram',stage:'Ongoing',place:'Halishahar',h:0.5,r:1.206,sky:'dusk',cut:1,demo:1},
 {id:'megh',slug:'meghmollar',name:'Meghmollar',type:'Brand Residence',city:'Dhaka',stage:'Ongoing',place:'Bashundhara',h:0.93,r:0.881,sky:'evening',demo:1},
 {id:'neel',slug:'nilanjona',name:'Nilanjona',type:'Brand Residence',city:'Chattogram',stage:'Completed',place:'Agrabad',h:0.84,r:0.783,sky:'morning',demo:1},
 {id:'chhaya',slug:'chhayanir',name:'Chhayanir',type:'Residential',city:'Dhaka',stage:'Completed',place:'Uttara',h:0.6,r:0.953,sky:'day',demo:1},
 {id:'dighi',slug:'nilambori',name:'Nilambori',type:'Brand Residence',city:'Chattogram',stage:'Ongoing',place:'Panchlaish',h:0.55,r:1.074,sky:'dusk',cut:1,demo:1}];
/* All projects page: which homes come first there. The first one that fits the search leads the page; homes not named here follow in the order above. */
const ORDER=['anindya','ayesha','sq','dokhinayan','chandralok','abode','karims','nandan','celestia','cloud9','charukabya'];
