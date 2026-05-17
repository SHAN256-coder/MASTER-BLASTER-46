import { useState, useEffect, useRef } from "react";

const Y = "var(--dtms-accent, #F5C100)", BK = "#0C0C0C";
const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
const THEMES = {
  yellow: { name: "Yellow + white", accent: "#F5C100" },
  blue: { name: "Blue + white", accent: "#2563EB" },
  pink: { name: "Pink + white", accent: "#EC4899" },
};
const LOCATE_APP_LINK = "https://play.google.com/store/apps/details?id=com.track.gt";
const LOCATE_GUIDE = [
  {img:asset("locate/locate-1.jpeg"), title:"Find the Locate app", body:"Look for the yellow location icon named The Locate."},
  {img:asset("locate/locate-2.jpeg"), title:"Download or open", body:"Tap Install from Play Store. If it is already installed, tap Open."},
  {img:asset("locate/locate-3.jpeg"), title:"Login screen", body:"Open the app and enter the login details shared by the transport team."},
  {img:asset("locate/locate-4.jpeg"), title:"Open dashboard", body:"After login, open the Locate Dashboard and select Location service."},
  {img:asset("locate/locate-5.jpeg"), title:"Check vehicle status", body:"Use the dashboard to see running, idle, unreachable, and all vehicle counts."},
  {img:asset("locate/locate-6.jpeg"), title:"Track live location", body:"Select the assigned vehicle to view its current map location."},
  {img:asset("locate/locate-7.jpeg"), title:"Use side menu", body:"Open the menu for vehicle list, notifications, settings, search vehicle, and support."},
];
const BUS_GALLERY = [
  {type:"image", src:asset("locate/gallery-1.jpeg"), title:"Dhaanish Chennai Transport"},
  {type:"image", src:asset("locate/gallery-2.jpeg"), title:"Smart Campus Transport"},
  {type:"video", src:asset("locate/bus-video-26.mp4"), title:"Bus 26 Video"},
  {type:"video", src:asset("locate/bus-26.mp4"), title:"Bus 26 Journey"},
];

const TR = {
  en: {
    appName:"DTMS", appSub:"Dhaanish Transport Management System", college:"Dhaanish Ahmed College of Engineering",
    signIn:"Sign In", signOut:"Sign Out", username:"Username", password:"Password",
    dashboard:"Dashboard", busRoutes:"Bus Routes", myRoute:"My Route", feedback:"Feedback",
    busUpdates:"Bus Updates", noticeBoard:"Notice Board", settings:"Settings", fleet:"Fleet",
    drivers:"Drivers", reports:"Reports", totalBuses:"Total Buses", totalStops:"Total Stops",
    earliestBus:"Earliest Bus", activeRoutes:"Active Routes", driver:"Driver", phone:"Phone",
    vehicle:"Vehicle", route:"Route", departs:"Departs", arrives:"Arrives", stops:"Stops",
    collegeArrival:"College Arrival", firstPickup:"First Pickup", boardingPoints:"Boarding Points",
    viewSchedule:"View Schedule →", tapSchedule:"Tap for schedule →", active:"Active",
    language:"Language", saveChanges:"Save Changes", cancel:"Cancel",
    submitFeedback:"Submit Feedback", yourExperience:"Describe your experience…",
    rating:"Rating (Stars)", attachPhotos:"Attach Photos (max 3)", addPhoto:"+ Add Photo",
    feedbackSubmitted:"Feedback submitted!", selectRoute:"Select Route",
    postUpdate:"Post Bus Update", issueType:"Issue Type", issueDetails:"Details", postNow:"Post Update",
    accident:"Accident 🚨", late:"Late 🕐", puncture:"Tyre Puncture 🔴", breakdown:"Breakdown 🔧", other:"Other ℹ️",
    addNotice:"Add Notice", noticeTitle:"Title", noticeBody:"Notice content…",
    expiresOn:"Expires", postNotice:"Post", deleteNotice:"Delete",
    noNotices:"No notices yet.", noUpdates:"No updates yet.", search:"Search…",
    name:"Full Name", cls:"Class", section:"Section", dept:"Department",
    busPoint:"Bus Boarding Point", busNo:"Bus Number",
    next:"Next →", prev:"← Back", finish:"Get Started →", callDriver:"Call Driver",
    postedBy:"Posted by", at:"at", deleteUpdate:"Delete",
    invalidCreds:"Invalid credentials.", demoHint:"admin/admin123 · student/student123 · faculty/faculty123",
    feedbackNote:"Feedback visible to Admin only.", busBoardingTime:"Your Boarding Time",
    selectExperience:"Select experience type:",
    exp1:"Inconvenience using speaker in bus", exp2:"Seat availability / comfort issue",
    exp3:"Driver behaviour", exp4:"Bus cleanliness", exp5:"Bus delay / late arrival",
    exp6:"Overcrowding", exp7:"Other issue",
    legal:"Legal", termsConditions:"Terms & Conditions", privacyPolicy:"Privacy Policy",
    agreeTerms:"I agree to the Terms & Privacy Policy", agreedOn:"Agreed on", lastUpdated:"Last updated",
    mobile:"Mobile Number", gender:"Gender", passedOut:"Passed Out Year", profilePhoto:"Profile Picture",
  },
  ta: {
    appName:"DTMS", appSub:"தாணிஷ் போக்குவரத்து மேலாண்மை அமைப்பு", college:"தாணிஷ் அஹ்மட் பொறியியல் கல்லூரி",
    signIn:"உள்நுழை", signOut:"வெளியேறு", username:"பயனர் பெயர்", password:"கடவுச்சொல்",
    dashboard:"டாஷ்போர்டு", busRoutes:"பேருந்து வழிகள்", myRoute:"என் வழி", feedback:"கருத்து",
    busUpdates:"பேருந்து புதுப்பிப்புகள்", noticeBoard:"அறிவிப்பு பலகை", settings:"அமைப்புகள்",
    fleet:"வாகனங்கள்", drivers:"ஓட்டுனர்கள்", reports:"அறிக்கைகள்",
    totalBuses:"மொத்த பேருந்துகள்", totalStops:"மொத்த நிறுத்தங்கள்", earliestBus:"முதல் பேருந்து", activeRoutes:"செயல் வழிகள்",
    driver:"ஓட்டுனர்", phone:"தொலைபேசி", vehicle:"வாகனம்", route:"வழி",
    departs:"புறப்படும்", arrives:"வருகிறது", stops:"நிறுத்தங்கள்", collegeArrival:"கல்லூரி வருகை",
    firstPickup:"முதல் நிறுத்தம்", boardingPoints:"ஏற்றும் இடங்கள்",
    viewSchedule:"அட்டவணை பார் →", tapSchedule:"தட்டவும் →", active:"செயலில்",
    language:"மொழி", saveChanges:"சேமி", cancel:"ரத்து",
    submitFeedback:"கருத்து சமர்ப்பி", yourExperience:"உங்கள் அனுபவம்…",
    rating:"மதிப்பீடு", attachPhotos:"படங்கள் இணை", addPhoto:"+ படம்",
    feedbackSubmitted:"சமர்ப்பிக்கப்பட்டது!", selectRoute:"வழி தேர்ந்தெடு",
    postUpdate:"புதுப்பிப்பு இடு", issueType:"சிக்கல் வகை", issueDetails:"விவரம்", postNow:"இடு",
    accident:"விபத்து 🚨", late:"தாமதம் 🕐", puncture:"பஞ்சர் 🔴", breakdown:"கேடு 🔧", other:"மற்றவை ℹ️",
    addNotice:"அறிவிப்பு சேர்", noticeTitle:"தலைப்பு", noticeBody:"உள்ளடக்கம்…",
    expiresOn:"காலாவதி", postNotice:"இடு", deleteNotice:"நீக்கு",
    noNotices:"அறிவிப்புகள் இல்லை.", noUpdates:"புதுப்பிப்புகள் இல்லை.", search:"தேடு…",
    name:"முழு பெயர்", cls:"வகுப்பு", section:"பிரிவு", dept:"துறை",
    busPoint:"ஏறும் இடம்", busNo:"பேருந்து எண்",
    next:"அடுத்து →", prev:"← திரும்பு", finish:"தொடங்கு →", callDriver:"அழை",
    postedBy:"இடுகையிட்டவர்", at:"மணிக்கு", deleteUpdate:"நீக்கு",
    invalidCreds:"தவறான தகவல்.", demoHint:"admin/admin123 · student/student123 · faculty/faculty123",
    feedbackNote:"நிர்வாகிக்கு மட்டுமே.", busBoardingTime:"உங்கள் ஏறும் நேரம்",
    selectExperience:"அனுபவ வகை:",
    exp1:"ஸ்பீக்கர் சிரமம்", exp2:"ஆண் பெண் அமர்வு", exp3:"ஓட்டுனர் நடத்தை",
    exp4:"சுத்தம்", exp5:"தாமதம்", exp6:"அதிக கூட்டம்", exp7:"மற்ற சிக்கல்",
    legal:"சட்டம்", termsConditions:"விதிமுறைகள்", privacyPolicy:"தனியுரிமை கொள்கை",
    agreeTerms:"விதிமுறைகள் & தனியுரிமைக்கு ஒப்புக்கொள்கிறேன்", agreedOn:"ஒப்புக்கொண்ட தேதி", lastUpdated:"கடைசியாக புதுப்பிக்கப்பட்டது",
  },
  te: {
    appName:"DTMS", appSub:"ధానిష్ రవాణా నిర్వహణ వ్యవస్థ", college:"ధానిష్ అహ్మద్ ఇంజనీరింగ్ కళాశాల",
    signIn:"లాగిన్", signOut:"లాగవుట్", username:"వినియోగదారు పేరు", password:"పాస్వర్డ్",
    dashboard:"డాష్బోర్డ్", busRoutes:"బస్ మార్గాలు", myRoute:"నా మార్గం", feedback:"అభిప్రాయం",
    busUpdates:"బస్ అప్డేట్లు", noticeBoard:"నోటీసు బోర్డు", settings:"సెట్టింగ్స్",
    fleet:"వాహనాలు", drivers:"డ్రైవర్లు", reports:"నివేదికలు",
    totalBuses:"మొత్తం బస్సులు", totalStops:"మొత్తం స్టాపులు", earliestBus:"తొలి బస్సు", activeRoutes:"క్రియాశీల మార్గాలు",
    driver:"డ్రైవర్", phone:"ఫోన్", vehicle:"వాహనం", route:"మార్గం",
    departs:"బయలుదేరుతుంది", arrives:"చేరుకుంటుంది", stops:"స్టాపులు", collegeArrival:"కళాశాల రాక",
    firstPickup:"మొదటి స్టాపు", boardingPoints:"బోర్డింగ్ పాయింట్లు",
    viewSchedule:"షెడ్యూల్ చూడండి →", tapSchedule:"నొక్కండి →", active:"చురుకుగా",
    language:"భాష", saveChanges:"సేవ్", cancel:"రద్దు",
    submitFeedback:"సమర్పించు", yourExperience:"మీ అనుభవం…",
    rating:"రేటింగ్", attachPhotos:"ఫోటోలు జోడించు", addPhoto:"+ ఫోటో",
    feedbackSubmitted:"సమర్పించబడింది!", selectRoute:"మార్గం ఎంచుకోండి",
    postUpdate:"పోస్ట్ చేయి", issueType:"సమస్య రకం", issueDetails:"వివరాలు", postNow:"పోస్ట్",
    accident:"ప్రమాదం 🚨", late:"ఆలస్యం 🕐", puncture:"పంక్చర్ 🔴", breakdown:"బ్రేక్డౌన్ 🔧", other:"ఇతరాలు ℹ️",
    addNotice:"నోటీసు జోడించు", noticeTitle:"శీర్షిక", noticeBody:"కంటెంట్…",
    expiresOn:"గడువు", postNotice:"పోస్ట్", deleteNotice:"తొలగించు",
    noNotices:"నోటీసులు లేవు.", noUpdates:"అప్డేట్లు లేవు.", search:"వెతకండి…",
    name:"పూర్తి పేరు", cls:"తరగతి", section:"సెక్షన్", dept:"విభాగం",
    busPoint:"బోర్డింగ్ పాయింట్", busNo:"బస్ నంబర్",
    next:"తదుపరి →", prev:"← వెనుకకు", finish:"ప్రారంభించు →", callDriver:"కాల్ చేయి",
    postedBy:"పోస్ట్ చేసినవారు", at:"వద్ద", deleteUpdate:"తొలగించు",
    invalidCreds:"తప్పుడు ఆధారాలు.", demoHint:"admin/admin123 · student/student123 · faculty/faculty123",
    feedbackNote:"అడ్మిన్‌కి మాత్రమే.", busBoardingTime:"మీ బోర్డింగ్ సమయం",
    selectExperience:"అనుభవ రకం:",
    exp1:"స్పీకర్ అసౌకర్యం", exp2:"సీటింగ్ సమస్య", exp3:"డ్రైవర్ ప్రవర్తన",
    exp4:"పరిశుభ్రత", exp5:"ఆలస్యం", exp6:"అధిక రద్దీ", exp7:"ఇతర సమస్య",
    legal:"చట్టపరమైనవి", termsConditions:"నిబంధనలు & షరతులు", privacyPolicy:"గోప్యతా విధానం",
    agreeTerms:"నిబంధనలు & గోప్యతా విధానానికి అంగీకరిస్తున్నాను", agreedOn:"అంగీకరించిన తేదీ", lastUpdated:"చివరిగా నవీకరించబడింది",
  }
};

const BUSES = [
  {id:1,no:21,veh:"TN 22 BS 3669",driver:"B. KUTTY",ph:"6379826625",from:"PALLAVARAM YARD",dep:"6:45 AM",arr:"8:05 AM",n:15},
  {id:2,no:22,veh:"TN 23 J 1653",driver:"DEVARAJ.P",ph:"9841785153",from:"VGP",dep:"5:45 AM",arr:"8:00 AM",n:25},
  {id:3,no:23,veh:"TN 22 BS 4250",driver:"JAIKAR.E",ph:"9884888497",from:"ENNORE PARKING",dep:"5:20 AM",arr:"8:05 AM",n:19},
  {id:4,no:24,veh:"TN 11 F 0286",driver:"MUNIYANDI",ph:"9840997947",from:"ENNORE PARKING",dep:"5:40 AM",arr:"8:05 AM",n:27},
  {id:5,no:25,veh:"TN 11 F 0076",driver:"UDHAYAKUMAR.B",ph:"9940330284",from:"K.V.T PARKING YARD",dep:"5:30 AM",arr:"8:05 AM",n:24},
  {id:6,no:26,veh:"TN 11 F 0258",driver:"MANIKANDAN.T",ph:"9176046241",from:"JOTHI NAGAR",dep:"5:30 AM",arr:"8:05 AM",n:23},
  {id:7,no:28,veh:"TN 11 F 0266",driver:"PALANI.S",ph:"6382206921",from:"AVADI YARD",dep:"5:45 AM",arr:"8:05 AM",n:16},
  {id:8,no:29,veh:"TN 11 T 9910",driver:"BALAMURUGAN",ph:"8610378819",from:"PARKING YARD",dep:"6:10 AM",arr:"8:05 AM",n:19},
  {id:9,no:30,veh:"TN 11 T 9820",driver:"S. JANAKIRAMAN",ph:"9578616178",from:"CSI SCHOOL YARD",dep:"6:15 AM",arr:"8:05 AM",n:22},
  {id:10,no:31,veh:"TN 11 T 9808",driver:"BALAJI.K",ph:"7845960028",from:"AVR PARKING YARD",dep:"5:30 AM",arr:"8:05 AM",n:18},
  {id:11,no:32,veh:"TN 19 B 5497",driver:"RAMU.D",ph:"7338862194",from:"PARKING YARD LIGHT HOUSE",dep:"5:45 AM",arr:"8:05 AM",n:24},
  {id:12,no:33,veh:"TN 19 Y 0381",driver:"PAULRAJ.S",ph:"9710232726",from:"KVT PARKING",dep:"5:30 AM",arr:"8:05 AM",n:25},
  {id:13,no:34,veh:"TN 22 BW 9344",driver:"GUNASEKARAN.K",ph:"9500184954",from:"COLOURS INDIAN SCHOOL YARD",dep:"6:45 AM",arr:"8:10 AM",n:15},
];

