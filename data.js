// Senarai Sekuriti Patuh Syariah, Majlis Penasihat Syariah SC, berkuat kuasa 27 November 2026.
// Format: 'pasaran|sektor' -> 'kod nama;kod nama'. M = Pasaran Utama, A = ACE, L = LEAP. Akhiran Bhd digugurkan.
const SEKTOR = {
 "I": [
  "Produk & perkhidmatan industri",
  "Industrial products & services"
 ],
 "C": [
  "Produk & perkhidmatan pengguna",
  "Consumer products & services"
 ],
 "T": [
  "Teknologi",
  "Technology"
 ],
 "R": [
  "Hartanah",
  "Property"
 ],
 "B": [
  "Pembinaan",
  "Construction"
 ],
 "P": [
  "Perladangan",
  "Plantation"
 ],
 "E": [
  "Tenaga",
  "Energy"
 ],
 "L": [
  "Pengangkutan & logistik",
  "Transportation & logistics"
 ],
 "H": [
  "Penjagaan kesihatan",
  "Healthcare"
 ],
 "M": [
  "Telekomunikasi & media",
  "Telecommunications & media"
 ],
 "U": [
  "Utiliti",
  "Utilities"
 ],
 "F": [
  "Perkhidmatan kewangan",
  "Financial services"
 ]
};
const SC = {
"M|I": "7086 Ablegroup;5198 ABM Fujiya;7219 Aizo Group;4758 Ancom Nylex;6556 Ann Joo Resources;5015 APM Automotive Holdings;7214 A-Rank;7020 Asteel Group;7162 Astino;5302 Aurelius Technologies;7579 AWC;5021 AYS Ventures;7005 B.I.G. Industries;6998 Bintai Kinden Corporation;7036 Borneo Oil;5100 BP Plastics Holding;7221 BSL Corporation;7188 BTM Resources;2852 Cahya Mata Sarawak;7076 CB Industrial Product Holding;5273 Chin Hin Group;5007 Chin Well Holdings;5797 Choo Bee Metal Industries;7016 Chuan Huat Resources;7245 Citaglobal;7018 CME Group;2127 Comfort Gloves;5037 Compugates Holdings;8435 Concrete Engineering Products;5317 CPE Technology;0291 Critical Holdings;5094 CSC Steel Holdings;7157 CYL Corporation;5276 Dancomech Holdings;7212 Destini;5165 DFCITY Group;7114 D'nonce Technology;7169 Dominant Enterprise;0269 DS Sigma Holdings;7233 Dufu Technology Corp.;5192 EC Excel Holdings;0064 Efficient E-Solutions;8907 EG Industries;5208 EITA Resources;5056 Engtex Group;7217 Eonmetall Group;7773 EP Manufacturing;5101 Evergreen Fibreboard;7229 Favelle Favco;5322 Feytech Holdings;3107 Fima Corporation;9318 Fitters Diversified;5197 Focus Lumber;5277 FoundPac Group;7197 Ge-Shen Corporation;0039 GFM Services;7192 GIIB Holdings;5220 Globaltec Formation;5649 Golden Pharos;3247 GUH Holdings;0296 HE Group;5095 Heveaboard;5151 Hextar Global;0161 Hextar Industries;5072 Hiap Teck Venture;8443 HIL Industries;9601 Ho Wah Genting;5291 HPMT Holdings;0185 HSS Engineers;5000 Hume Cement Industries;7222 Imaspro Corporation;5178 Ingenieur Gudang;6874 JAG Capital;5673 Jentayu Sustainables;0054 Karyon Industries;7199 Kein Hing International;0151 Kelington Group;6211 Kia Lim;5371 Kim Hin Industry;9466 KKB Engineering;5035 Knusford;6971 Kobay Technology;7017 Komarkcorp;9121 KPS Consortium;6491 Kumpulan Fima;7033 Kumpulan H & L High-Tech;9083 Kumpulan Jetson;5843 Kumpulan Perangsang Selangor;8362 KYM Holdings;0268 L&P Global;9326 LB Aluminium;9881 Leader Steel Holdings;5232 Leon Fuat;7170 LFE Corporation;4235 Lion Industries Corporation;8486 Lion Posim;5068 Luster Industries;3794 Malayan Cement;5916 Malaysia Smelting Corporation;5098 Malaysia Steel Works (KL);7029 Master-Pack Group;7123 Maxland;7099 Mayu Global Group;7004 MCE Holdings;5327 Mega Fortris;3778 Melewar Industrial Group;0207 Mestron Holdings;0043 Metronic Global;5001 Mieco;5576 Minho (M);5152 Muar Ban Lee Group;3883 Muda Holdings;5087 Mycron Steel;0270 NationGate Holdings;7241 Nextgreen Global;7140 OKA Corporation;5298 OM Holdings Ltd;5065 Ornapaper;7225 P.A. Resources;7095 P.I.E. Industrial;8419 Pansar;5331 Pantech Global;5125 Pantech Group Holdings;5271 Pecca Group;5436 Perusahaan Sadur Timah Malaysia (Perstima);5219 Pestec International;5183 PETRONAS Chemicals Group;8117 PGF Capital;7163 PJBumi;7172 PMB Technology;6637 PNE PCB;8869 Press Metal Aluminium Holdings;9873 Prestar Resources;7201 Progressive Impact Corporation;0196 QES Group;7498 Ralco Corporation;7232 Resintech;9954 RGT;9741 Rohas Tecnic;8745 S & F Capital;9822 SAM Engineering & Equipment (M);5147 Samchem Holdings;7811 Sapura Industrial;9237 Sarawak Consolidated Industries;7239 Scanwolf Corporation;4731 Scientex;7073 Seacera Group;5308 Seng Fong Holdings;7115 SKB Shutters Corporation;7155 SKP Resources;7248 SLP Resources;0225 Southern Cable Group;5665 Southern Steel;6904 Subur Tiasa Holdings;7207 Success Transformer Corporation;5211 Sunway;7235 Superlon Holdings;8702 Texchem Resources;7034 Thong Guan Industries;7854 Timberwell;5330 TMK Chemical;7285 Tomypak Holdings;5010 Tong Herr Resources;7173 Toyo Ventures Holdings;7100 Uchi Technologies;7137 UMS Holdings;5340 UMS Integration Ltd;7227 UMS-Neiken Group;7091 Unimech Group;0257 Unique Fire Holdings;7133 United U-Li Corporation;6963 V.S. Industry;8176 Wavefront;7231 Wellcall Holdings;5009 White Horse;7050 Wong Engineering Corporation;7025 Woodlandor Holdings;5048 YB Ventures;7014 YLI Holdings",
"M|C": "7167 Able Global;1481 Advance Synergy;6599 AEON Co. (M);7315 AHB Holdings;5238 AirAsia Group;2658 Ajinomoto (Malaysia);6351 Amway (Malaysia) Holdings;6432 Apollo Food Holdings;7722 Asia Brands;5025 Auro Holdings;8885 Avillion;5196 Berjaya Food;5248 Bermaz Auto;5358 Big Caring Group;9288 Bonia Corporation;2828 C.I. Holdings;7174 CAB Cakaran Corporation;7128 CAM Resources;5099 Capital A;7035 CCK Consolidated Holdings;7209 Cheetah Holdings;5104 Citra Nusa Holdings;5336 CUCKOO International (MAL);9423 CWG Holdings;5166 Cyberjaya Education Group;1619 DRB-HICOM;3026 Dutch Lady Milk Industries;5318 DXN Holdings;0239 Ecomate Holdings;5337 Eco-Shop Marketing;9091 Emico Holdings;5351 Empire Premium Food;7149 Eng Kah Corporation;5081 Esthetics International Group;9946 ETA Group;7208 Euro Holdings;7094 Eurospan Holdings;1287 Exsim Hospitality;5306 Farm Fresh;0304 Farm Price Holdings;8605 Federal International Holdings;6939 Fiamma Holdings;0157 Focus Point Holdings;9172 Formosa Prosonic Industries;3689 Fraser & Neave Holdings;7184 G3 Global;5592 Grand Central Enterprises;0136 Greenyield;5102 Guan Chong;5335 HI Mobility;5346 Hock Soon Capital;5160 Homeritz Corporation;3301 Hong Leong Industries;5024 Hup Seng Industries;8478 Hwa Tai Industries;9113 Iconic Worldwide;7223 Jadi Imaging Holdings;7152 Jaycorp;8672 Kamdar Group (M);5247 Karex;7216 Kawan Food;7062 Khind Holdings;0180 Kim Teck Cheong Consolidated;9385 Lay Hong;8079 Lee Swee Kiat Group;5328 Life Water;7089 Lii Hen Industries;7234 Lotus Circular;8303 Lotus KFM;7085 LTKM;7243 Magma Group;7087 Magni-Tech Industries;3662 Malayan Flour Mills;3891 Malayan United Industries;5983 MBM Resources;2097 Meta Bright Group;7935 Milux Corporation;0229 Mobilia Holdings;5296 Mr D.I.Y. Group (M);5202 MSM Malaysia Holdings;5316 MST Golf Group;4707 Nestle (Malaysia);7060 New Hoong Fatt Holdings;7154 NexG Bina;7139 Niche Capital Emas Holdings;5066 NTPM Holdings;5533 OCB;0049 Oceancash Pacific;5079 One Glove Group;5260 Only World Group Holdings;7107 Oriental Food Industries Holdings;7052 Padini Holdings;4081 Pan Malaysia Corporation;5022 Paos Holdings;9407 Paragon Union;5657 Parkson Holdings;6068 PCCS Group;9997 Pensonic Holdings;0186 Perak Transit;7080 Permaju Industries;8532 Pertama Digital;5681 PETRONAS Dagangan;5080 Poh Kong Holdings;7237 Power Root;4065 PPB Group;7168 PRG Holdings;7134 PWF Corporation;7084 QL Resources;7006 Rhong Khen International;9776 Rivertree STF Synergies;0183 Salutica;5157 SaudiGold Group;0212 SDS Group;9792 SEG International;5305 Senheng New Retail;7180 Sern Kou Resources;7412 SHH Resources Holdings;7246 Signature International;4197 Sime Darby;5242 Solid Automotive;0326 Sorento Capital;7103 Spritzer;7186 SWS Capital;7211 Tafi Industries;4405 Tan Chong Motor Holdings;8966 Techbase Industries;7439 Teck Guan Perdana;7200 Tek Seng Holdings;7252 Teo Seng Capital;0012 Three-A Resources;7230 Tomei Consolidated;7176 TPC Plus;7757 UPA Corporation;7203 Wang-Zheng;0197 Wegmans Holdings;7121 XL Holdings;5159 Yoong Onn Corporation;0250 YX Precious Metals;5131 Zhulian Corporation",
"M|T": "0258 Agmo Holdings;7181 ARB;0276 Autocount Dotcom;5204 AwanBiru Technology;5195 Censof Holdings;0277 Cloudpoint Technology;0246 Cnergenz;5301 CTOS Digital;0051 Cuscapi;7204 D & O Green Technologies;4456 Dagang Nexchange;8338 Dataprep Holdings;5216 Datasonic Group;5036 Edaran;0090 Elsoft Research;0065 Excel Force MSC;0128 Frontken Corporation;9377 FSBM Holdings;0104 Genetec Technology;0208 Greatech Technology;5028 HeiTech Padu;0166 Inari Amertron;9393 Industronics;0253 Infoline Tec Group;5309 ITMAX System;5161 JCY International;0146 JF Technology;0127 JHM Consolidation;9334 KESM Industries;0143 Key Asic;0249 LGMS;3867 Malaysian Pacific Industries;5011 Mesiniaga;5286 Mi Technovation;0126 Microlink Solutions;0113 MMS Ventures;0083 Notion VTec;0040 OpenSys (M);7160 Pentamaster Corporation;0200 Revenue IF;5357 SkyeChip;0117 SMRT Holdings;0259 SNS Network Technology;5356 Stratus Global Holdings;9008 Tegra;9075 Theta Edge;4359 Turiya;5005 Unisem (M);5292 UWC;0097 ViTrox Corporation;5162 VSTECS;0008 Willownex;0138 Zetrix AI",
"M|R": "7007 ARK Resources Holdings;4057 Asian Pac Holdings;5182 Avaland;7120 Axteria Group;2305 Ayer Holdings;6602 BCB;6378 BEDI;9814 Bertam Alliance;6173 Bina Darulaman;7187 Chin Hin Group Property;5738 Country Heights Holdings;5049 Country View;6718 Crescendo Corporation;7198 DPS Resources;8206 Eco World Development Group;3557 Ecofirst Consolidated;6076 Encorp;6815 Eupe Corporation;6041 Farlim Group (Malaysia);1147 Global Oriental;5020 Glomac;9962 Gromutual;7105 HCK Capital Group;5062 Hua Yang;4251 I-Bhd;5084 Ibraco;9687 Ideal Capital;5249 IOI Properties Group;1589 Iskandar Waterfront City;8923 Jiankun International;7077 Kerjaya Prospek Property;5038 KSL Holdings;7179 Lagenda Properties;3174 Land & General;7131 Land 33;8494 LBI Capital;5789 LBS Bina Group;3573 Lien Hoe Corporation;7617 Magna Prima;8583 Mah Sing Group;8141 Majuperak Holdings;1651 Malaysian Resources Corporation;6181 Malton;5236 Matrix Concepts Holdings;4022 Maxim Global;1694 Menang Corporation (M);5040 Meridian;8893 MK Land Holdings;3913 MUI Properties;5073 Naim Holdings;0056 NCT Alliance;5827 Oriental Interest;3611 Paragon Globe;1724 Paramount Corporation;2682 Parkwood Holdings;6912 Pasdec Holdings;7055 PLB Engineering;5075 Plenitude;7010 PTT Synergy Group;5313 Radium Development;7765 Rapid Synergy;8664 S P Setia;4596 Sapura Resources;5207 SBC Corporation;4286 Seal Incorporated;2224 Selangor Dredging;5288 Sime Darby Property;7249 Skygate Solutions;5315 Skyworld Development;4375 South Malaysia Industries;3743 Sunsuria;1538 Symphony Life;5191 Tambun Indah Land;2429 Tanco Holdings;0230 Teladan Group;5239 Titijaya Land;5401 Tropicana Corporation;7079 TWL Holdings;5148 UEM Sunrise;5200 UOA Development;7003 Y&G Corporation;3158 YNH Property;7066 Yong Tai",
"M|B": "7078 Ahmad Zaki Resources;5293 AME Elite Consortium;5329 Azam Jaya;5190 Benalec Holdings;5932 Bina Puri Holdings;7195 Binastra Corporation;8052 Central Global;8591 Crest Builder Holdings;7528 DKLS Industries;5253 Econpile Holdings;8877 Ekovest;4847 Epicon;5205 Eversendai Corporation;7047 FBG Holdings;5226 Gabungan AQRS;9261 Gadang Holdings;5398 Gamuda;0198 GDB Holdings;5345 Geohan Corporation;3204 George Kent (Malaysia);3336 IJM Corporation;7240 Infraharta Holdings;0192 Inta Bina Group;4723 JAKS Resources;7161 Kerjaya Prospek Group;5171 Kimlun Corporation;5310 Kumpulan Kitacon;9628 Lebtech;0351 Lim Seong Hai Capital;5129 Melati Ehsan Holdings;8192 Mercury Industries;7595 MGB;9571 Mitrajaya Holdings;0245 MN Holdings;5085 Mudajaya Group;5703 Muhibbah Engineering (M);7071 OCR Group;8311 Pesona Metro Holdings;9598 Pintaras Jaya;5070 Protasco;6807 Puncak Niaga Holdings;5172 Sinaran Advance Group;5263 Sunway Construction Group;9717 Sycal Ventures;5054 TRC Synergy;5042 TSR Capital;5297 Tuju Setia;7145 TXCD;5006 Varia;7070 Vizione Holdings;9679 WCT Holdings;7028 Zecon;2283 Zelan",
"M|P": "7054 Astral Asia;1899 Batu Kawan;5069 BLD Plantation;8982 Cepatwawasan Group;5029 Far East Holdings;2291 Genting Plantations;7382 Golden Land;2135 Gopeng;5138 Hap Seng Plantations Holdings;7501 Harn Len Corporation;2607 Inch Kenneth Kajang Rubber Public Ltd Co;6262 Innoprise Plantations;1961 IOI Corporation;4383 Jaya Tiasa Holdings;5323 Johor Plantations Group;5027 Kim Loong Resources;1996 Kretam Holdings;2445 Kuala Lumpur Kepong;5223 Mentiga Corporation;5026 MHC Plantations;5319 MKH Oil Palm (East Kalimantan);9695 PLS Plantations;5113 Rimbunan Sawit;2542 Riverview Rubber Estates;5126 Sarawak Oil Palms;5135 Sarawak Plantation;5285 SD Guthrie;4316 Sin Heng Chan (Malaya);5012 Ta Ann Holdings;2054 TDM;5112 TH Plantations;9059 TSH Resources;2593 United Malacca;2089 United Plantations;4243 W T K Holdings",
"M|E": "5115 Alam Maritim Resources;0168 BM Greentech;5210 Bumi Armada;5257 Carimin Petroleum;5184 Cypark Resources;5141 Dayang Enterprise Holdings;5132 Deleum;7277 Dialog Group;8613 ENRA Group;7253 Handal Energy;4324 Hengyuan Refining Company;5199 Hibiscus Petroleum;5321 Keyfield International;0193 Kinergy Advancement;5255 Lianson Fleet Group;5186 Malaysia Marine and Heavy Engineering Holdings;0340 Northern Solar Holdings;5614 NuEnergy Holdings;7108 Perdana Petroleum;5133 Petra Energy;3042 Petron Malaysia Refining & Marketing;0091 Propel Global;0219 Reservoir Link Energy;0223 Samaiden Group;0215 Solarvest Holdings;7228 T7 Global;0118 Trive Property Group;7250 Uzma;5218 Vantris Energy;5243 Velesto Energy;5142 Wasco;5343 Wasco Greenergy",
"M|L": "7218 Arka;5259 Avangaad;5032 Bintulu Port Holdings;7117 CJ Century Logistics Holdings;7210 FM Global Logistics Holdings;7676 G Capital;0078 GDEX;5136 Hextar Technologies Solutions;7013 Hubline;5078 Marine & General;3816 MISC;5352 MTT Shipping and Logistics;5348 Orkim;8346 Perak Corporation;4634 Pos Malaysia;5145 Sealink International;7053 See Hup Consolidated;5173 Shin Yang Group;6521 Suria Capital Holdings;5303 Swift Haulage;5149 TAS Offshore;5140 Tasco;5246 Westports Holdings;5267 Xin Hwa Holdings",
"M|H": "7191 Adventa;0303 Alpha IVF Group;0163 Careplus Group;7148 Duopharma Biotech;5168 Hartalega Holdings;7803 Hextar Healthcare;5225 IHH Healthcare;7153 Kossan Rubber Industries;0002 Kotra Industries;5878 KPJ Healthcare;5341 LAC Med;0201 Nova Wellness Group;0222 Optimax Holdings;7081 Pharmaniaga;5555 Sunway Healthcare Holdings;0001 Supercomnet Technologies;7106 Supermax Corporation;0101 TMC Life Sciences;7113 Top Glove Corporation;0256 UMediC Group",
"M|M": "7031 Amtel Holdings;6888 Axiata Group;6947 CelcomDigi;0059 Ecobuilt Holdings;0082 Green Packet;6012 Maxis;5090 Media Chinese International Ltd;0172 OCK Group;5332 Reach Ten Holdings;0032 REDtone Digital;5252 Sasbadi Holdings;9431 Seni Jaya Corporation;4863 Telekom Malaysia;5031 TIME dotCom",
"M|U": "7471 Eden Inc.;5209 Gas Malaysia;5264 Malakoff Corporation;3069 Mega First Corporation;5041 PBA Holdings;6033 PETRONAS Gas;5272 Ranhill Utilities;8567 Salcon;8524 Taliworks Corporation;5347 Tenaga Nasional",
"M|F": "5258 Bank Islam Malaysia;1818 Bursa Malaysia;3441 Johan Holdings;1171 MBSB;9296 RCE Capital;6139 Syarikat Takaful Malaysia Keluarga",
"A|I": "0397 5E Resources Holdings;0218 ACO Group;0122 Advance Information Marketing;0391 Ambest Group;0399 AMS Advanced Material;0038 Artroniq;0105 Asia Poly Holdings;0362 ASM Automation Group;0098 Aumas Resources;0187 BCM Alliance;0263 Betamek;0455 Bus Cap;0313 BWYS Group;0238 CEKD;0348 Chemlite Innovation;0341 Colform Group;0240 Coraza Integrated Technology;0261 Cosmos Technology International;0323 Crest Group;0331 Cropmate;0227 Econframe;0255 Ecoscience International;0477 EcoSys (Malaysia);0453 EI Power;0317 EPB Group;0072 Erdasan Group;0100 ES Ceramics Technology;0190 Eversafe Rubber;0370 Express Powerr Solutions (M);0084 Fast Energy Holdings;0355 Fibromat (M);0231 Flexidynamic Holdings;0475 GB Bond Holdings;0284 Glostrext;0469 GTA Holdings;0175 HHRG;0160 Hiap Huat Holdings;0188 HLT Global;0228 HPP Holdings;0366 Icents Group Holdings;0376 Insights Analytics;0390 ISF Group;0024 JAG;0307 Kawan Renergy;0392 Kee Ming Group;0322 KHPT Holdings;0293 KJTS Group;0266 Leform;0462 Liftech Group;0295 Master Tec Group;0167 MClean Technologies;0288 Minox International Group;0213 MTAG Group;0482 MyDCD;0325 Northeast Group;0389 One Gasmaster Holdings;0368 Oxford Innotech;0471 Pioneer Heat Holdings;0289 PLYTEC Holding;0379 PMW International;0381 Polymer Link Holdings;0377 Powertechnic Group;0217 Powerwell Holdings;0383 PSP Energy;0081 Rekatech Capital;0133 Sanichi Technology;0028 Scope Industries;0055 Sersol;0306 Smart Asia Chemical;0321 Solar District Cooling Group;0459 Sum Technology;0349 Sumisaujana Group;0337 Swift Energy Technology;0211 Tashin Holdings;0089 Tex Cycle Technology (M);0302 Topmix;0297 TSA Group;0247 Unitrade Industries;0232 Volcano;0298 Wentel Engineering Holdings;0353 West River;0352 WTEC Group;0025 YBS International;0248 Yew Lee Pacific Group;0301 Zantat Holdings",
"A|C": "0365 A1 A.K. Koh Group;0309 Agricore CS Holdings;0380 Aquawalk Group;0210 Arvex;0179 Bioalpha Holdings;0385 BMS Holdings;0470 Butterfield FB;0371 Camaroe;0335 Carlo Rino Group;0281 Daythree Digital;0205 DPI Holdings;0467 Enest Group;0473 Evocom;0378 Farmiera;0398 Golden Destinations Group;0460 HSS Holdings;0170 Kanger International;0095 MAG Holdings;0450 Manforce Group;0478 NWE Resources Group;0357 Oasis Home Holding;0327 OB Holdings;0312 Ocean Fresh;0252 Orgabio Holdings;0338 Oriental Kopi Holdings;0356 PEOPLElogy;0171 PeterLabs Holdings;0260 PT Resources Holdings;0342 RichTech Digital;0465 RNG Tech;0300 SBH Marine Holdings;0158 SCC Holdings;0178 SEDANIA Innovator;0316 Sik Cheong;0216 Spring Art Holdings;0287 SSF Home Group;0330 Supreme Consolidated Resources;0279 Synergy House;0393 Teamstar;0333 Vanzo Holdings;0271 Wellspire Holdings",
"A|T": "0328 3REN;0181 Aemulus Holdings;0209 AIMFLEX;0079 Aldrich Resources;0068 Asdion;0191 Cabnet Holdings;0131 Divfex;0267 ECA Integrated Solution;0278 Edelteq Holdings;0107 Eduspec Holdings;0174 EVD;0311 Go Hub Capital;0060 Harvest Miracle Capital;0358 ICT Zone Asia;0023 IFCA MSC;0483 Impact Capital Holdings;0265 Infomina;0010 Iris Group;0036 Key Alliance Group;0111 K-One Technology;0176 Kronologi Asia;0112 Mikro MSC;0456 MM Computer Systems;0070 MQ Technology;0395 OGX Group;0275 Oppstar;0290 Panda Eco System;0457 Pentech Holdings;0202 Radiant Globaltech;0236 Ramssol Group;0479 RedPlanet;0203 Securemetric;0251 SFP Tech Holdings;0093 Solution Group;0466 SRKK AI;0132 TechnoDex;0343 TechStore;0145 TFP Group;0375 THMY Holdings;0272 TT Vision Holdings;0319 VETECE Holdings;0069 Vinvest Capital Holdings;0120 VisDynamics Holdings;0050 WTS Capital;0086 YGL Convergence;0094 Zen Tech International",
"A|R": "0452 Gold Li Holdings;0481 KEB",
"A|B": "0396 Adnex Group;0226 Aneka Jaringan Holdings;0345 ES Sunlogy;0206 Gagasan Nadi Cergas;0237 Haily Group;0359 Hartanah Kenyalang;0451 Inspace Creation;0292 Jati Tinggi Group;0177 Midtown Group;0235 Nestcon;0109 SC Estate Builder;0360 Signature Alliance Group;0480 SKA Capital;0476 SLGC;0045 Southern Score Builders;0241 Taghill Holdings;0221 TCS Group Holdings;0310 UUE Holdings;0273 Vestland;0102 Waja Konsortium;0347 Wawasan Dengkil Holdings;0162 Widad Group",
"A|E": "0318 Elridge Energy Holdings;0458 Elsa;0367 Enproserve Group;0369 JS Solar Holding;0220 Ocean Vantage Holdings;0233 Pekat Group;0320 Steel Hawk;0262 Sunview Group;0468 United Asiapac Energy;0373 Verdant Solar Holdings",
"A|L": "0299 AGX Group;0048 Ancom Logistics;0282 KGW Group;0034 MMAG Holdings;0305 Sin-Kung Logistics;0080 Straits Energy Resources;0199 Tri-Mode System (M)",
"A|H": "0243 Cengild Medical;0283 DC Healthcare Holdings;0182 LKL International;0155 Malaysian Genomics Resource Centre;0329 Metro Healthcare;0363 PMCK;0332 Topvision Eye Specialist",
"A|M": "0195 Binasat Communications;0173 Catcha Digital;0096 Nexgram Holdings;0017 Nova Technology Services;0123 Privasia Technology;0007 PUC;0386 SBS Nexus;0129 Silver Ridge Holdings;0165 XOX",
"A|U": "0011 Brite-Tech",
"L|I": "03067 Associated Air-Pak Industries;03024 CE Technology;03029 GPP Resources;03040 Jishan;03027 MMIS;03031 Polydamic Group;03052 Ray Go Solar Holdings;03033 Supergenics;03061 TP Tec Holding;03062 TSiC;03043 UCI Resources",
"L|C": "03051 Alpha Ocean Resources;03037 Aurora Italia International;03012 Baba Eco Group;03068 Bentley Music Group;03053 CC International;03019 Matrix Parking Solution Holdings;03072 Milolo;03064 MyAxis Group;03071 Noesis Exed;03063 Ping Edge Technology;03009 SEERS",
"L|T": "03011 Amlex Holdings;03069 BIMOffice Group;03039 RTS Technology Holdings;03057 Sancy;03008 SL Innovation Capital;03058 Total Dynamic Holdings",
"L|B": "03042 BV Land Holdings;03073 ESYS Holdings;03065 LPC Group;03050 Sunmow Holding;03017 Uni Wall Aps Holdings",
"L|P": "03055 DSR Taiko",
"L|H": "03023 Smile-Link Healthcare Global",
"L|F": "03059 Autoris Group Holdings",
};
// 54 kaunter yang baharu diklasifikasikan patuh syariah pada 27 Nov 2026
const BAHARU = "0328 0303 0210 03067 5025 2305 5358 0455 0470 0371 0173 0261 0255 0477 0458 0090 0467 03073 7094 0473 0475 3204 0469 4324 0460 0483 0481 0322 5232 0462 0182 0095 7004 0456 0482 0340 5614 0478 0220 6068 0457 0471 7010 0479 0465 0480 0476 0466 5356 6904 0459 03058 0468 0247".split(' ');
// 23 kaunter dalam Jadual 2 (tidak patuh) pada 27 Nov 2026; 3 yang terakhir di BARU_TAK_PATUH ialah penyenaraian baharu yang tidak patuh sejak mula
const GUGUR = "7609 Ajiya;0339 CBH Engineering Holding;0372 Cheeding Holdings;03066 Croesus IT Holdings;0463 Eckem Holdings;0472 EGH International;7943 Greentronics Technology;0035 Hextar Capital;03060 Hydropipes;6769 JKG Land;0308 KTI Landmark;5143 Luxchem Corporation;0350 MSB Global Group;0361 Pan Merchant;0022 Parlo;0461 RT Pastry Holdings;7132 SMIS Corporation;5134 Southern Acids (M);2259 Talam Transform;2739 Techna-X;4995 Versatile Creative;5016 Warisan TC Holding;7178 Y.S.P. Southeast Asia Holding".split(';');
// Angka kewangan 69 syarikat besar, dilihat di TradingView pada 25 Dis 2026 (TTM / suku terkini).
// ticker kod harga | modal pasaran (RM b) | P/E | pertumbuhan EPS % | hasil dividen % | hasil (RM j) | pertumbuhan hasil % | untung bersih (RM j)
// | margin bersih % | ROE % | margin aliran tunai bebas % | hutang/ekuiti | nisbah semasa | prestasi harga 1B 3B 6B 1T 5T % (s = sejak penyenaraian) | julat harian purata 1 bulan %
const FIN = `TENAGA 5347 12.38 72.16 15.94 11.69 4.12 71470 10.80 4530 6.33 9.00 4.47 1.83 0.83 -0.96 -5.50 -12.94 -9.10 33.41 1.87
IHH 5225 7.36 65.03 28.18 0.00 1.49 27300 5.59 2310 8.45 7.46 7.64 0.49 0.57 -7.19 -9.25 -13.62 -14.81 12.20 2.29
PMETAL 8869 6.41 52.82 18.39 47.03 1.40 17950 14.16 2870 16.00 28.20 7.10 0.56 2.15 0.63 -14.08 -16.97 -10.47 14.87 3.42
SDG 5285 5.79 40.04 14.22 1.34 3.72 20520 -0.63 2820 13.72 15.22 2.98 0.37 1.38 -2.20 -8.10 -3.50 4.32 53.58 2.64
MISC 3816 8.20 36.6 12.86 124.79 4.63 14420 23.86 2850 19.74 7.93 15.56 0.34 1.39 6.77 2.50 4.59 8.75 18.33 3.47
PETGAS 6033 18.18 35.97 19.07 5.97 3.96 6260 -2.41 1890 30.12 13.06 17.20 0.16 1.75 5.09 5.45 4.24 1.00 6.32 1.65
PCHEM 5183 3.72 29.76 124.00 - 2.69 29140 2.83 240 0.82 0.66 6.46 0.15 1.49 -2.87 -19.13 -5.58 3.62 -57.09 4.19
CDB 6947 2.51 29.45 18.72 19.09 5.58 13150 2.79 1570 11.97 9.90 23.26 0.87 0.58 8.19 -3.83 -7.72 -23.48 -35.64 3.39
MAXIS 6012 3.70 29.02 17.27 11.74 4.86 10950 3.96 1680 15.35 26.91 16.45 1.39 0.55 -0.54 2.78 8.82 -4.15 -15.14 2.42
SUNWAY 5211 4.25 28.73 2.72 839.55 1.18 20180 90.62 10550 52.26 52.09 3.33 0.69 1.03 3.41 -9.38 -17.64 -25.44 156.02 3.60
TM 4863 7.16 27.48 19.58 -36.81 3.91 12150 4.19 1400 11.55 13.41 15.73 0.33 1.02 -6.28 -8.44 -5.67 -10.05 34.08 2.40
IOICORP 1961 4.20 26.24 15.56 42.03 2.98 11690 -0.21 1690 14.49 13.30 6.49 0.26 2.47 -2.33 -12.13 -0.94 4.48 11.11 2.55
GAMUDA 5398 4.21 25.74 23.30 5.67 2.38 19840 26.60 1090 5.52 8.45 -6.36 1.08 1.66 -8.28 -12.84 -1.86 -15.46 188.36 2.77
KLK 2445 21.74 24.2 - -114.40 2.76 27500 9.90 -118.39 -0.43 -0.87 -0.36 0.99 1.39 4.92 -3.29 3.43 8.70 1.59 2.69
WPRTS 5246 6.86 23.68 18.06 32.01 3.92 3890 42.06 1300 33.48 31.25 44.92 0.77 1.08 -0.29 2.08 14.52 19.72 74.55 2.36
NESTLE 4707 98.32 23.06 33.75 59.40 2.54 7230 8.39 683.18 9.45 102.60 11.32 0.63 0.57 5.72 5.49 3.10 -14.73 -25.23 1.95
SUNMED 5555 1.95 22.44 70.40 - 0.00 2610 - 319.04 12.21 10.87 2.30 0.43 1.46 -6.70 -6.25 7.73 14.71s 14.71s 3.18
PETDAG 5681 19.28 19.15 16.69 5.35 4.82 53340 45.39 1150 2.15 19.26 6.38 0.02 1.30 -0.62 -4.08 4.22 -2.43 -3.60 1.88
UTDPLT 2089 29.16 18.16 21.23 7.23 4.05 2690 9.16 854.75 31.83 29.11 25.35 0.03 3.53 -5.94 -11.74 -10.55 -0.82 212.88 2.11
VITROX 0097 9.11 17.26 57.59 173.70 0.20 1420 102.06 301 21.23 24.40 -8.13 0.06 2.64 -5.10 -7.79 17.55 119.52 82.38 3.36
AXIATA 6888 1.75 16.09 51.47 75.26 5.71 11760 -28.02 313.36 3.89 2.29 19.08 0.89 0.65 4.17 4.79 -16.27 -32.43 -52.45 3.66
SIME 4197 2.20 14.99 8.23 12.78 6.36 68140 -2.42 1820 2.68 9.47 4.23 0.52 1.54 -8.33 -10.57 3.77 3.77 -0.45 3.86
IOIPG 5249 2.70 14.87 7.08 26.55 2.96 5270 32.96 2100 39.81 8.38 20.58 1.30 3.13 -6.90 -22.86 -33.33 1.50 170.00 3.86
QL 7084 3.69 13.47 29.71 3.76 1.36 7580 7.97 452.28 5.96 13.63 -1.61 0.43 1.48 -1.60 -7.52 -2.89 -6.35 20.33 2.94
PPB 4065 8.33 11.85 - -385.52 5.16 5350 -3.02 -2350 -43.81 -9.70 14.19 0.02 4.38 -0.12 -10.91 -10.72 -24.68 -50.12 3.05
DIALOG 7277 1.92 10.85 17.52 111.18 1.82 3010 19.44 618.62 20.52 10.27 17.04 0.40 2.50 -3.03 -3.03 3.23 10.98 -22.27 3.13
TIMECOM 5031 5.54 10.24 21.63 8.06 3.13 1900 7.81 473.16 24.96 14.52 25.32 0.18 1.46 0.36 -5.30 -8.28 -0.18 27.06 1.93
MRDIY 5296 1.08 10.24 16.56 0.31 9.26 5170 6.69 617.62 11.94 34.14 19.29 1.25 2.09 5.88 -16.92 -34.55 -28.95 -53.98 3.63
IJM 3336 2.69 9.7 46.38 -49.61 2.60 8150 20.98 212.44 2.61 2.09 -0.25 0.79 1.76 10.70 -8.19 15.95 19.03 75.82 3.30
KPJ 5878 1.95 8.51 20.88 15.31 2.40 4650 11.63 412.78 8.88 14.59 14.44 1.37 1.50 -28.31 -27.24 -38.87 -28.31 85.71 4.34
INARI 0166 2.16 8.38 60.50 -44.99 2.18 1230 -4.63 137 11.14 4.87 15.08 0.00 8.73 -1.37 -17.24 -3.14 21.35 -44.62 3.62
SUNCON 5263 6.20 8.24 18.45 39.87 4.33 4130 -27.85 445.44 10.79 51.67 11.65 0.73 1.03 -8.96 -18.53 -17.00 10.52 300.00 3.70
MCEMENT 3794 4.24 7.91 8.71 24.62 3.54 5110 11.73 930.16 18.21 12.51 19.08 0.33 1.88 -15.20 -24.29 -34.06 -42.23 64.34 3.63
BKAWAN 1899 19.60 7.73 - - 3.57 28320 10.09 410.14 1.45 5.35 0.23 1.90 1.47 3.16 -2.87 -7.46 1.14 -11.71 0.56
FRONTKN 0128 4.20 7.61 37.97 26.83 0.48 714.65 19.05 191.17 26.75 14.84 24.91 0.02 7.78 -9.09 -15.83 -15.32 -2.33 9.66 3.21
F&N 3689 20.10 7.37 16.88 -14.10 3.23 4920 -5.25 437.09 8.88 11.08 5.60 0.14 1.87 2.66 -12.61 -27.44 -45.02 -19.60 3.05
CHINHIN 5273 2.02 7.15 77.69 -8.13 0.00 4240 6.95 92.04 2.17 9.54 1.78 2.11 1.48 -0.98 -1.94 -1.94 -8.18 227.13 1.22
ECOSHOP 5337 1.23 7.09 26.28 - 1.84 3030 - 269 8.89 24.85 9.60 0.41 1.89 3.36 -16.89 -8.21 -15.75 8.85s 2.54
SIMEPROP 5288 1.03 7 10.19 32.50 3.30 4070 -1.35 687.28 16.90 6.42 14.35 0.45 1.02 -11.21 -18.25 -28.47 -25.36 71.67 6.42
GASMSIA 5209 5.30 6.81 19.04 -12.18 4.30 6730 -11.24 357.46 5.31 23.76 0.11 0.50 0.88 0.38 6.43 0.19 25.30 100.76 2.18
BURSA 1818 8.12 6.57 23.84 6.74 3.76 827.41 15.16 275.64 33.31 36.59 38.52 0.01 1.13 2.14 -0.73 -4.69 -3.68 29.51 1.03
KGB 0151 7.44 6.55 36.36 18.68 1.48 1460 24.81 178.74 12.21 25.81 3.37 0.29 1.80 6.13 -15.17 -5.82 41.98 335.09 4.01
MPI 3867 32.50 6.45 35.34 3.55 1.23 2800 24.49 182.99 6.54 8.31 -1.84 0.10 2.58 -11.73 -24.80 -33.51 -0.73 -33.40 3.15
TOPGLOV 7113 0.795 6.37 16.95 164.97 1.89 4580 31.41 375.82 8.20 7.75 8.87 0.17 2.81 -9.66 1.92 13.57 23.26 -63.19 4.78
UWC 5292 5.08 5.61 48.66 124.52 0.00 671.78 60.87 115.32 17.17 20.86 3.78 0.18 3.96 -17.40 -21.97 -22.44 19.53 -10.88 4.90
ECOWLD 8206 1.58 5.12 9.84 17.67 5.06 4440 46.37 533.75 12.02 9.62 9.70 0.83 1.52 1.28 -18.97 -27.85 -25.47 84.80 4.62
GREATEC 0208 2.03 5.1 51.52 -25.80 0.00 878.99 8.98 99.14 11.28 9.49 -3.50 0.03 2.59 -18.80 -20.70 -20.39 26.87 -38.95 5.02
MI 5286 5.57 5.07 28.05 99.80 0.71 804.09 38.12 177.71 22.10 15.96 6.80 0.11 3.06 -6.39 -3.97 18.52 101.19 68.26 4.53
HLIND 3301 16.00 5.03 8.74 16.45 0.00 3700 2.14 582.89 15.75 22.22 15.77 0.06 5.03 -5.10 -4.42 -14.53 -4.19 77.78 1.92
SCIENTX 4731 3.05 4.75 7.81 11.48 3.93 4820 5.69 607.71 12.60 13.66 15.31 0.40 1.42 -7.01 -18.45 -19.31 -13.11 -35.38 2.14
ITMAX 5309 4.49 4.66 42.24 25.21 0.51 299.94 26.30 112.78 37.60 21.69 -10.00 0.13 2.39 8.19 1.58 -8.37 -6.46 195.39s 2.65
UNISEM 5005 2.63 4.51 53.89 82.09 0.76 2120 17.73 79.41 3.74 3.32 -8.40 0.14 1.22 -16.77 -41.56 -45.09 -16.77 -35.38 4.05
GCB 5102 1.62 4.44 6.37 75.69 4.32 9730 -36.35 697.23 7.16 28.08 18.87 0.93 1.58 0.00 16.55 52.83 120.41 42.64 5.33
SOP 5126 4.66 4.25 8.85 3.40 4.08 6210 11.90 475.19 7.65 11.22 2.27 0.16 3.21 -4.90 -21.68 1.53 24.27 100.86 3.35
JPG 5323 1.68 4.2 14.51 -14.29 3.93 1710 0.78 289.63 16.91 9.65 -3.05 0.54 3.24 -1.75 -12.04 -7.18 5.00 100.00s 2.84
GENP 2291 4.67 4.19 13.24 -30.05 3.00 3690 15.67 316.44 8.58 6.33 3.30 0.59 1.88 -1.48 -22.81 -10.19 -5.66 -29.99 2.89
BIMB 5258 1.82 4.12 8.31 -10.50 7.94 5180 3.29 496.56 9.59 6.21 10.78 1.42 0.07 -2.15 -12.08 -14.15 -19.11 -35.23 2.43
FFB 5306 2.06 4.09 33.66 -6.85 0.97 1200 14.47 115.89 9.68 13.20 -9.83 0.58 2.28 16.38 6.19 -10.43 -28.22 21.18s 4.58
UOADEV 5200 1.52 4.09 9.05 7.84 6.58 693.2 -5.61 446.76 64.45 7.66 36.48 0.00 6.77 2.01 -3.18 -13.14 -17.39 -8.98 1.48
MBSB 1171 0.485 3.99 29.94 -68.85 4.29 1400 -17.90 133.36 9.94 1.38 402.35 1.71 0.24 4.30 -11.01 -23.62 -30.71 -11.01 2.64
KERJAYA 7161 2.90 3.66 13.98 29.77 4.66 1920 -11.86 260.64 13.59 21.44 19.28 0.12 1.93 -3.65 -15.94 21.34 6.62 152.17 4.04
MALAKOF 5264 0.710 3.47 - -104.59 3.32 7020 -11.19 -4.29 -0.06 -0.10 -1.74 1.91 1.31 -6.58 -11.25 -14.46 -12.35 -2.07 2.24
NATGATE 0270 1.52 3.46 88.37 -78.58 0.66 7470 -20.89 38.76 0.52 3.80 -6.11 1.29 1.09 -5.00 -15.08 87.65 44.76 87.65s 7.42
HARTA 5168 0.965 3.3 18.81 170.00 1.87 2290 -6.11 174.94 7.63 3.97 6.86 0.01 7.16 -7.21 -15.35 -7.21 -3.50 -82.64 3.60
SLVEST 0215 3.26 3.2 36.63 6.33 0.00 860.98 28.99 89.47 10.39 12.86 -17.73 0.72 3.36 -7.65 -16.41 15.19 0.62 167.21 4.98
MTTSL 5352 1.26 3.16 8.59 - 0.00 1350 - 366.39 27.20 - - 0.27 3.47 -0.79 7.69 26.63 16.67s 16.67s 3.60
HEXTAR 5151 0.775 3.11 51.32 11.85 1.64 824.15 -5.09 59.11 7.17 22.15 5.60 1.48 1.37 -1.27 0.65 0.65 -12.17 62.43 2.20
SPSETIA 8664 0.615 3.11 7.39 69.80 4.15 3950 8.24 436.9 11.06 2.97 26.91 0.51 2.13 9.82 -18.54 -35.60 -22.15 -49.17 5.29
KOSSAN 7153 1.15 2.93 12.20 81.00 1.74 2150 17.71 238.08 11.07 6.31 5.50 0.01 7.26 -3.36 -6.50 11.65 4.55 -34.66 3.82`;
// Untung bersih jauh melebihi untung operasi (margin operasi %, sumber sama): untung bukan daripada operasi teras
const BUKAN_TERAS = {UOADEV: 8.89};
const BARU_TAK_PATUH = ['0463', '0472', '0461'];
// Jadual 1 (patuh, kod sahaja) dan Jadual 2 (tidak patuh) daripada empat senarai SC terakhir
const SEJARAH = [
["2025-05-30", "0209 7090 0339 0348 7117 7154 0341 0331 0131 5337 0345 5592 2062 5335 03060 5249 0350 0340 0357 0338 5331 0356 9695 5332 03036 0342 5163 0349 0337 9717 0343 0145 5330 7285 5054 03062 0333 0347 0353 0336 0352", "03048 Carzo Holdings;1503 GuocoLand (Malaysia);0095 MAG Holdings;7006 Rhong Khen International;0346 Saliran Group;5170 Sarawak Cable;03061 TP Tec Holding;0319 VETECE Holdings;0066 Vsolar Group"],
["2025-11-28", "0365 0380 0362 03059 6378 03053 0372 5336 0283 0205 0064 0367 0370 0378 9377 2135 0359 0060 0366 0376 0369 3573 03065 5143 7935 03064 0368 0361 8419 03063 0363 0379 0381 0377 0217 0133 0203 0360 7249 03008 7439 0375 03061 0199 5340 0373 0319 7203 5016", "0328 3REN;2674 Alcom Group;2305 Ayer Holdings;5329 Azam Jaya;8133 Boustead Heavy Industries Corporation;0371 Camaroe;0261 Cosmos Technology International;5908 DKSH Holdings (Malaysia);3417 Eastern & Oriental;0255 Ecoscience International;03021 Equitiestracker Holdings;7094 Eurospan Holdings;03028 Go Innovate Asia;9148 Greater Bay Holdings;4324 Hengyuan Refining Company;7202 Hextar Retail;5295 InNature;0322 KHPT Holdings;0210 Kim Hin Joo (Malaysia);5232 Leon Fuat;0182 LKL International;5284 Lotte Chemical Titan Holding;0075 LYC Healthcare;3662 Malayan Flour Mills;0108 N2N Connect;0340 Northern Solar Holdings;03006 Nova Pharma Solutions;5614 NuEnergy Holdings;0220 Ocean Vantage Holdings;8273 Public Packages Holdings;6084 Star Media Group;7889 Thriven Global;8397 Tiong Nam Logistics Holdings;0005 UCrest;7226 Watta Holding;0336 Winstar Capital"],
["2026-05-29", "0397 0396 0122 0391 0399 0276 5329 03068 03069 0385 7188 03066 0453 5351 5345 0452 0398 5346 7222 0451 0390 3441 0392 5341 3662 3891 5327 03072 5352 03071 0395 0389 5348 0171 0383 7006 0386 5357 5665 5555 7106 0393 0120 5343", "03067 Associated Air-Pak Industries;03001 Cloudaron Group;0382 Foodie Media;7022 Globetronics Technology;0387 Guan Huat Seng Holdings;2062 Harbour-Link Group;5169 Ho Hup Construction Company;0156 ManagePay Systems;7004 MCE Holdings;7215 Ni Hsin Group;0026 Nova MSC;7010 PTT Synergy Group;0388 Semico Capital;5163 Seremban Engineering;7097 Ta Win Holdings;5289 Techbond Group;9369 Teo Guan Lee;03070 Whitman Holdings"],
['2026-11-27', BAHARU.join(' '), GUGUR.join(';')]];