const STOPS = {
  21:[{s:1,p:"PALLAVARAM YARD",t:"6:45 AM"},{s:2,p:"CHENNAI ONE",t:"6:20 AM"},{s:3,p:"KAMATCHI HOSPITAL",t:"6:25 AM"},{s:4,p:"KOVILAMBAKKAM",t:"6:40 AM"},{s:5,p:"ECHANGADU SIGNAL",t:"6:45 AM"},{s:6,p:"PALLAVAR GADU",t:"6:47 AM"},{s:7,p:"HASTHINAPURAM",t:"6:58 AM"},{s:8,p:"SANITORIUM",t:"7:05 AM"},{s:9,p:"GANDHI ROAD",t:"7:10 AM"},{s:10,p:"KRISHNA NAGAR",t:"7:20 AM"},{s:11,p:"BHARTHI NAGAR",t:"7:30 AM"},{s:12,p:"MUDICHUR",t:"7:35 AM"},{s:13,p:"MANIVAKKAM JUNCTION",t:"7:45 AM"},{s:14,p:"PADAPPAI",t:"7:55 AM"},{s:15,p:"COLLEGE",t:"8:05 AM"}],
  22:[{s:1,p:"VGP",t:"5:45 AM"},{s:2,p:"INJAMBAKAM SIGNAL",t:"5:50 AM"},{s:3,p:"VETTUVANGANI",t:"5:55 AM"},{s:4,p:"PALAVAKKAM",t:"5:57 AM"},{s:5,p:"KOTTIVAKKAM",t:"6:00 AM"},{s:6,p:"THIRUVANMAIUR RTO",t:"6:02 AM"},{s:7,p:"THIRUVANMAIUR SIGNAL",t:"6:05 AM"},{s:8,p:"TARAMANI",t:"6:08 AM"},{s:9,p:"MADHIYA KAILASH",t:"6:10 AM"},{s:10,p:"SRP TOOLS",t:"6:15 AM"},{s:11,p:"BABY NAGAR",t:"6:20 AM"},{s:12,p:"VIJAYA NAGAR BUS STAND",t:"6:22 AM"},{s:13,p:"ADAMBAKAM RAILWAY STATION",t:"6:25 AM"},{s:14,p:"PALLIKARANAI",t:"6:45 AM"},{s:15,p:"JAYACHANDRAN TEX",t:"6:55 AM"},{s:16,p:"MEDAVAKKAM JUNCTION",t:"7:00 AM"},{s:17,p:"SANTHOSHPURAM",t:"7:05 AM"},{s:18,p:"GOURI VAKKAM",t:"7:07 AM"},{s:19,p:"CHEMBAKKAM",t:"7:10 AM"},{s:20,p:"KAMARAJAR PURAM",t:"7:12 AM"},{s:21,p:"RAJA KEELPAKAM",t:"7:15 AM"},{s:22,p:"CAMP ROAD",t:"7:17 AM"},{s:23,p:"SELAIYUR POLICE STATION",t:"7:20 AM"},{s:24,p:"TAMBARAM MCC",t:"7:25 AM"},{s:25,p:"COLLEGE",t:"8:00 AM"}],
  23:[{s:1,p:"ENNORE PARKING",t:"5:20 AM"},{s:2,p:"IOC",t:"5:50 AM"},{s:3,p:"POWER HOUSE BRIDGE",t:"5:53 AM"},{s:4,p:"KORUKKUPET",t:"5:55 AM"},{s:5,p:"BASIN BRIDGE PULLIANTHOPE",t:"6:15 AM"},{s:6,p:"OTTERI POLICE STATION",t:"6:20 AM"},{s:7,p:"AYNAVARAM",t:"6:25 AM"},{s:8,p:"ICF",t:"6:27 AM"},{s:9,p:"NEW AVADI ROAD",t:"6:30 AM"},{s:10,p:"VILIVAKKAM NATHAMUNI",t:"6:35 AM"},{s:11,p:"PADI BRIDGE",t:"6:37 AM"},{s:12,p:"THIRUMANGALAM",t:"6:40 AM"},{s:13,p:"MUGAPPIAR GOLDEN FLATS",t:"6:45 AM"},{s:14,p:"VADUVANKARAI BRIDGE",t:"6:50 AM"},{s:15,p:"MADURAVOYAL RATION STORE",t:"6:55 AM"},{s:16,p:"MADURAVOYAL TOLL GATE",t:"6:57 AM"},{s:17,p:"PERUNGALATHUR",t:"7:30 AM"},{s:18,p:"MANIVAKKAM",t:"7:45 AM"},{s:19,p:"COLLEGE",t:"8:05 AM"}],
  24:[{s:1,p:"ENNORE PARKING",t:"5:40 AM"},{s:2,p:"NETHAJI NAGAR",t:"5:42 AM"},{s:3,p:"BHARATHIYAR NAGAR",t:"5:45 AM"},{s:4,p:"PATNATHAR KOVIL",t:"5:50 AM"},{s:5,p:"VANNARAPET BEACH KOVIL",t:"5:55 AM"},{s:6,p:"KASIMEDU",t:"6:00 AM"},{s:7,p:"KALMANDAPAM",t:"6:02 AM"},{s:8,p:"ROYAPURAM SIGNAL",t:"6:05 AM"},{s:9,p:"ROYAPURAM BRIDGE",t:"6:10 AM"},{s:10,p:"TAMBUCHETTY STREET",t:"6:12 AM"},{s:11,p:"STANLEY HOSPITAL",t:"6:14 AM"},{s:12,p:"MINT BUS STOP",t:"6:15 AM"},{s:13,p:"BHARATHI ARTS COLLEGE",t:"6:17 AM"},{s:14,p:"MUTHYALPET POLICE STATION",t:"6:20 AM"},{s:15,p:"MANNADI",t:"6:25 AM"},{s:16,p:"HIGH COURT METRO",t:"6:27 AM"},{s:17,p:"THALAMAI SAILAGAM METRO",t:"6:30 AM"},{s:18,p:"MOUNT ROAD MOSQUE",t:"6:35 AM"},{s:19,p:"D.2 POLICE STATION",t:"6:37 AM"},{s:20,p:"WHITES ROAD",t:"6:39 AM"},{s:21,p:"THOUSAND LIGHTS",t:"6:40 AM"},{s:22,p:"CHURCH PARK",t:"6:42 AM"},{s:23,p:"VANAVIL",t:"6:45 AM"},{s:24,p:"SAIDAPET",t:"6:50 AM"},{s:25,p:"GUINDY",t:"6:55 AM"},{s:26,p:"ALANDUR METRO",t:"7:00 AM"},{s:27,p:"COLLEGE",t:"8:05 AM"}],
  25:[{s:1,p:"K.V.T PARKING YARD",t:"5:30 AM"},{s:2,p:"M.R NAGAR",t:"5:40 AM"},{s:3,p:"KANNADASAN NAGAR EB",t:"5:43 AM"},{s:4,p:"BAHARTHI NAGAR",t:"5:45 AM"},{s:5,p:"AMBEDKAR COLLEGE",t:"5:50 AM"},{s:6,p:"B.B. ROAD",t:"5:52 AM"},{s:7,p:"JAMALIYA",t:"5:55 AM"},{s:8,p:"CHEKILI PALAYAM",t:"6:00 AM"},{s:9,p:"PURASAIVAKKAM",t:"6:10 AM"},{s:10,p:"PERIMET G.1 POLICE STATION",t:"6:15 AM"},{s:11,p:"DAILY THANTHI OFFICE",t:"6:17 AM"},{s:12,p:"EGMORE BACK SIDE",t:"6:20 AM"},{s:13,p:"DAS PRAKASH HOTEL",t:"6:25 AM"},{s:14,p:"SANGAM THEATRE",t:"6:30 AM"},{s:15,p:"EGA THEATRE",t:"6:33 AM"},{s:16,p:"SKY WALK",t:"6:40 AM"},{s:17,p:"ARUMBAKKAM MMDA",t:"6:45 AM"},{s:18,p:"LAKSHMAN SRUTHI VADAPALNI",t:"6:50 AM"},{s:19,p:"KASI THEATRE ZAPARKHAN PETTAI",t:"6:54 AM"},{s:20,p:"SHANTHI PETROL BUNK AIRPORT OPP",t:"7:00 AM"},{s:21,p:"PALLAVARAM AMMA HOTEL",t:"7:10 AM"},{s:22,p:"SARAVANA STORES CHROMPET",t:"7:25 AM"},{s:23,p:"TAMBARAM",t:"7:25 AM"},{s:24,p:"COLLEGE",t:"8:05 AM"}],
  26:[{s:1,p:"JOTHI NAGAR",t:"5:30 AM"},{s:2,p:"MANALI",t:"5:40 AM"},{s:3,p:"MATHUR MMDA",t:"5:43 AM"},{s:4,p:"MATHUR GATE",t:"5:45 AM"},{s:5,p:"THAPAL PETTI",t:"5:50 AM"},{s:6,p:"MOOLA KADAI",t:"5:55 AM"},{s:7,p:"SHELL PETROL BUNK",t:"6:00 AM"},{s:8,p:"MADHAVARAM",t:"6:10 AM"},{s:9,p:"PORUR BRIDGE",t:"6:25 AM"},{s:10,p:"VALASARAWAKKAM IDFC BANK",t:"6:35 AM"},{s:11,p:"MEGA MART",t:"6:40 AM"},{s:12,p:"VIRUGAMBAKKAM",t:"6:42 AM"},{s:13,p:"AVICHI SCHOOL",t:"6:45 AM"},{s:14,p:"KASI THEATRE",t:"6:52 AM"},{s:15,p:"EKKATUTHANGAL METRO",t:"6:57 AM"},{s:16,p:"ALANDHUR METRO",t:"7:00 AM"},{s:17,p:"ALANDHUR COURT",t:"7:03 AM"},{s:18,p:"SHANTHI PETROL BUNK",t:"7:07 AM"},{s:19,p:"CHROMPET",t:"7:20 AM"},{s:20,p:"TAMBARAM SANATORIUM",t:"7:26 AM"},{s:21,p:"TAMBARAM",t:"7:30 AM"},{s:22,p:"VANDALUR BRIDGE",t:"7:38 AM"},{s:23,p:"COLLEGE",t:"8:05 AM"}],
  28:[{s:1,p:"AVADI YARD",t:"5:45 AM"},{s:2,p:"AVADI CHECK POST",t:"5:50 AM"},{s:3,p:"J.B ESTATE",t:"6:05 AM"},{s:4,p:"PARUTHIPET",t:"6:10 AM"},{s:5,p:"KUMANANCHAVADI",t:"6:20 AM"},{s:6,p:"MANGADU",t:"6:25 AM"},{s:7,p:"PATTUR",t:"6:35 AM"},{s:8,p:"FOUR ROADS KOLLACHERI",t:"6:40 AM"},{s:9,p:"KUNDRATHUR",t:"6:45 AM"},{s:10,p:"MEHTA NAGAR",t:"6:47 AM"},{s:11,p:"ANAKAPUTHUR",t:"6:50 AM"},{s:12,p:"PAMMAL",t:"6:55 AM"},{s:13,p:"AATUTHOTTI",t:"7:15 AM"},{s:14,p:"PALLAVARAM BUS STAND",t:"7:20 AM"},{s:15,p:"TAMBARAM",t:"7:35 AM"},{s:16,p:"COLLEGE",t:"8:05 AM"}],
  29:[{s:1,p:"PARKING YARD",t:"6:10 AM"},{s:2,p:"OLI MOHAMMED PETTAI",t:"6:20 AM"},{s:3,p:"KAMALATHERU",t:"6:25 AM"},{s:4,p:"POOKADAI CHATHIRAM",t:"6:27 AM"},{s:5,p:"MOONGIL MANDABAM",t:"6:30 AM"},{s:6,p:"KEERAI MANDABAM",t:"6:32 AM"},{s:7,p:"SEVILIMEDU",t:"6:40 AM"},{s:8,p:"INDHRA PETROL BUNK",t:"6:45 AM"},{s:9,p:"BUS STAND",t:"6:55 AM"},{s:10,p:"RANGASAMI KULAM",t:"7:00 AM"},{s:11,p:"PERIYAR NAGAR TOLL GATE",t:"7:05 AM"},{s:12,p:"PERIYAR NAGAR",t:"7:07 AM"},{s:13,p:"AYYAMPETTAI",t:"7:10 AM"},{s:14,p:"RAJAM PETTAI",t:"7:20 AM"},{s:15,p:"WALAJABAD",t:"7:25 AM"},{s:16,p:"VANRAVASI",t:"7:35 AM"},{s:17,p:"ORAGADAM JUNCTION",t:"7:50 AM"},{s:18,p:"KARANITHANGAL",t:"7:55 AM"},{s:19,p:"COLLEGE",t:"8:05 AM"}],
  30:[{s:1,p:"CSI SCHOOL YARD",t:"6:15 AM"},{s:2,p:"ITI COLLECTOR OFFICE",t:"6:40 AM"},{s:3,p:"PILAYAR KOIL",t:"6:45 AM"},{s:4,p:"G.H HOSPITAL",t:"6:48 AM"},{s:5,p:"RATTINA KINARU",t:"6:50 AM"},{s:6,p:"VEDACHALAM NAGAR",t:"6:53 AM"},{s:7,p:"CHENGALPATTU NEW BUS STAND",t:"6:55 AM"},{s:8,p:"CHENGALPATTU OLD BUS STAND",t:"7:00 AM"},{s:9,p:"JSP HOSPITAL",t:"7:03 AM"},{s:10,p:"AYAPPAN KOVIL",t:"7:05 AM"},{s:11,p:"PARANUR",t:"7:10 AM"},{s:12,p:"THIRTHERI BUS STAND",t:"7:15 AM"},{s:13,p:"S.P KOIL",t:"7:20 AM"},{s:14,p:"FORD COMPANY",t:"7:22 AM"},{s:15,p:"MARAIMALAI NAGAR",t:"7:25 AM"},{s:16,p:"KATTANKALATHUR",t:"7:30 AM"},{s:17,p:"SRM UNIVERSITY",t:"7:32 AM"},{s:18,p:"THAILAVARAM",t:"7:35 AM"},{s:19,p:"GUDUVANCHERRY BUS STAND",t:"7:37 AM"},{s:20,p:"MANIVAKKAM",t:"7:50 AM"},{s:21,p:"PADAPPAI",t:"8:00 AM"},{s:22,p:"COLLEGE",t:"8:05 AM"}],
  31:[{s:1,p:"AVR PARKING YARD",t:"5:30 AM"},{s:2,p:"KONIMEDU",t:"5:40 AM"},{s:3,p:"PADIANLUR",t:"6:00 AM"},{s:4,p:"RED HILLS",t:"6:05 AM"},{s:5,p:"VINAYAKAPURAM",t:"6:10 AM"},{s:6,p:"RETTERI",t:"6:15 AM"},{s:7,p:"KOLATHUR",t:"6:20 AM"},{s:8,p:"SENTHIL NAGAR",t:"6:23 AM"},{s:9,p:"KORATUR",t:"6:30 AM"},{s:10,p:"KOYAMBEDU",t:"6:35 AM"},{s:11,p:"VADAPALANI",t:"6:40 AM"},{s:12,p:"ASHOK PILLAR",t:"6:43 AM"},{s:13,p:"KASI THEATRE",t:"6:45 AM"},{s:14,p:"ALANDUR METRO",t:"6:50 AM"},{s:15,p:"MEENAMBAKKAM",t:"7:00 AM"},{s:16,p:"CHROMPET",t:"7:10 AM"},{s:17,p:"TAMBARAM",t:"7:20 AM"},{s:18,p:"COLLEGE",t:"8:05 AM"}],
  32:[{s:1,p:"PARKING YARD LIGHT HOUSE",t:"5:45 AM"},{s:2,p:"SATHYA STUDIO",t:"5:50 AM"},{s:3,p:"SANTHOME CHURCH",t:"5:55 AM"},{s:4,p:"CITY CENTRE",t:"6:00 AM"},{s:5,p:"ROYAPTTAH HOSPITAL",t:"6:05 AM"},{s:6,p:"MEERSAHABI PETTAI",t:"6:10 AM"},{s:7,p:"TRIPLICANE",t:"6:20 AM"},{s:8,p:"RATHNA CAFE",t:"6:23 AM"},{s:9,p:"WALAJAH ROAD",t:"6:25 AM"},{s:10,p:"PUDUPET MARKET",t:"6:30 AM"},{s:11,p:"GEMINI",t:"6:45 AM"},{s:12,p:"TEYNAMPET",t:"6:55 AM"},{s:13,p:"SAIDAPET",t:"7:00 AM"},{s:14,p:"THIRSULAM AIRPORT",t:"7:15 AM"},{s:15,p:"CHROMPET SARAVANA STORE",t:"7:25 AM"},{s:16,p:"SANITORIUM BRIDGE",t:"7:30 AM"},{s:17,p:"MCC EAST TAMBARAM",t:"7:38 AM"},{s:18,p:"PERUNGALATHUR",t:"7:42 AM"},{s:19,p:"KARASANGAL",t:"7:48 AM"},{s:20,p:"PADAPPAI",t:"7:55 AM"},{s:21,p:"COLLEGE",t:"8:05 AM"}],
  33:[{s:1,p:"KVT PARKING",t:"5:30 AM"},{s:2,p:"BRINDHA THEATRE",t:"5:35 AM"},{s:3,p:"PERAMBUR REVATHI",t:"5:38 AM"},{s:4,p:"D.R.B.C.C SCHOOL",t:"5:40 AM"},{s:5,p:"CHEMBIYAN POLICE STATION",t:"5:42 AM"},{s:6,p:"VENUS BUS STOP",t:"5:45 AM"},{s:7,p:"AGARAM JUNCTION",t:"5:48 AM"},{s:8,p:"ANNA SALAI DON BOSCO",t:"5:50 AM"},{s:9,p:"WELDING SHOP PAPER MILLS ROAD",t:"5:52 AM"},{s:10,p:"MUGAMBIKAI KOLATHUR",t:"5:55 AM"},{s:11,p:"RETTARI",t:"6:00 AM"},{s:12,p:"KALLIKUPPAM",t:"6:15 AM"},{s:13,p:"AMBATHUR OT BUS STOP",t:"6:20 AM"},{s:14,p:"AMBATHUR DULHUB",t:"6:25 AM"},{s:15,p:"TELEPHONE EXCHANGE",t:"6:28 AM"},{s:16,p:"MADURAVOYAL TOLL",t:"6:35 AM"},{s:17,p:"CHETTIAR VANAGARAM",t:"6:38 AM"},{s:18,p:"PORUR BUS STOP",t:"6:42 AM"},{s:19,p:"MUGALIWAKAM",t:"6:45 AM"},{s:20,p:"RAMAPURAM",t:"6:50 AM"},{s:21,p:"BUTT ROAD",t:"6:55 AM"},{s:22,p:"ALANDUR METRO",t:"7:05 AM"},{s:23,p:"TAMBARAM",t:"7:30 AM"},{s:24,p:"PERUNGALUTHUR",t:"7:40 AM"},{s:25,p:"COLLEGE",t:"8:05 AM"}],
  34:[{s:1,p:"COLOURS INDIAN SCHOOL YARD",t:"6:45 AM"},{s:2,p:"VIT COLLEGE",t:"6:55 AM"},{s:3,p:"KANDIGAI",t:"7:00 AM"},{s:4,p:"KOLAPAKKAM",t:"7:05 AM"},{s:5,p:"GUDUVANCHERY MARKET",t:"7:25 AM"},{s:6,p:"GUDUVANCHERY EB",t:"7:28 AM"},{s:7,p:"URAPAKKAM TEA SHOP",t:"7:35 AM"},{s:8,p:"URAPAKKAM SCHOOL STOP",t:"7:38 AM"},{s:9,p:"VANDALUR ZOO",t:"7:45 AM"},{s:10,p:"MANIVAKKAM JUNCTION",t:"7:50 AM"},{s:11,p:"RUBY BUILDING",t:"7:55 AM"},{s:12,p:"KARASANGAL",t:"7:58 AM"},{s:13,p:"PADAPPAI",t:"8:00 AM"},{s:14,p:"SALAMANGALAM",t:"8:03 AM"},{s:15,p:"COLLEGE",t:"8:10 AM"}],
};

const USERS = {
  admin:      {pass:"admin123",    role:"Admin",      name:"Transport Admin",  email:"transport@dace.edu.in"},
  student:    {pass:"student123",  role:"Student",    name:"Shanavas M",       email:"211ec001@dace.edu.in", route:21},
  faculty:    {pass:"faculty123",  role:"Faculty",    name:"Dr. Ahmed Farook", email:"hod.ece@dace.edu.in"},
  driver:     {pass:"driver123",   role:"Driver",     name:"B. KUTTY",         email:"driver21@dace.edu.in"},
};

const TERMS = [
  {icon:"🚌",title:"About DTMS",body:"Welcome to DTMS (Dhaanish Transport Management System). By using this application, users agree to follow these Terms and Conditions. DTMS is developed for managing college transport services including bus tracking, route updates, entry and exit monitoring, attendance management, notifications, and transport reports."},
  {icon:"👤",title:"User Responsibilities",items:["Use valid college credentials only","Maintain strict account confidentiality","Avoid unauthorized access attempts","Avoid misuse of the application","Report any suspicious activity to the transport admin"]},
  {icon:"⚡",title:"Service Limitations",body:"DTMS may temporarily experience GPS delays, network issues, or tracking inaccuracies due to external factors. The college transport department shall not be held liable for service interruptions caused by network outages or hardware failures."},
  {icon:"©️",title:"Intellectual Property",body:"All application designs, branding, system features, and proprietary content belong exclusively to DTMS and NanoSpark. Unauthorized reproduction or distribution is strictly prohibited."},
  {icon:"🔐",title:"Account Suspension",body:"Transport Administrators reserve the right to suspend accounts that violate these policies without prior notice."},
  {icon:"🔄",title:"Updates to Terms",body:"These Terms and Conditions may be updated periodically. Continued use constitutes acceptance of the revised terms."},
];

const PRIVACY = [
  {icon:"🛡️",title:"Our Commitment",body:"DTMS values user privacy and is committed to protecting the information we collect. This policy explains what data is collected, how it is used, and how it is protected."},
  {icon:"📋",title:"Information We Collect",items:["Student name and register number","Bus assignment and route details","Entry and exit timings","Device information (type, OS version)","Location data for live bus tracking","App usage and interaction data"]},
  {icon:"🎯",title:"How We Use Your Data",items:["Transport management and scheduling","Attendance monitoring and reporting","Push notifications and route alerts","System performance improvements","Safety and security monitoring"]},
  {icon:"🚫",title:"Data Sharing",body:"DTMS does not sell user data to third parties. Information is only accessible to authorized transport administrators and college management."},
  {icon:"🔒",title:"Data Security",body:"Security measures are implemented to protect user data and login credentials. All data is stored securely and access is restricted to authorized personnel only."},
  {icon:"🔄",title:"Policy Updates",body:"Privacy policies may be updated periodically to reflect changes in our practices or legal requirements."},
];

/* ═══════════ HOOKS ═══════════ */
function useClock() {
  const [t, setT] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
  return t;
}

/* ═══════════ SHARED UI ═══════════ */
function Toast({ msg, onDone }) {
  useEffect(() => { const id = setTimeout(onDone, 2500); return () => clearTimeout(id); }, []);
  return <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] px-5 py-3 rounded-2xl text-black font-black text-sm shadow-2xl whitespace-nowrap" style={{background:Y}}>✅ {msg}</div>;
}

function SC({ icon, label, val, sub, gold }) {
  return (
    <div className={`rounded-2xl p-4 flex items-start gap-3 border transition hover:shadow-md ${gold ? "border-yellow-300" : "bg-white border-gray-100 shadow-sm"}`} style={gold ? {background:Y} : {}}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 ${gold ? "bg-black/10" : "bg-amber-50"}`}>{icon}</div>
      <div>
        <p className={`text-xs font-bold uppercase tracking-wide ${gold ? "text-black/50" : "text-gray-400"}`}>{label}</p>
        <p className={`text-2xl font-black ${gold ? "text-black" : "text-gray-900"}`}>{val}</p>
        {sub && <p className={`text-xs ${gold ? "text-black/50" : "text-gray-400"}`}>{sub}</p>}
      </div>
    </div>
  );
}

/* ═══════════ ROUTE MODAL ═══════════ */
function RouteModal({ bus, t, myStop, stopsMap = STOPS, onClose }) {
  const stops = stopsMap[bus.no] || [];
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" style={{background:"rgba(0,0,0,0.75)",backdropFilter:"blur(8px)"}}>
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl flex flex-col shadow-2xl overflow-hidden" style={{maxHeight:"92vh"}}>
        <div className="shrink-0 px-5 py-4 flex items-center gap-3" style={{background:BK}}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-black text-sm shrink-0" style={{background:Y}}>{bus.no}</div>
          <div className="flex-1"><p className="font-black text-white">{t.route} {bus.no}</p><p className="text-gray-400 text-xs font-mono">{bus.veh}</p></div>
          <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-white text-xl font-bold" style={{background:"rgba(255,255,255,0.08)"}}>✕</button>
        </div>
        <div className="shrink-0 px-5 py-4 border-b border-gray-100" style={{background:"#FFFBEB"}}>
          <div className="grid grid-cols-2 gap-3">
            <div><p className="text-xs text-gray-400 font-black uppercase">{t.driver}</p><p className="font-black text-gray-900 text-sm">🧑‍✈️ {bus.driver}</p></div>
            <div><p className="text-xs text-gray-400 font-black uppercase">{t.phone}</p><a href={`tel:${bus.ph}`} className="font-black text-sm" style={{color:Y}}>📞 {bus.ph}</a><p className="text-xs text-green-600 font-semibold">{t.callDriver}</p></div>
            <div><p className="text-xs text-gray-400 font-black uppercase">{t.firstPickup}</p><p className="font-bold text-gray-800 text-sm">🕐 {bus.dep}</p></div>
            <div><p className="text-xs text-gray-400 font-black uppercase">{t.collegeArrival}</p><p className="font-bold text-gray-800 text-sm">🏫 {bus.arr}</p></div>
          </div>
          {myStop && <div className="mt-3 p-2 rounded-xl text-xs font-black text-black flex items-center gap-2" style={{background:Y}}>📍 {t.busBoardingTime}: {myStop.t} @ {myStop.p}</div>}
        </div>
        <div className="overflow-y-auto flex-1">
          <div className="px-5 py-2 bg-gray-50 border-b sticky top-0"><p className="text-xs font-black text-gray-500 uppercase">{stops.length} {t.boardingPoints}</p></div>
          {stops.map((st, i) => {
            const isMe = st.p === myStop?.p;
            return (
              <div key={i} className={`flex items-center gap-3 px-5 py-3 border-b border-gray-50 last:border-0 ${st.p==="COLLEGE"?"bg-yellow-50":isMe?"bg-green-50":""}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${st.p==="COLLEGE"?"text-black":isMe?"text-white":"bg-gray-100 text-gray-500"}`} style={st.p==="COLLEGE"?{background:Y}:isMe?{background:"#16a34a"}:{}}>
                  {st.p==="COLLEGE" ? "🏫" : isMe ? "📍" : st.s}
                </div>
                <p className={`flex-1 text-sm truncate ${st.p==="COLLEGE"?"font-black text-gray-900":isMe?"font-black text-green-700":"font-semibold text-gray-700"}`}>{st.p}{isMe?" ← Your Stop":""}</p>
                <span className={`text-xs font-bold shrink-0 ${st.p==="COLLEGE"?"text-yellow-700":isMe?"text-green-600":"text-gray-400"}`}>🕐 {st.t}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════ LEGAL PAGE ═══════════ */
function LegalPage({ type, t, onBack }) {
  const isTerms = type === "terms";
  const sections = isTerms ? TERMS : PRIVACY;
  const title = isTerms ? t.termsConditions : t.privacyPolicy;
  const accent = isTerms ? Y : "#3B82F6";
  return (
    <div className="min-h-screen" style={{background:"#F8F9FA"}}>
      <div className="sticky top-0 z-20 shadow-sm" style={{background:BK}}>
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={onBack} className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-white font-bold" style={{background:"rgba(255,255,255,0.08)"}}>←</button>
          <span className="text-xl">{isTerms?"📜":"🔒"}</span>
          <h1 className="font-black text-white text-base flex-1">{title}</h1>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-black text-xs font-black" style={{background:Y}}>🚌</div>
        </div>
        <div className="h-0.5" style={{background:`linear-gradient(90deg,${accent},transparent)`}} />
      </div>
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="rounded-2xl p-5 text-white" style={{background:BK}}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{background:accent+"33"}}>{isTerms?"📜":"🔒"}</div>
            <div><p className="font-black">{title}</p><p className="text-gray-400 text-xs">DTMS · Dhaanish Ahmed College of Engineering</p></div>
          </div>
          <p className="text-gray-400 text-xs">📅 {t.lastUpdated}: May 2026 · 📋 {sections.length} sections</p>
        </div>
        {sections.map((sec, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-50" style={{background:`${accent}08`}}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{background:`${accent}18`}}>{sec.icon}</div>
              <div><p className="font-black text-gray-900 text-sm">{sec.title}</p><p className="text-xs text-gray-400">Section {i+1}</p></div>
            </div>
            <div className="px-5 py-4">
              {sec.body && <p className="text-sm text-gray-700 leading-relaxed">{sec.body}</p>}
              {sec.items && (
                <ul className="space-y-2">
                  {sec.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black text-black shrink-0 mt-0.5" style={{background:Y}}>{j+1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
        <div className="text-center py-4">
          <p className="text-xs text-gray-400 font-semibold">© 2026 DTMS by NanoSpark</p>
          <p className="text-xs text-gray-400">Dhaanish Ahmed College of Engineering · Padappai, Chennai</p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ ONBOARDING ═══════════ */
function Onboarding({ t, role, buses, stopsMap, onDone }) {
  const [step, setStep] = useState(0);
  const [p, setP] = useState({name:"",mobile:"",gender:"",cls:"",section:"Nil",dept:"",passedOutYear:"",busPoint:"",busNo:"",photo:null});
  const fRef = useRef();
  const isStudent = role === "Student";
  const isDriver = role === "Driver";
  const selBus = buses.find(b => b.no === Number(p.busNo));
  const stps = selBus ? (stopsMap[selBus.no] || []) : [];
  const myS = stps.find(s => s.p === p.busPoint);

  const steps = [
    { q:t.name, icon:"👤", c:<input value={p.name} onChange={e=>setP({...p,name:e.target.value})} placeholder={t.name} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold"/>, v:p.name.trim().length>1 },
    { q:t.mobile, icon:"📱", c:<input value={p.mobile} onChange={e=>setP({...p,mobile:e.target.value.replace(/\D/g,"").slice(0,10)})} placeholder={t.mobile} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold"/>, v:p.mobile.length>=10 },
    ...(!isDriver ? [{ q:t.gender, icon:"🙂", c:
      <div className="grid grid-cols-1 gap-2">
        {["Male","Female","Transgender","Prefer not to say"].map(g=><button key={g} onClick={()=>setP({...p,gender:g})} className={`px-4 py-3 rounded-2xl border-2 text-left font-black ${p.gender===g?"border-yellow-400 text-black":"border-gray-200 text-gray-600"}`} style={p.gender===g?{background:Y}:{}}>{g}</button>)}
      </div>, v:!!p.gender }] : []),
    ...(isStudent ? [{ q:`${t.cls} & ${t.section}`, icon:"📚", c:
      <div className="space-y-3">
        <select value={p.cls} onChange={e=>setP({...p,cls:e.target.value})} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold">
          <option value="">{t.cls}</option>
          {["I Year","II Year","III Year","IV Year"].map(c=><option key={c}>{c}</option>)}
        </select>
        <select value={p.section} onChange={e=>setP({...p,section:e.target.value})} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold">
          <option value="Nil">Nil</option>
          {["A","B","C","D","E"].map(s=><option key={s}>{t.section} {s}</option>)}
        </select>
      </div>, v:!!p.cls&&!!p.section }] : []),
    ...(!isDriver ? [{ q:t.dept, icon:"🏛️", c:
      <select value={p.dept} onChange={e=>setP({...p,dept:e.target.value})} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold">
        <option value="">{t.dept}</option>
        {["ECE","CSE","IT","MECH","EEE","CIVIL","AI & DS","AIDS","CSBS","MCT"].map(d=><option key={d}>{d}</option>)}
      </select>, v:!!p.dept },
    { q:t.passedOut, icon:"🎓", c:
      <select value={p.passedOutYear} onChange={e=>setP({...p,passedOutYear:e.target.value})} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold">
        <option value="">{t.passedOut}</option>
        {["2026","2027","2028","2029","2030","Staff"].map(y=><option key={y}>{y}</option>)}
      </select>, v:!!p.passedOutYear },
    { q:t.busNo, icon:"🚌", c:
      <select value={p.busNo} onChange={e=>setP({...p,busNo:e.target.value,busPoint:""})} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold">
        <option value="">{t.busNo}</option>
        {buses.map(b=><option key={b.id} value={b.no}>{t.route} {b.no} — {b.veh}</option>)}
      </select>, v:!!p.busNo },
    { q:t.busPoint, icon:"📍", c:
      <div className="space-y-2">
        <select value={p.busPoint} onChange={e=>setP({...p,busPoint:e.target.value})} className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-yellow-400 font-semibold">
          <option value="">{t.busPoint}</option>
          {stps.filter(s=>s.p!=="COLLEGE").map(s=><option key={s.s} value={s.p}>{s.p} — {s.t}</option>)}
        </select>
        {myS && <div className="p-3 rounded-xl text-sm font-black text-black" style={{background:Y}}>🕐 Your boarding time: {myS.t}</div>}
      </div>, v:!!p.busPoint }] : []),
    { q:"Profile type", icon:"🚌", c:
      <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-4">
        <div className="flex items-center justify-center gap-4 text-5xl mb-3"><span>👨</span><span>🚌</span><span>👩</span></div>
        <p className="text-sm font-bold text-gray-700 text-center">{role} profile for your assigned bus, route stop, and boarding time.</p>
      </div>, v:true },
    { q:t.profilePhoto, icon:"📸", c:
      <div className="flex flex-col items-center gap-4">
        <div className="w-28 h-28 rounded-full border-4 flex items-center justify-center text-6xl cursor-pointer overflow-hidden" style={{borderColor:Y,background:"#FFFBEB"}} onClick={()=>fRef.current.click()}>
          {p.photo ? <img src={p.photo} className="w-full h-full object-cover"/> : "👤"}
        </div>
        <button onClick={()=>fRef.current.click()} className="px-5 py-2 rounded-xl font-black text-black text-sm" style={{background:Y}}>{t.addPhoto}</button>
        <input ref={fRef} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setP({...p,photo:ev.target.result});r.readAsDataURL(f);}}/>
        <p className="text-xs text-gray-400">(Optional)</p>
      </div>, v:true },
  ];
  const cur = steps[step];
  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{background:"linear-gradient(150deg,#080808,#121200,#0a0a0a)"}}>
      <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:"radial-gradient(rgba(245,193,0,0.10) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
      <div className="relative w-full max-w-sm z-10">
        <div className="rounded-3xl overflow-hidden border border-white/10" style={{background:"rgba(255,255,255,0.04)",backdropFilter:"blur(20px)"}}>
          <div className="h-1 w-full" style={{background:`linear-gradient(90deg,transparent,${Y},transparent)`}}/>
          <div className="p-7">
            <div className="flex gap-1.5 mb-6">{steps.map((_,i)=><div key={i} className="flex-1 h-1 rounded-full transition-all duration-300" style={{background:i<=step?Y:"rgba(255,255,255,0.1)"}}/>)}</div>
            <div className="flex flex-col items-center mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3" style={{background:Y}}>{cur.icon}</div>
              <h2 className="text-white font-black text-xl text-center">{cur.q}</h2>
              <p className="text-gray-500 text-xs mt-1">{step+1} of {steps.length}</p>
            </div>
            <div className="mb-5">{cur.c}</div>
            <div className="flex gap-3">
              {step > 0 && <button onClick={()=>setStep(s=>s-1)} className="flex-1 py-3 rounded-xl font-bold text-gray-400 text-sm border border-white/10">{t.prev}</button>}
              {step < steps.length-1
                ? <button onClick={()=>cur.v&&setStep(s=>s+1)} disabled={!cur.v} className="flex-1 py-3 rounded-xl font-black text-black text-sm disabled:opacity-40 transition hover:brightness-105" style={{background:Y}}>{t.next}</button>
                : <button onClick={()=>onDone(p)} className="flex-1 py-3 rounded-xl font-black text-black text-sm transition hover:brightness-105" style={{background:Y}}>{t.finish}</button>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ LOGIN ═══════════ */
function Login({ onLogin, lang, setLang }) {
  const [uid, setUid] = useState("admin");
  const [pw, setPw] = useState("admin123");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [legalTick, setLegalTick] = useState(false);
  const clock = useClock();
  const t = TR[lang];
  const ROLES = [
    {key:"admin",icon:"🛡️",label:"Admin",bg:Y,fg:BK},
    {key:"student",icon:"🎓",label:"Student",bg:BK,fg:Y},
    {key:"faculty",icon:"👨‍🏫",label:"Faculty",bg:"#1e3a8a",fg:"#fff"},
    {key:"driver",icon:"🧑‍✈️",label:"Driver",bg:"#064e3b",fg:"#fff"},
  ];
  const tryLogin = () => {
    setErr("");
    if (!legalTick) {
      setErr(t.agreeTerms);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const u = USERS[uid];
      if (u && u.pass === pw) onLogin(uid, u);
      else setErr(t.invalidCreds);
    }, 800);
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{background:"linear-gradient(150deg,#080808 0%,#121200 60%,#0a0a0a 100%)"}}>
      <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:"radial-gradient(rgba(245,193,0,0.10) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
      <div className="relative w-full max-w-sm z-10">
        <div className="flex justify-end mb-3">
          <div className="flex gap-1 p-1 rounded-xl border border-white/10" style={{background:"rgba(255,255,255,0.05)"}}>
            {["en","ta","te"].map(l=><button key={l} onClick={()=>setLang(l)} className={`px-3 py-1 rounded-lg text-xs font-bold transition ${lang===l?"text-black":"text-gray-500"}`} style={lang===l?{background:Y}:{}}>{l==="en"?"EN":l==="ta"?"தமி":"తెలు"}</button>)}
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden border border-white/[0.07]" style={{background:"rgba(255,255,255,0.03)",backdropFilter:"blur(20px)"}}>
          <div className="h-1" style={{background:`linear-gradient(90deg,transparent,${Y},transparent)`}}/>
          <div className="p-7">
            <div className="flex flex-col items-center mb-7">
              <div className="w-28 h-28 rounded-3xl bg-white p-3 shadow-xl border border-white/20 mb-4 flex items-center justify-center">
                <img src={asset("locate/dc-badge.svg")} alt="Dhaanish Chennai DC badge" className="w-full h-full object-contain"/>
              </div>
              <h1 className="text-white font-black text-2xl">{t.appName}</h1>
              <p className="text-gray-500 text-xs uppercase tracking-widest mt-1 text-center">{t.appSub}</p>
              <p className="text-gray-600 text-[11px] mt-1">{t.college}</p>
              <p className="text-gray-600 text-xs font-mono mt-2 tabular-nums">{clock.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-5">
              {ROLES.map(r=><button key={r.key} onClick={()=>{setUid(r.key);setPw(USERS[r.key].pass);setErr("");}} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${uid===r.key?"scale-[1.03] border-transparent":"border-white/10 text-gray-500"}`} style={uid===r.key?{background:r.bg,color:r.fg}:{}}><span>{r.icon}</span>{r.label}</button>)}
            </div>
            <div className="space-y-3">
              <input value={uid} onChange={e=>setUid(e.target.value)} placeholder={t.username} className="w-full rounded-xl px-3 py-2.5 text-sm text-white border border-white/10 focus:outline-none focus:ring-2 focus:ring-yellow-400" style={{background:"rgba(255,255,255,0.06)"}}/>
              <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder={t.password} onKeyDown={e=>e.key==="Enter"&&tryLogin()} className="w-full rounded-xl px-3 py-2.5 text-sm text-white border border-white/10 focus:outline-none focus:ring-2 focus:ring-yellow-400" style={{background:"rgba(255,255,255,0.06)"}}/>

              <label className="flex items-start gap-3 mt-1 cursor-pointer select-none">
                <input type="checkbox" checked={legalTick} onChange={e=>setLegalTick(e.target.checked)} className="mt-1"/>
                <span className="text-xs text-gray-300 leading-tight">{t.agreeTerms}</span>
              </label>

              {err && <p className="text-red-400 text-xs font-medium">{err}</p>}
              <button onClick={tryLogin} disabled={loading} className="w-full py-3 rounded-xl font-black text-black text-sm transition hover:brightness-110 disabled:opacity-50" style={{background:Y}}>{loading?"…":t.signIn+" →"}</button>
            </div>
          </div>
        </div>
        <p className="text-center text-gray-700 text-[11px] mt-4">{t.demoHint}</p>
      </div>
    </div>
  );
}

/* ═══════════ PAGES ═══════════ */
function Dashboard({ t, busUpdates, studentProfile, buses, stopsMap }) {
  const [modal, setModal] = useState(null);
  const busNo = Number(studentProfile?.busNo);
  const bus = buses.find(b => b.no === busNo);
  const stops = stopsMap[busNo] || [];
  const myStop = stops.find(s => s.p === studentProfile?.busPoint);
  const realStopCount = Object.values(stopsMap).reduce((sum, list) => sum + list.length, 0);
  const earliestBus = buses.reduce((earliest, b) => {
    const toMinutes = (time) => {
      const match = String(time).match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return 9999;
      let hour = Number(match[1]) % 12;
      if (match[3].toUpperCase() === "PM") hour += 12;
      return hour * 60 + Number(match[2]);
    };
    return toMinutes(b.dep) < toMinutes(earliest.dep) ? b : earliest;
  }, buses[0] || {dep:"--", no:"--", from:""});
  return (
    <div className="space-y-5">
      {modal && <RouteModal bus={modal} t={t} myStop={modal.no===busNo?myStop:null} stopsMap={stopsMap} onClose={()=>setModal(null)}/>}
      {busUpdates.filter(u=>u.issue==="accident"||u.issue==="breakdown").length > 0 && (
        <div className="rounded-2xl p-4 border border-red-200 bg-red-50">
          <p className="font-black text-red-700 text-sm mb-2">🚨 Active Alerts</p>
          {busUpdates.filter(u=>u.issue==="accident"||u.issue==="breakdown").map(u=><p key={u.id} className="text-xs text-red-600 font-semibold">{u.icon} Route {u.routeNo} · {u.issueLabel} · {u.time}</p>)}
        </div>
      )}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <SC icon="🚌" label={t.totalBuses} val={String(buses.length)} sub="Saved fleet" gold/>
        <SC icon="🗺️" label={t.activeRoutes} val={String(buses.length)} sub="Available routes"/>
        <SC icon="📍" label={t.totalStops} val={String(realStopCount)} sub="Across Chennai"/>
        <SC icon="🕐" label={t.earliestBus} val={earliestBus.dep} sub={`Rt ${earliestBus.no} · ${earliestBus.from}`}/>
      </div>
      <div>
        <p className="font-black text-gray-900 mb-3 text-sm">All Buses — Tap to view full schedule</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {buses.map(b=>(
            <button key={b.id} onClick={()=>setModal(b)} className="text-left bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-lg hover:border-yellow-300 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-black text-xs shrink-0" style={{background:Y}}>{b.no}</span>
                  <span className="font-black text-gray-900 text-sm">{t.route} {b.no}</span>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700">{t.active}</span>
              </div>
              <p className="text-xs font-mono text-gray-400">{b.veh}</p>
              <p className="text-xs text-gray-600 mt-1 font-semibold">🧑‍✈️ {b.driver}</p>
              <a href={`tel:${b.ph}`} onClick={e=>e.stopPropagation()} className="text-xs font-bold mt-0.5 block" style={{color:Y}}>📞 {b.ph}</a>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50 text-xs text-gray-500">
                <span>🕐 {b.dep}</span><span>🏫 {b.arr}</span><span>{b.n} {t.stops}</span>
              </div>
              <p className="text-xs font-black mt-2 group-hover:translate-x-1 transition-transform" style={{color:Y}}>{t.tapSchedule}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function RoutesPage({ t, studentProfile, buses, stopsMap }) {
  const [modal, setModal] = useState(null);
  const [q, setQ] = useState("");
  const busNo = Number(studentProfile?.busNo);
  const stops = stopsMap[busNo] || [];
  const myStop = stops.find(s => s.p === studentProfile?.busPoint);
  const filtered = buses.filter(b => !q || String(b.no).includes(q) || b.driver.toLowerCase().includes(q.toLowerCase()) || b.veh.toLowerCase().includes(q.toLowerCase()) || b.from.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-4">
      {modal && <RouteModal bus={modal} t={t} myStop={modal.no===busNo?myStop:null} stopsMap={stopsMap} onClose={()=>setModal(null)}/>}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <p className="font-black text-gray-900">{t.busRoutes}</p>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder={t.search} className="w-full sm:w-64 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"/>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map(b=>(
          <button key={b.id} onClick={()=>setModal(b)} className="text-left bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg hover:border-yellow-300 transition-all group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-black text-sm shrink-0" style={{background:Y}}>{b.no}</span>
                <div><p className="font-black text-gray-900 text-sm">{t.route} {b.no}</p><p className="text-xs text-gray-400 font-mono">{b.veh}</p></div>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 shrink-0">{t.active}</span>
            </div>
            <div className="space-y-1 text-xs text-gray-600">
              <p>🧑‍✈️ <span className="font-semibold">{b.driver}</span></p>
              <a href={`tel:${b.ph}`} onClick={e=>e.stopPropagation()} className="font-bold block" style={{color:Y}}>📞 {b.ph}</a>
              <p>📍 {b.from}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-50 flex justify-between text-xs">
              <span className="font-bold text-gray-700">🕐 {b.dep} → 🏫 {b.arr}</span>
              <span className="text-gray-400">{b.n} {t.stops}</span>
            </div>
            <p className="text-xs font-black mt-2 group-hover:translate-x-1 transition-transform" style={{color:Y}}>{t.viewSchedule}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function MyRoute({ t, studentProfile, buses, stopsMap }) {
  const busNo = Number(studentProfile?.busNo);
  const bus = buses.find(b => b.no === busNo);
  const stops = stopsMap[busNo] || [];
  const myStop = stops.find(s => s.p === studentProfile?.busPoint);
  if (!bus) return <div className="text-center py-16"><p className="text-4xl mb-3">🚌</p><p className="text-gray-500">No bus assigned. Complete your profile first.</p></div>;
  return (
    <div className="space-y-4 max-w-lg">
      <p className="font-black text-gray-900">{t.myRoute} · {t.route} {busNo}</p>
      {myStop && <div className="rounded-2xl p-4 text-black" style={{background:Y}}><p className="font-black text-base mb-1">📍 {t.busBoardingTime}</p><p className="font-black text-2xl">{myStop.t}</p><p className="text-black/70 font-semibold text-sm mt-1">{myStop.p}</p></div>}
      <div className="rounded-2xl p-5 border border-yellow-200" style={{background:"#FFFBEB"}}>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div><p className="text-black/50 text-xs uppercase font-bold">{t.vehicle}</p><p className="font-black">{bus.veh}</p></div>
          <div><p className="text-black/50 text-xs uppercase font-bold">{t.driver}</p><p className="font-black">{bus.driver}</p></div>
          <div><p className="text-black/50 text-xs uppercase font-bold">{t.phone}</p><a href={`tel:${bus.ph}`} className="font-black text-sm block" style={{color:"#16a34a"}}>📞 {bus.ph}</a></div>
          <div><p className="text-black/50 text-xs uppercase font-bold">{t.collegeArrival}</p><p className="font-black">🏫 {bus.arr}</p></div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b"><p className="font-black text-gray-900 text-sm">Full Schedule · {stops.length} {t.stops}</p></div>
        {stops.map((st, i) => {
          const isMe = st.p === studentProfile?.busPoint;
          return (
            <div key={i} className={`flex items-center gap-3 px-4 py-3 border-b border-gray-50 last:border-0 ${st.p==="COLLEGE"?"bg-yellow-50":isMe?"bg-green-50":""}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${st.p==="COLLEGE"?"text-black":isMe?"text-white":"bg-gray-100 text-gray-500"}`} style={st.p==="COLLEGE"?{background:Y}:isMe?{background:"#16a34a"}:{}}>{st.p==="COLLEGE"?"🏫":isMe?"📍":st.s}</span>
              <p className={`flex-1 text-xs truncate ${st.p==="COLLEGE"?"font-black text-gray-900":isMe?"font-black text-green-700":"font-semibold text-gray-700"}`}>{st.p}{isMe?" ← Your Stop":""}</p>
              <span className={`text-xs font-bold shrink-0 ${st.p==="COLLEGE"?"text-yellow-700":isMe?"text-green-600":"text-gray-400"}`}>🕐 {st.t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FeedbackPage({ t, role, userName, buses, feedbacks, setFeedbacks }) {
  const EXP = ["exp1","exp3","exp4","exp5","exp6","exp7"];
  const [form, setForm] = useState({route:"",stars:5,expType:"",text:"",photos:[]});
  const [toast, setToast] = useState("");
  const fRef = useRef();
  const handlePhotos = e => {
    const files = Array.from(e.target.files).slice(0, 3 - form.photos.length);
    Promise.all(files.map(f => new Promise(r => { const rd = new FileReader(); rd.onload = ev => r(ev.target.result); rd.readAsDataURL(f); }))).then(imgs => setForm(p => ({...p, photos:[...p.photos,...imgs].slice(0,3)})));
  };
  const submit = () => {
    if (!form.route || !form.expType) return;
    const now = new Date();
    setFeedbacks(p => [{id:Date.now(),name:userName,route:Number(form.route),stars:form.stars,expType:form.expType,text:form.text,photos:form.photos,time:now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),date:now.toLocaleDateString("en-IN")},...p]);
    setForm({route:"",stars:5,expType:"",text:"",photos:[]});
    setToast(t.feedbackSubmitted);
  };
  return (
    <div className="space-y-5 max-w-xl">
      {toast && <Toast msg={toast} onDone={()=>setToast("")}/>}
      <div className="flex items-center justify-between">
        <p className="font-black text-gray-900">{t.feedback}</p>
        {role !== "Admin" && <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-semibold">{t.feedbackNote}</span>}
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
        <select value={form.route} onChange={e=>setForm({...form,route:e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
          <option value="">{t.selectRoute}</option>
          {buses.map(b=><option key={b.id} value={b.no}>{t.route} {b.no} — {b.veh}</option>)}
        </select>
        <div>
          <label className="text-xs font-black text-gray-500 uppercase block mb-2">{t.rating}</label>
          <div className="flex gap-2">{[1,2,3,4,5].map(s=><button key={s} onClick={()=>setForm({...form,stars:s})} className="text-3xl transition hover:scale-110">{s<=form.stars?"⭐":"☆"}</button>)}<span className="text-sm font-black text-gray-600 ml-2 self-center">{form.stars}/5</span></div>
        </div>
        <div>
          <label className="text-xs font-black text-gray-500 uppercase block mb-2">{t.selectExperience}</label>
          <div className="grid grid-cols-1 gap-2">{EXP.map(k=><button key={k} onClick={()=>setForm({...form,expType:k})} className={`text-left px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${form.expType===k?"border-yellow-400 text-black":"border-gray-200 text-gray-600"}`} style={form.expType===k?{background:Y}:{}}>{t[k]}</button>)}</div>
        </div>
        <textarea value={form.text} onChange={e=>setForm({...form,text:e.target.value})} rows={3} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder={t.yourExperience}/>
        <div>
          <label className="text-xs font-black text-gray-500 uppercase block mb-2">{t.attachPhotos}</label>
          <div className="flex gap-2 flex-wrap">
            {form.photos.map((ph,i)=><div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200"><img src={ph} alt="" className="w-full h-full object-cover"/><button onClick={()=>setForm(p=>({...p,photos:p.photos.filter((_,j)=>j!==i)}))} className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">✕</button></div>)}
            {form.photos.length < 3 && <button onClick={()=>fRef.current.click()} className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-yellow-400 text-xs font-bold gap-1">📷<span>{t.addPhoto}</span></button>}
          </div>
          <input ref={fRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePhotos}/>
        </div>
        <button onClick={submit} className="w-full py-2.5 rounded-xl font-black text-black text-sm transition hover:brightness-105" style={{background:Y}}>{t.submitFeedback}</button>
      </div>
      {role === "Admin" && (
        <div className="space-y-3">
          <p className="font-black text-gray-700 text-sm">All Feedbacks ({feedbacks.length})</p>
          {feedbacks.map(fb=>(
            <div key={fb.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-black text-sm shrink-0" style={{background:Y}}>{fb.name[0]}</div>
                  <div><p className="font-black text-gray-900 text-sm">{fb.name}</p><p className="text-xs text-gray-400">{t.route} {fb.route} · {fb.date} {fb.time}</p></div>
                </div>
                <span className="text-base">{"⭐".repeat(fb.stars)}</span>
              </div>
              {fb.expType && <p className="text-xs font-bold text-blue-600 mb-1">• {t[fb.expType]}</p>}
              {fb.text && <p className="text-sm text-gray-700">{fb.text}</p>}
              {fb.photos.length > 0 && <div className="flex gap-2 mt-3 flex-wrap">{fb.photos.map((ph,i)=><img key={i} src={ph} alt="" className="w-20 h-20 rounded-xl object-cover border border-gray-100"/>)}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BusUpdatesPage({ t, updates, setUpdates, role, userName, buses }) {
  const [form, setForm] = useState({routeNo:"",reporterName:userName,issue:"",details:"",photo:null});
  const [toast, setToast] = useState("");
  const fRef = useRef();
  const ISSUES = [
    {k:"accident",icon:"🚨",label:t.accident,color:"#FEE2E2"},
    {k:"late",icon:"🕐",label:t.late,color:"#E0F2FE"},
    {k:"puncture",icon:"🔴",label:t.puncture,color:"#FCE7F3"},
    {k:"breakdown",icon:"🔧",label:t.breakdown,color:"#FEF3C7"},
    {k:"other",icon:"ℹ️",label:t.other,color:"#F0FDF4"},
  ];
  const selBus = buses.find(b => b.no === Number(form.routeNo));
  const post = () => {
    if (!form.routeNo || !form.issue) return;
    const now = new Date();
    const iss = ISSUES.find(i => i.k === form.issue);
    setUpdates(p => [{id:Date.now(),routeNo:Number(form.routeNo),veh:selBus?.veh||"",issue:form.issue,issueLabel:iss?.label||form.issue,icon:iss?.icon||"ℹ️",color:iss?.color||"#F9F9F9",details:form.details,reporterName:form.reporterName,role,photo:form.photo,postedBy:userName,time:now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),date:now.toLocaleDateString("en-IN")},...p]);
    setForm({routeNo:"",reporterName:userName,issue:"",details:"",photo:null});
    setToast("Update posted!");
  };
  const canPost = ["Admin","Faculty","Driver","Student"].includes(role);
  const canDel = () => ["Admin","Faculty"].includes(role);
  return (
    <div className="space-y-5 max-w-2xl">
      {toast && <Toast msg={toast} onDone={()=>setToast("")}/>}
      <p className="font-black text-gray-900">{t.busUpdates}</p>
      {canPost && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <p className="font-bold text-gray-900 text-sm">{t.postUpdate}</p>
          <select value={form.routeNo} onChange={e=>setForm({...form,routeNo:e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
            <option value="">Select Route Number</option>
            {buses.map(b=><option key={b.id} value={b.no}>{t.route} {b.no} — {b.veh} — {b.driver}</option>)}
          </select>
          {selBus && <div className="p-3 rounded-xl text-xs" style={{background:"#FFFBEB"}}><p className="font-black">{selBus.veh} · {t.route} {selBus.no}</p><p className="text-gray-600">🧑‍✈️ {selBus.driver} · 📞 {selBus.ph}</p></div>}
          <input value={form.reporterName} onChange={e=>setForm({...form,reporterName:e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Your name"/>
          <div>
            <p className="text-xs font-black text-gray-500 uppercase mb-2">{t.issueType}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{ISSUES.map(iss=><button key={iss.k} onClick={()=>setForm({...form,issue:iss.k})} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${form.issue===iss.k?"border-yellow-400":"border-gray-200"}`} style={form.issue===iss.k?{background:iss.color}:{}}><span>{iss.icon}</span><span>{iss.label}</span></button>)}</div>
          </div>
          <textarea value={form.details} onChange={e=>setForm({...form,details:e.target.value})} rows={2} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder={t.issueDetails}/>
          <div className="flex items-center gap-3">
            {form.photo && <img src={form.photo} alt="" className="w-16 h-16 rounded-xl object-cover"/>}
            <button onClick={()=>fRef.current.click()} className="px-3 py-2 rounded-xl border-2 border-dashed border-gray-200 text-gray-400 hover:border-yellow-400 text-xs font-bold">📷 {t.addPhoto}</button>
            <input ref={fRef} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setForm({...form,photo:ev.target.result});r.readAsDataURL(f);}}/>
          </div>
          <button onClick={post} className="w-full py-2.5 rounded-xl font-black text-black text-sm transition hover:brightness-105" style={{background:Y}}>{t.postNow}</button>
        </div>
      )}
      {updates.length === 0 && <p className="text-center text-gray-400 py-10 text-sm">{t.noUpdates}</p>}
      <div className="space-y-3">
        {updates.map(u=>(
          <div key={u.id} className="bg-white rounded-2xl p-4 border shadow-sm" style={{borderColor:u.issue==="accident"?"#FCA5A5":u.issue==="breakdown"?"#FCD34D":"#E5E7EB"}}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <span className="text-2xl shrink-0">{u.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-black text-gray-900 text-sm">{u.veh||`Route ${u.routeNo}`}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full text-black" style={{background:u.color||Y}}>{u.issueLabel}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{t.route} {u.routeNo}</span>
                  </div>
                  {u.details && <p className="text-xs text-gray-600 mb-1">{u.details}</p>}
                  {u.photo && <img src={u.photo} alt="" className="w-32 h-24 rounded-xl object-cover border border-gray-100 mb-2"/>}
                  <p className="text-xs text-gray-400">{t.postedBy} <span className="font-bold text-gray-600">{u.reporterName}</span> · {u.date} {t.at} {u.time}</p>
                </div>
              </div>
              {canDel() && <button onClick={()=>setUpdates(p=>p.filter(x=>x.id!==u.id))} className="text-xs text-red-400 hover:text-red-600 font-bold shrink-0 transition">{t.deleteUpdate}</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NoticeBoardPage({ t, role, busUpdates, setBusUpdates }) {
  const canDel = () => ["Admin", "Faculty"].includes(role);
  const rCol = {
    Admin: "bg-yellow-100 text-yellow-800",
    Faculty: "bg-blue-100 text-blue-700",
    Student: "bg-green-100 text-green-700",
    Driver: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl border-2 border-yellow-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4" style={{ background: "linear-gradient(135deg,#FFF,#FFFBEB)" }}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-black text-gray-900 text-base">{t.noticeBoard}</p>
              <p className="text-xs text-gray-500 mt-0.5">Pinned transport updates</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-3 py-1 rounded-full" style={{ background: Y }}>📌 {busUpdates.length}</span>
            </div>
          </div>
        </div>

        <div className="p-5">
          {busUpdates.length === 0 ? (
            <p className="text-center text-gray-400 py-10 text-sm">{t.noUpdates}</p>
          ) : (
            <div className="space-y-4">
              {busUpdates.map((u) => (
                <div
                  key={u.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition"
                >
                  <div className="px-4 py-3 border-b border-gray-50 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                        style={{ background: u.color || Y }}
                      >
                        {u.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-black text-gray-900 text-sm truncate">{u.issueLabel}</p>
                        <p className="text-xs text-gray-500 font-semibold">
                          Route {u.routeNo} · {u.veh || "Bus update"}
                        </p>
                      </div>
                    </div>
                    {canDel() && (
                      <button
                        onClick={() => setBusUpdates((p) => p.filter((x) => x.id !== u.id))}
                        className="px-2.5 py-1 rounded-lg bg-red-50 text-red-600 text-xs font-black shrink-0"
                      >
                        Delete
                      </button>
                    )}
                  </div>

                  <div className="p-4 space-y-3">
                    {u.details && <p className="text-sm text-gray-700">{u.details}</p>}
                    {u.photo && (
                      <img
                        src={u.photo}
                        alt=""
                        className="w-full h-40 rounded-xl object-cover border border-yellow-100"
                      />
                    )}
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold ${rCol[u.role] || "bg-gray-100 text-gray-500"}`}
                      >
                        {u.role}
                      </span>
                      <span className="text-gray-500 font-semibold">Posted by {u.reporterName}</span>
                      <span className="text-gray-400">{u.date} · {u.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DriversPage({ t, role, buses, setBuses, driverPhotos, setDriverPhotos }) {
  const fRefs = useRef({});
  const [edit, setEdit] = useState(null);
  const saveDriver = () => {
    setBuses(p => p.map(b => b.id === edit.id ? {...b, driver:edit.driver, ph:edit.ph, veh:edit.veh, dep:edit.dep, arr:edit.arr, from:edit.from} : b));
    setEdit(null);
  };
  return (
    <div className="space-y-4">
      <p className="font-black text-gray-900">{t.drivers} · {buses.length}</p>
      {role === "Admin" && <p className="text-xs text-gray-500 bg-yellow-50 px-3 py-2 rounded-xl font-semibold">Admin can edit driver details, bus details, and upload photos.</p>}
      {edit && role === "Admin" && (
        <div className="bg-white rounded-2xl p-5 border border-yellow-200 shadow-sm space-y-3">
          <p className="font-black text-gray-900 text-sm">Edit Driver · Route {edit.no}</p>
          {["driver","ph","veh","from","dep","arr"].map(k=><input key={k} value={edit[k]||""} onChange={e=>setEdit({...edit,[k]:e.target.value})} placeholder={k} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"/>)}
          <div className="flex gap-2">
            <button onClick={saveDriver} className="px-4 py-2 rounded-xl font-black text-black text-xs" style={{background:Y}}>Save</button>
            <button onClick={()=>setEdit(null)} className="px-4 py-2 rounded-xl font-black text-gray-600 bg-gray-100 text-xs">{t.cancel}</button>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {buses.map(b => {
          const photo = driverPhotos[b.id];
          return (
            <div key={b.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex gap-4">
                <div className="relative shrink-0">
                  <div className={`w-14 h-14 rounded-2xl overflow-hidden border-2 flex items-center justify-center ${role==="Admin"?"cursor-pointer hover:opacity-80 transition":""}`} style={{borderColor:Y,background:"#FFFBEB"}} onClick={()=>role==="Admin"&&fRefs.current[b.id]?.click()}>
                    {photo ? <img src={photo} className="w-full h-full object-cover"/> : <span className="text-2xl font-black text-black">{b.driver[0]}</span>}
                  </div>
                  {role === "Admin" && (
                    <>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{background:Y}}>📷</div>
                      <input type="file" accept="image/*" className="hidden" ref={el=>fRefs.current[b.id]=el} onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setDriverPhotos(p=>({...p,[b.id]:ev.target.result}));r.readAsDataURL(f);}}/>
                    </>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-black text-gray-900 text-sm truncate">{b.driver}</p>
                    <span className="text-xs font-black px-2 py-0.5 rounded-full text-black shrink-0" style={{background:Y}}>R{b.no}</span>
                  </div>
                  <p className="text-xs font-mono text-gray-400">{b.veh}</p>
                  <a href={`tel:${b.ph}`} className="text-xs font-bold block mt-0.5" style={{color:Y}}>📞 {b.ph}</a>
                  <p className="text-xs text-gray-400 mt-0.5">📍 {b.from}</p>
                  <p className="text-xs text-gray-400">🕐 {b.dep} → 🏫 {b.arr}</p>
                  {role === "Admin" && <button onClick={()=>setEdit({...b})} className="mt-2 px-3 py-1.5 rounded-lg text-xs font-black text-black" style={{background:Y}}>Edit details</button>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Fleet({ t, role, buses, setBuses, stopsMap, setStopsMap }) {
  const [modal, setModal] = useState(null);
  const [edit, setEdit] = useState(null);
  const [stopText, setStopText] = useState("");
  const startEdit = (b) => {
    setEdit({...b});
    setStopText((stopsMap[b.no] || []).map(s => `${s.p}|${s.t}`).join("\n"));
  };
  const saveFleet = () => {
    const oldNo = buses.find(b => b.id === edit.id)?.no;
    const nextStops = stopText.split("\n").map((line, i) => {
      const [p, t] = line.split("|").map(x => (x || "").trim());
      return p ? {s:i+1,p,t:t || ""} : null;
    }).filter(Boolean);
    setBuses(p => p.map(b => b.id === edit.id ? {...edit, no:Number(edit.no), n:nextStops.length || Number(edit.n) || 0} : b));
    setStopsMap(p => {
      const copy = {...p};
      if (oldNo !== Number(edit.no)) delete copy[oldNo];
      copy[Number(edit.no)] = nextStops;
      return copy;
    });
    setEdit(null);
  };
  const deleteBus = (b) => {
    setBuses(p => p.filter(x => x.id !== b.id));
    setStopsMap(p => { const copy = {...p}; delete copy[b.no]; return copy; });
  };
  return (
    <div className="space-y-4">
      {modal && <RouteModal bus={modal} t={t} myStop={null} stopsMap={stopsMap} onClose={()=>setModal(null)}/>}
      <p className="font-black text-gray-900">{t.fleet} · {buses.length}</p>
      {edit && role === "Admin" && (
        <div className="bg-white rounded-2xl p-5 border border-yellow-200 shadow-sm space-y-3">
          <p className="font-black text-gray-900 text-sm">Edit Bus Fleet Details</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {["no","veh","driver","ph","from","dep","arr"].map(k=><input key={k} value={edit[k]||""} onChange={e=>setEdit({...edit,[k]:k==="no"?Number(e.target.value):e.target.value})} placeholder={k} className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"/>)}
          </div>
          <textarea value={stopText} onChange={e=>setStopText(e.target.value)} rows={6} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-yellow-400" placeholder="Stop name|6:45 AM"/>
          <p className="text-xs text-gray-400">Use one route stop per line: Stop name|time.</p>
          <div className="flex gap-2">
            <button onClick={saveFleet} className="px-4 py-2 rounded-xl font-black text-black text-xs" style={{background:Y}}>Save</button>
            <button onClick={()=>setEdit(null)} className="px-4 py-2 rounded-xl font-black text-gray-600 bg-gray-100 text-xs">{t.cancel}</button>
          </div>
        </div>
      )}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="bg-gray-50 border-b">{[t.route,t.vehicle,t.driver,t.phone,t.departs,t.arrives,t.stops,""].map(h=><th key={h} className="px-3 py-3 text-left text-xs font-black text-gray-500 uppercase whitespace-nowrap">{h}</th>)}</tr></thead>
            <tbody>
              {buses.map(b=>(
                <tr key={b.id} className="border-b border-gray-50 hover:bg-yellow-50/30 transition">
                  <td className="px-3 py-3"><span className="w-7 h-7 rounded-lg inline-flex items-center justify-center font-black text-black text-xs" style={{background:Y}}>{b.no}</span></td>
                  <td className="px-3 py-3 font-mono font-bold text-gray-800 text-xs whitespace-nowrap">{b.veh}</td>
                  <td className="px-3 py-3 font-semibold text-gray-700 text-xs whitespace-nowrap">{b.driver}</td>
                  <td className="px-3 py-3 text-xs"><a href={`tel:${b.ph}`} className="font-bold" style={{color:Y}}>{b.ph}</a></td>
                  <td className="px-3 py-3 font-bold text-gray-800 text-xs">{b.dep}</td>
                  <td className="px-3 py-3 font-bold text-gray-800 text-xs">{b.arr}</td>
                  <td className="px-3 py-3 text-center font-semibold text-gray-600 text-xs">{b.n}</td>
                  <td className="px-3 py-3">
                    <div className="flex gap-2">
                      <button onClick={()=>setModal(b)} className="px-2.5 py-1 rounded-lg text-xs font-black text-black" style={{background:Y}}>View</button>
                      {role === "Admin" && <button onClick={()=>startEdit(b)} className="px-2.5 py-1 rounded-lg text-xs font-black bg-gray-100 text-gray-700">Edit</button>}
                      {role === "Admin" && <button onClick={()=>deleteBus(b)} className="px-2.5 py-1 rounded-lg text-xs font-black bg-red-50 text-red-600">Delete</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Reports({ t, buses, busUpdates, attendance, feedbacks, studentProfile }) {
  const enteredStopCount = studentProfile?.busPoint ? 1 : 0;
  const analytics = [
    {label:"Drivers present today", value:attendance.length},
    {label:"Feedback inconvenience", value:feedbacks.length},
    {label:"Issues resolved", value:busUpdates.filter(u=>u.resolved).length},
    {label:"Active app users", value:studentProfile ? 1 : 0},
    {label:"Bus records entered", value:buses.length},
  ];
  const reportRows = [
    ["Metric","Value"],
    ...analytics.map(a=>[a.label,a.value]),
    ["Bus updates posted",busUpdates.length],
    ["Feedback entries",feedbacks.length],
    ["Attendance records",attendance.length],
  ];
  const downloadExcel = (period) => {
    const rows = [
      ["Dhaanish Transport Management System"],
      ["Report Period",period],
      ["Generated",new Date().toLocaleString("en-IN")],
      [],
      ...reportRows,
    ];
    const table = `<table border="1">${rows.map(r=>`<tr>${r.map(v=>`<td>${String(v ?? "").replace(/</g,"&lt;")}</td>`).join("")}</tr>`).join("")}</table>`;
    const url = URL.createObjectURL(new Blob([table], {type:"application/vnd.ms-excel"}));
    const a = document.createElement("a");
    a.href = url;
    a.download = `dtms-${period}-analytics.xls`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const downloadPdf = (period) => {
    const html = `
      <html><head><title>DTMS ${period} Report</title><style>
      body{font-family:Arial;padding:28px;color:#111827} h1{margin:0 0 4px} .sub{color:#6b7280;margin-bottom:20px}
      table{border-collapse:collapse;width:100%;margin-top:16px} td,th{border:1px solid #d1d5db;padding:10px;text-align:left}
      th{background:#f5c100;color:#111827}.box{border:2px solid #f5c100;padding:16px;border-radius:12px;margin-bottom:18px}
      </style></head><body>
      <div class="box"><h1>Dhaanish Transport Management System</h1><div class="sub">${period} analytics · Generated ${new Date().toLocaleString("en-IN")}</div></div>
      <table><thead><tr><th>Metric</th><th>Value</th></tr></thead><tbody>${reportRows.slice(1).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</tbody></table>
      <script>window.print()</script></body></html>`;
    const w = window.open("", "_blank");
    w.document.write(html);
    w.document.close();
  };
  return (
    <div className="space-y-5">
      <p className="font-black text-gray-900">{t.reports}</p>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <SC icon="🕐" val={new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})} label="Current Timing" gold/>
        <SC icon="📍" val={String(enteredStopCount)} label="User Selected Stops"/>
        <SC icon="🧑‍✈️" val={String(buses.length)} label={t.drivers}/>
        <SC icon="✅" val={String(attendance.length)} label="Today Present"/>
      </div>
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div><p className="font-black text-gray-900">Transport Analytics</p><p className="text-xs text-gray-400">Download weekly or monthly reports in Excel and PDF format.</p></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button onClick={()=>downloadExcel("weekly")} className="px-3 py-2 rounded-xl text-xs font-black text-black" style={{background:Y}}>Weekly Excel</button>
            <button onClick={()=>downloadPdf("weekly")} className="px-3 py-2 rounded-xl text-xs font-black bg-gray-100 text-gray-700">Weekly PDF</button>
            <button onClick={()=>downloadExcel("monthly")} className="px-3 py-2 rounded-xl text-xs font-black text-black" style={{background:Y}}>Monthly Excel</button>
            <button onClick={()=>downloadPdf("monthly")} className="px-3 py-2 rounded-xl text-xs font-black bg-gray-100 text-gray-700">Monthly PDF</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {analytics.map(a=><div key={a.label} className="rounded-xl bg-gray-50 px-4 py-3"><p className="text-xs text-gray-400 font-black uppercase">{a.label}</p><p className="text-2xl font-black text-gray-900">{a.value}</p></div>)}
        </div>
      </div>
    </div>
  );
}

function DriverAttendance({ buses, userName, attendance, setAttendance }) {
  const [form, setForm] = useState({routeNo:"21",frontImage:null});
  const fRef = useRef();
  const bus = buses.find(b => b.no === Number(form.routeNo));
  const present = attendance.find(a => a.driver === userName && a.routeNo === Number(form.routeNo) && !a.completedTime);
  const start = () => {
    if (!bus || !form.frontImage) return;
    const now = new Date();
    setAttendance(p => [{id:Date.now(),driver:userName,routeNo:bus.no,veh:bus.veh,assigned:bus.dep,departedTime:now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),date:now.toLocaleDateString("en-IN"),frontImage:form.frontImage,status:"Departed"},...p]);
    setForm({routeNo:String(bus.no),frontImage:null});
  };
  const complete = () => {
    const now = new Date();
    setAttendance(p => p.map(a => a.id === present?.id ? {...a,completedTime:now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),status:"Completed"} : a));
  };
  return (
    <div className="space-y-4 max-w-xl">
      <p className="font-black text-gray-900">Driver Attendance</p>
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <select value={form.routeNo} onChange={e=>setForm({...form,routeNo:e.target.value})} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
          {buses.map(b=><option key={b.id} value={b.no}>Route {b.no} · {b.veh} · {b.dep}</option>)}
        </select>
        {bus && <div className="rounded-xl bg-yellow-50 px-4 py-3 text-sm"><p className="font-black text-gray-900">Assigned timing: {bus.dep}</p><p className="text-gray-500 text-xs">{bus.driver} · {bus.from}</p></div>}
        <div className="flex items-center gap-3">
          {form.frontImage && <img src={form.frontImage} className="w-24 h-20 rounded-xl object-cover border border-gray-100"/>}
          <button onClick={()=>fRef.current.click()} className="px-4 py-3 rounded-xl border-2 border-dashed border-gray-200 text-xs font-black text-gray-500">Upload bus front image</button>
          <input ref={fRef} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setForm({...form,frontImage:ev.target.result});r.readAsDataURL(f);}}/>
        </div>
        {!present ? <button onClick={start} disabled={!form.frontImage} className="w-full py-3 rounded-xl font-black text-black text-sm disabled:opacity-40" style={{background:Y}}>Bus Present & Depart</button> : <button onClick={complete} className="w-full py-3 rounded-xl font-black text-white text-sm bg-green-600">Complete Journey</button>}
        {present && <p className="text-xs font-bold text-green-600">Departed on {present.date} at {present.departedTime}. Complete when the journey ends.</p>}
      </div>
      {attendance.length > 0 && <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">{attendance.map(a=><div key={a.id} className="px-4 py-3 border-b last:border-0 text-sm"><p className="font-black text-gray-900">Route {a.routeNo} · {a.status}</p><p className="text-xs text-gray-500">Departed: {a.departedTime || "--"} · Completed: {a.completedTime || "--"} · {a.date}</p></div>)}</div>}
    </div>
  );
}

function LocateGuide() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={asset("locate/locate-1.jpeg")} alt="The Locate app icon" className="w-16 h-16 rounded-2xl object-cover border border-gray-100"/>
            <div>
              <p className="font-black text-gray-900">The Locate App</p>
              <p className="text-sm text-gray-500">Step-by-step guide to download and track the bus.</p>
            </div>
          </div>
          <a href={LOCATE_APP_LINK} target="_blank" rel="noopener noreferrer" className="px-4 py-3 rounded-xl font-black text-black text-sm text-center" style={{background:Y}}>Download App</a>
        </div>
        <div className="rounded-2xl bg-yellow-50 border border-yellow-100 p-4 overflow-x-auto">
          <p className="font-black text-gray-900 text-sm mb-4">Installation Mind Map</p>
          <div className="min-w-[760px] flex items-center gap-3">
            {["Open Play Store link","Tap Install","Open The Locate","Login with transport details","Select Location","Track assigned bus"].map((s,i)=>(
              <div key={s} className="flex items-center gap-3">
                <div className="w-32 h-24 rounded-2xl bg-white border border-yellow-200 shadow-sm flex flex-col items-center justify-center text-center px-3">
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-black mb-2" style={{background:Y}}>{i+1}</span>
                  <span className="text-xs font-black text-gray-800">{s}</span>
                </div>
                {i < 5 && <span className="text-2xl font-black text-yellow-500">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {LOCATE_GUIDE.map((step, i) => (
          <div key={step.img} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <div className="bg-gray-950 flex items-center justify-center">
              <img src={step.img} alt={step.title} className="w-full max-h-[420px] object-contain"/>
            </div>
            <div className="p-4">
              <p className="text-xs font-black text-gray-400 uppercase">Step {i+1}</p>
              <p className="font-black text-gray-900 text-sm mt-1">{step.title}</p>
              <p className="text-sm text-gray-600 mt-1">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BusGalleryPage() {
  return (
    <div className="space-y-5 max-w-6xl">
      <p className="font-black text-gray-900">Bus Gallery</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {BUS_GALLERY.map(item => (
          <div key={item.src} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            {item.type === "video"
              ? <video src={item.src} controls className="w-full aspect-video bg-black object-contain"/>
              : <img src={item.src} alt={item.title} className="w-full aspect-video object-cover bg-gray-100"/>}
            <div className="p-4"><p className="font-black text-gray-900 text-sm">{item.title}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocatePage() {
  return (
    <div className="space-y-4 max-w-6xl">
      <p className="font-black text-gray-900">Locate</p>
      <LocateGuide/>
    </div>
  );
}

function SettingsPage({ t, user, role, lang, setLang, studentProfile, setStudentProfile, legalAgreed, setLegalAgreed, theme, setTheme, onLogout }) {
  const [tab, setTab] = useState("profile");
  const [legalView, setLegalView] = useState(null);
  const [toast, setToast] = useState("");
  const [pushOn, setPushOn] = useState(true);
  const [editingProfile, setEditingProfile] = useState(false);
  const fRef = useRef();
  if (legalView) return <LegalPage type={legalView} t={t} onBack={()=>setLegalView(null)}/>;
  const TABS = [{id:"profile",icon:"👤",label:"Profile"},{id:"theme",icon:"🎨",label:"Theme"},{id:"language",icon:"🌐",label:"Language"},{id:"college",icon:"🏫",label:"College"},{id:"legal",icon:"⚖️",label:t.legal},{id:"about",icon:"ℹ️",label:"About DTMS"}];
  return (
    <div className="space-y-4 max-w-lg">
      {toast && <Toast msg={toast} onDone={()=>setToast("")}/>}
      <p className="font-black text-gray-900">{t.settings}</p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(tb=><button key={tb.id} onClick={()=>setTab(tb.id)} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${tab===tb.id?"text-black":"bg-gray-100 text-gray-500 hover:bg-gray-200"}`} style={tab===tb.id?{background:Y}:{}}>{tb.icon} {tb.label}</button>)}
      </div>
      {tab === "profile" && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer" onClick={()=>fRef.current.click()}>
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 flex items-center justify-center" style={{borderColor:Y,background:"#FFFBEB"}}>
                {studentProfile?.photo ? <img src={studentProfile.photo} className="w-full h-full object-cover"/> : <span className="text-3xl">{user.name[0]}</span>}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{background:Y}}>📷</div>
              <input ref={fRef} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setStudentProfile(p=>({...p,photo:ev.target.result}));r.readAsDataURL(f);}}/>
            </div>
            <div><p className="font-black text-gray-900">{studentProfile?.name||user.name}</p><p className="text-sm text-gray-500">{role}</p><p className="text-xs text-gray-400">{user.email}</p></div>
          </div>
          {studentProfile && !editingProfile && (
            <div className="grid grid-cols-2 gap-2">
              {[{l:t.name,v:studentProfile.name},{l:"Status",v:role},{l:t.mobile,v:studentProfile.mobile},{l:t.gender,v:studentProfile.gender},{l:t.cls,v:studentProfile.cls},{l:t.section,v:studentProfile.section},{l:t.dept,v:studentProfile.dept},{l:t.passedOut,v:studentProfile.passedOutYear},{l:t.busPoint,v:studentProfile.busPoint},{l:"Route",v:studentProfile.busNo?`Route ${studentProfile.busNo}`:"—"}].map(f=><div key={f.l} className="bg-gray-50 px-3 py-2 rounded-xl"><p className="text-xs text-gray-400 font-bold uppercase">{f.l}</p><p className="font-bold text-gray-900 text-sm">{f.v||"—"}</p></div>)}
            </div>
          )}
          {studentProfile && editingProfile && (
            <div className="grid grid-cols-1 gap-2">
              {["name","mobile","gender","cls","section","dept","passedOutYear","busNo","busPoint"].map(k=><input key={k} value={studentProfile[k]||""} onChange={e=>setStudentProfile(p=>({...p,[k]:e.target.value}))} placeholder={k} className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"/>)}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button onClick={()=>setEditingProfile(v=>!v)} className="px-5 py-2 rounded-xl font-black text-black text-sm hover:brightness-105 transition" style={{background:Y}}>{editingProfile?t.saveChanges:"Edit Profile"}</button>
            <button onClick={()=>setPushOn(v=>!v)} className={`px-5 py-2 rounded-xl font-black text-sm ${pushOn?"text-green-700 bg-green-100":"text-gray-500 bg-gray-100"}`}>Push notifications: {pushOn?"On":"Off"}</button>
            <button onClick={onLogout} className="px-5 py-2 rounded-xl font-black text-red-600 bg-red-50 text-sm">{t.signOut}</button>
          </div>
        </div>
      )}
      {tab === "theme" && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
          <p className="font-bold text-gray-900 text-sm">Theme Section</p>
          {Object.entries(THEMES).map(([k,v])=> (
            <button key={k} onClick={()=>setTheme(k)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-black ${theme===k?"border-gray-900":"border-gray-200"}`}>
              <span className="w-8 h-8 rounded-full border" style={{background:v.accent}}></span>
              <span>{v.name}</span>
              {theme===k && <span className="ml-auto text-xs">Active</span>}
            </button>
          ))}
        </div>
      )}
      {tab === "language" && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="font-bold text-gray-900 mb-4 text-sm">{t.language}</p>
          <div className="space-y-2">
            {[{k:"en",flag:"🇬🇧",name:"English"},{k:"ta",flag:"🇮🇳",name:"தமிழ் (Tamil)"},{k:"te",flag:"🇮🇳",name:"తెలుగు (Telugu)"}].map(l=>(
              <button key={l.k} onClick={()=>setLang(l.k)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border font-bold text-sm transition ${lang===l.k?"border-yellow-400 text-black":"border-gray-200 text-gray-600"}`} style={lang===l.k?{background:Y}:{}}>
                <span className="text-xl">{l.flag}</span>{l.name}{lang===l.k&&<span className="ml-auto text-xs">✓ Active</span>}
              </button>
            ))}
          </div>
        </div>
      )}
      {tab === "about" && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <p className="font-black text-gray-900">About DTMS</p>
          <div className="rounded-2xl p-4" style={{background:"#FFFBEB"}}>
            <p className="text-sm text-gray-700 font-semibold">DTMS (Dhaanish Transport Management System)</p>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              DTMS is a smart college transport management application designed to help students, drivers, and transport administrators manage daily bus transportation efficiently and safely.
            </p>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              The app provides real-time bus tracking, route details, student attendance, notifications, and transport updates in one platform. DTMS aims to reduce waiting time, improve communication, and make college transportation more organized and secure.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-black uppercase tracking-wide text-gray-500">Key Features</p>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "Live Bus Tracking",
                "Bus Route & Stop Details",
                "Student Bus Pass Information",
                "Driver & Bus Details",
                "Attendance Monitoring",
                "Push Notifications & Alerts",
                "Estimated Arrival Time (ETA)",
                "Emergency Contact Support",
                "Transport Fee & Payment Updates",
                "Admin Dashboard for Management",
              ].map((x)=> <li key={x} className="flex items-start gap-2"><span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black" style={{background:Y}}>✓</span><span>{x}</span></li>)}
            </ul>
          </div>

          <div className="rounded-2xl p-4 border border-gray-100 space-y-2">
            <p className="text-xs font-black uppercase tracking-wide text-gray-500">Our Mission</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              To provide a reliable, secure, and technology-driven transport system that improves the daily travel experience for students and staff.
            </p>
          </div>

          <div className="rounded-2xl p-4 border border-gray-100 space-y-2">
            <p className="text-xs font-black uppercase tracking-wide text-gray-500">Developed For</p>
            <p className="text-sm text-gray-700 leading-relaxed">Dhaanish Ahmed College of Engineering</p>
            <p className="text-sm text-gray-500 leading-relaxed">DTMS Project by Students & Developers Team</p>
          </div>
        </div>
      )}

      {tab === "college" && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="w-full h-52 bg-gray-100 relative overflow-hidden">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9!2d80.0524!3d12.8583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f5f77a461de1%3A0x8b62a1a1b1b1b1b1!2sDhaanish+Ahmed+College+of+Engineering!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" title="DACE"/>
          </div>
          <div className="p-5 space-y-1">
            <p className="font-black text-gray-900">Dhaanish Ahmed College of Engineering</p>
            <p className="text-sm text-gray-600">📍 Padappai, Kancheepuram District</p>
            <p className="text-sm text-gray-600">Tamil Nadu – 601 301, India</p>
            <p className="text-xs text-gray-400 mt-2">Approved by AICTE · Anna University · NAAC A+</p>
            <a href="https://maps.google.com/?q=Dhaanish+Ahmed+College+of+Engineering+Padappai" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 px-4 py-2 rounded-xl font-black text-black text-xs transition hover:brightness-105" style={{background:Y}}>📍 Open in Google Maps</a>
          </div>
        </div>
      )}
      {tab === "legal" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-50" style={{background:"#FFFBEB"}}>
              <p className="text-xs font-black text-gray-500 uppercase tracking-wider">⚖️ {t.legal} Documents</p>
            </div>
            <button onClick={()=>setLegalView("terms")} className="w-full flex items-center gap-4 px-5 py-4 border-b border-gray-50 hover:bg-yellow-50/50 transition-colors group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0" style={{background:"#FFFBEB"}}>📜</div>
              <div className="flex-1 text-left"><p className="font-black text-gray-900 text-sm">{t.termsConditions}</p><p className="text-xs text-gray-400 mt-0.5">Usage rules, responsibilities & limitations</p></div>
              <span className="text-gray-300 group-hover:text-yellow-500 transition font-bold text-lg">→</span>
            </button>
            <button onClick={()=>setLegalView("privacy")} className="w-full flex items-center gap-4 px-5 py-4 hover:bg-blue-50/30 transition-colors group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 bg-blue-50">🔒</div>
              <div className="flex-1 text-left"><p className="font-black text-gray-900 text-sm">{t.privacyPolicy}</p><p className="text-xs text-gray-400 mt-0.5">Data collection, usage & security practices</p></div>
              <span className="text-gray-300 group-hover:text-blue-500 transition font-bold text-lg">→</span>
            </button>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <p className="font-black text-gray-900 text-sm mb-3">Agreement Status</p>
            <label className="flex items-start gap-3 cursor-pointer">
              <div className="relative mt-0.5 shrink-0">
                <input type="checkbox" checked={!!legalAgreed} onChange={e=>{setLegalAgreed(e.target.checked?new Date().toLocaleDateString("en-IN"):null);if(e.target.checked)setToast("Agreement saved!");}} className="sr-only"/>
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${legalAgreed?"border-transparent":"border-gray-300"}`} style={legalAgreed?{background:Y}:{}}>
                  {legalAgreed && <span className="text-black text-xs font-black">✓</span>}
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800 leading-snug">{t.agreeTerms}</p>
                {legalAgreed ? <p className="text-xs text-green-600 font-bold mt-1">✅ {t.agreedOn}: {legalAgreed}</p> : <p className="text-xs text-gray-400 mt-1">Read both documents before agreeing</p>}
              </div>
            </label>
          </div>
          <div className="rounded-2xl p-4 text-center space-y-1" style={{background:BK}}>
            <p className="font-black text-white text-sm">© 2026 DTMS by NanoSpark</p>
            <p className="text-gray-500 text-xs">Dhaanish Ahmed College of Engineering</p>
            <p className="text-gray-600 text-xs">Padappai, Chennai · Tamil Nadu 601 301</p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="w-5 h-5 rounded flex items-center justify-center text-xs font-black text-black" style={{background:Y}}>🚌</div>
              <span className="text-xs text-gray-400">Smart Campus Transport</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════ SIDEBAR ═══════════ */
function Sidebar({ nav, page, setPage, user, role, studentProfile, lang, setLang, collapsed, setCollapsed, onLogout, setMob }) {
  return (
    <div className="flex flex-col h-full" style={{background:BK}}>
      <div className="flex items-center gap-2.5 px-4 py-5 border-b border-white/[0.06] shrink-0">
        <div className="w-8 h-8 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
          <img src={asset("locate/dc-badge.svg")} alt="Dhaanish Chennai DC badge" className="w-full h-full object-contain"/>
        </div>
        {!collapsed && <div><p className="font-black text-white text-sm leading-none">DTMS</p><p className="text-gray-600 text-xs mt-0.5">DACE</p></div>}
      </div>
      <nav className="flex-1 py-2 overflow-y-auto">
        {nav.map(n=>(
          <button key={n.id} onClick={()=>{setPage(n.id);setMob(false);}} className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-semibold transition-all text-left ${page===n.id?"text-black":"text-gray-500 hover:text-white hover:bg-white/[0.04]"}`} style={page===n.id?{background:Y,borderRadius:collapsed?"10px":"0 18px 18px 0",marginRight:6}:{}}>
            <span className="text-base shrink-0">{n.icon}</span>
            {!collapsed && <span className="truncate text-sm">{n.label}</span>}
          </button>
        ))}
      </nav>
      {!collapsed && (
        <div className="px-3 pb-2">
          <div className="rounded-xl p-3 border border-white/10" style={{background:"rgba(255,255,255,0.04)"}}>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-9 h-9 rounded-full overflow-hidden border-2 flex items-center justify-center shrink-0" style={{borderColor:Y,background:"#1a1a00"}}>
                {studentProfile?.photo ? <img src={studentProfile.photo} className="w-full h-full object-cover"/> : <span className="font-black text-sm" style={{color:Y}}>{user.name[0]}</span>}
              </div>
              <div className="min-w-0 flex-1"><p className="text-white text-xs font-black truncate">{studentProfile?.name||user.name}</p><p className="text-gray-600 text-xs">{role}</p></div>
            </div>
            {role==="Student"&&studentProfile?.busNo&&<p className="text-xs text-gray-500">🚌 Route {studentProfile.busNo}{studentProfile.dept?` · ${studentProfile.dept}`:""}</p>}
          </div>
        </div>
      )}
      <div className="px-3 pb-3 border-t border-white/[0.06] pt-2 shrink-0 space-y-1">
        {!collapsed && <button onClick={()=>setLang(l=>l==="en"?"ta":l==="ta"?"te":"en")} className="w-full flex items-center gap-2 py-2 px-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/[0.05] text-xs transition">🌐 {lang==="en"?"தமிழ்":lang==="ta"?"తెలుగు":"English"}</button>}
        <button onClick={onLogout} className={`w-full flex items-center gap-2 py-2 px-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-white/[0.05] text-xs transition ${collapsed?"justify-center":""}`}><span>⏻</span>{!collapsed&&TR[lang]?.signOut}</button>
        <button onClick={()=>setCollapsed(!collapsed)} className="w-full flex items-center justify-center py-1.5 rounded-lg text-gray-700 hover:text-white text-xs transition">{collapsed?"▶":"◀"}</button>
      </div>
    </div>
  );
}

/* ═══════════ NAV CONFIG ═══════════ */
function getNav(role, t) {
  const base = role === "Admin" ? [
    {id:"dashboard",icon:"📊",label:t.dashboard},
    {id:"locate",icon:"📡",label:"Locate"},
    {id:"gallery",icon:"🖼️",label:"Bus Gallery"},
    {id:"routes",icon:"🗺️",label:t.busRoutes},
    {id:"busUpdates",icon:"🚨",label:t.busUpdates},
    {id:"noticeBoard",icon:"📌",label:t.noticeBoard},
    {id:"feedback",icon:"💬",label:t.feedback},
  ] : [
    // For Faculty + Student, also show Dashboard
    {id:"dashboard",icon:"📊",label:t.dashboard},
    {id:role === "Driver" ? "attendance" : "myroute",icon:role === "Driver" ? "✅" : "📍",label:role === "Driver" ? "Attendance" : t.myRoute},
    {id:"routes",icon:"🗺️",label:t.busRoutes},
    {id:"locate",icon:"📡",label:"Locate"},
    {id:"gallery",icon:"🖼️",label:"Bus Gallery"},
    {id:"busUpdates",icon:"🚨",label:t.busUpdates},
    {id:"noticeBoard",icon:"📌",label:t.noticeBoard},
    {id:"feedback",icon:"💬",label:t.feedback},
  ];
  if (role === "Admin") base.push({id:"fleet",icon:"🚌",label:t.fleet},{id:"drivers",icon:"🧑‍✈️",label:t.drivers},{id:"reports",icon:"📈",label:t.reports});
  if (role === "Faculty") base.push({id:"drivers",icon:"🧑‍✈️",label:t.drivers});
  if (role === "Admin") base.push({id:"myroute",icon:"📍",label:t.myRoute});
  base.push({id:"settings",icon:"⚙️",label:t.settings});
  return base;
}

/* ═══════════ ROOT APP ═══════════ */
export default function App() {
  const [auth, setAuth] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mob, setMob] = useState(false);
  const [lang, setLang] = useState("en");
  const [studentProfile, setStudentProfile] = useState(null);
  const [showOnboard, setShowOnboard] = useState(false);
  const [busFleet, setBusFleet] = useState(BUSES);
  const [routeStops, setRouteStops] = useState(STOPS);
  const [theme, setTheme] = useState("yellow");
  const [busUpdates, setBusUpdates] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [notices, setNotices] = useState([]);
  const [driverPhotos, setDriverPhotos] = useState({});
  const [attendance, setAttendance] = useState([]);
  const [legalAgreed, setLegalAgreed] = useState(null);
  const clock = useClock();
  const t = TR[lang];

  const logout = () => { setAuth(null); setPage("dashboard"); setStudentProfile(null); setShowOnboard(false); };
  const homeForRole = (role) => role === "Admin" ? "dashboard" : role === "Driver" ? "attendance" : "myroute";
  if (!auth) return <div style={{"--dtms-accent":THEMES[theme].accent}}><Login onLogin={(uid,u)=>{setAuth({uid,u});if(["Student","Faculty","Driver"].includes(u.role))setShowOnboard(true);setPage(homeForRole(u.role));}} lang={lang} setLang={setLang}/></div>;
  if (showOnboard && ["Student","Faculty","Driver"].includes(auth?.u?.role)) return <div style={{"--dtms-accent":THEMES[theme].accent}}><Onboarding t={t} role={auth.u.role} buses={busFleet} stopsMap={routeStops} onDone={p=>{setStudentProfile(p);setShowOnboard(false);setPage(homeForRole(auth.u.role));}}/></div>;

  const { u } = auth;
  const role = u.role;
  const nav = getNav(role, t);
  const SW = collapsed ? 56 : 212;

  const renderPage = () => {
    switch(page) {
      case "dashboard":    return <Dashboard t={t} busUpdates={busUpdates} studentProfile={studentProfile} buses={busFleet} stopsMap={routeStops}/>;
      case "locate":       return <LocatePage/>;
      case "gallery":      return <BusGalleryPage/>;
      case "routes":       return <RoutesPage t={t} studentProfile={studentProfile} buses={busFleet} stopsMap={routeStops}/>;
      case "busUpdates":   return <BusUpdatesPage t={t} updates={busUpdates} setUpdates={setBusUpdates} role={role} userName={studentProfile?.name||u.name} buses={busFleet}/>;
      case "noticeBoard":  return <NoticeBoardPage t={t} role={role} busUpdates={busUpdates} setBusUpdates={setBusUpdates}/>;
      case "feedback":     return <FeedbackPage t={t} role={role} userName={studentProfile?.name||u.name} buses={busFleet} feedbacks={feedbacks} setFeedbacks={setFeedbacks}/>;
      case "fleet":        return <Fleet t={t} role={role} buses={busFleet} setBuses={setBusFleet} stopsMap={routeStops} setStopsMap={setRouteStops}/>;
      case "drivers":      return <DriversPage t={t} role={role} buses={busFleet} setBuses={setBusFleet} driverPhotos={driverPhotos} setDriverPhotos={setDriverPhotos}/>;
      case "reports":      return <Reports t={t} buses={busFleet} busUpdates={busUpdates} attendance={attendance} feedbacks={feedbacks} studentProfile={studentProfile}/>;
      case "attendance":   return <DriverAttendance buses={busFleet} userName={studentProfile?.name||u.name} attendance={attendance} setAttendance={setAttendance}/>;
      case "myroute":      return <MyRoute t={t} studentProfile={studentProfile} buses={busFleet} stopsMap={routeStops}/>;
      case "settings":     return <SettingsPage t={t} user={u} role={role} lang={lang} setLang={setLang} studentProfile={studentProfile} setStudentProfile={setStudentProfile} legalAgreed={legalAgreed} setLegalAgreed={setLegalAgreed} theme={theme} setTheme={setTheme} onLogout={logout}/>;
      default:             return <Dashboard t={t} busUpdates={busUpdates} studentProfile={studentProfile} buses={busFleet} stopsMap={routeStops}/>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{"--dtms-accent":THEMES[theme].accent}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=Manrope:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Manrope', sans-serif; box-sizing: border-box; }
        h1,h2,h3,.font-black { font-family: 'Syne', sans-serif; }
        ::-webkit-scrollbar { width: 3px; height: 3px; }
        ::-webkit-scrollbar-thumb { background: #F5C100; border-radius: 2px; }
        ::-webkit-scrollbar-track { background: transparent; }
        @keyframes pageRise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .page-rise { animation: pageRise .42s ease both; }
      `}</style>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full z-30 transition-all duration-300 shadow-xl" style={{width:SW}}>
        <Sidebar nav={nav} page={page} setPage={setPage} user={u} role={role} studentProfile={studentProfile} lang={lang} setLang={setLang} collapsed={collapsed} setCollapsed={setCollapsed} onLogout={logout} setMob={setMob}/>
      </aside>

      {/* Mobile drawer */}
      {mob && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="flex flex-col shrink-0 shadow-2xl" style={{width:212}}>
            <Sidebar nav={nav} page={page} setPage={setPage} user={u} role={role} studentProfile={studentProfile} lang={lang} setLang={setLang} collapsed={false} setCollapsed={setCollapsed} onLogout={logout} setMob={setMob}/>
          </div>
          <div className="flex-1 bg-black/70 backdrop-blur-sm" onClick={()=>setMob(false)}/>
        </div>
      )}

      {/* Main content */}
      <div className="transition-all duration-300" style={{marginLeft: window.innerWidth >= 768 ? SW : 0}}>
        {/* Topbar */}
        <header className="fixed top-0 right-0 z-20 flex items-center justify-between px-4 sm:px-5 py-3 bg-white border-b border-gray-100 shadow-sm transition-all duration-300" style={{left: window.innerWidth >= 768 ? SW : 0}}>
          <div className="flex items-center gap-3">
            <button onClick={()=>setMob(true)} className="md:hidden w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-lg hover:bg-yellow-100 transition">☰</button>
          <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 p-1 flex items-center justify-center shrink-0 relative">
              <img src={asset("locate/dc-badge.svg")} alt="Dhaanish Chennai DC badge" className="w-full h-full object-contain"/>
              {u.role === "Admin" && (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center" style={{background:Y}}>
                  🚌
                </span>
              )}
            </div>
            <div>
              <h2 className="font-black text-gray-900 text-sm sm:text-base">{nav.find(n=>n.id===page)?.label||t.dashboard}</h2>
              <p className="text-xs text-gray-400 hidden sm:block">{t.college}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-black text-gray-900">{clock.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</p>
              <p className="text-xs text-gray-500 font-mono tabular-nums">{clock.toLocaleTimeString("en-IN")}</p>
            </div>
            {busUpdates.filter(u=>u.issue==="accident"||u.issue==="breakdown").length > 0 && (
              <button onClick={()=>setPage("busUpdates")} className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-black bg-red-100 text-red-600 animate-pulse">
                🚨 {busUpdates.filter(u=>u.issue==="accident"||u.issue==="breakdown").length}
              </button>
            )}
            {legalAgreed && <span className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">⚖️ Agreed</span>}
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 flex items-center justify-center font-black text-black text-sm shadow-md cursor-pointer" style={{borderColor:Y,background:"#FFFBEB"}} onClick={()=>setPage("settings")}>
              {studentProfile?.photo ? <img src={studentProfile.photo} className="w-full h-full object-cover"/> : u.name[0]}
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="pt-[68px] px-4 sm:px-5 pb-24 md:pb-12 min-h-screen">
          <div className="max-w-6xl mx-auto pt-5">
            <div className="mb-5">
              <h1 className="text-lg sm:text-xl font-black text-gray-900">{nav.find(n=>n.id===page)?.label||t.dashboard}</h1>
              <p className="text-xs text-gray-400 mt-0.5">DTMS · {t.college} · 2026</p>
            </div>
            <div key={page} className="page-rise">{renderPage()}</div>
          </div>
        </main>
      </div>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-2xl grid grid-cols-4">
        {[{id:homeForRole(role),icon:"⌂",label:"Home"},{id:"myroute",icon:"📍",label:t.myRoute},{id:"noticeBoard",icon:"📌",label:t.noticeBoard},{id:"settings",icon:"⚙️",label:t.settings}].map(n=><button key={n.id} onClick={()=>setPage(n.id)} className={`py-2.5 text-[11px] font-black flex flex-col items-center gap-1 ${page===n.id?"text-black":"text-gray-400"}`}><span className="text-lg">{n.icon}</span>{n.label}</button>)}
      </nav>
    </div>
  );
}
