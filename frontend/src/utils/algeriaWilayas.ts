/**
 * Algerian Administrative Divisions: 58 Wilayas and their major Communes / Dairas.
 * Conforms to the official administrative reorganization of Algeria.
 */

export interface Wilaya {
  code: string;
  name_fr: string;
  name_ar: string;
  communes: string[];
}

export const ALGERIA_WILAYAS: Wilaya[] = [
  {
    code: '01',
    name_fr: 'Adrar',
    name_ar: 'أدرار',
    communes: [
      'Adrar', 'Tamest', 'Charouine', 'Reggane', 'In Zghmir', 'Tit',
      'Ksar Kaddour', 'Tsabit', 'Timiaouine', 'Zaouiet Kounta', 'Aoulef',
      'Timekten', 'Bouda', 'Sali', 'Akabli', 'Fenoughil', 'Sebaa'
    ]
  },
  {
    code: '02',
    name_fr: 'Chlef',
    name_ar: 'الشلف',
    communes: [
      'Chlef', 'Abou El Hassan', 'Ain Merane', 'Beni Haoua', 'Boukadir',
      'Chettia', 'Damous', 'El Karimia', 'El Marsa', 'Harchaoun', 'Oued Fodda',
      'Oued Goussine', 'Oued Sly', 'Ouled Abbes', 'Ouled Ben Abdelkader',
      'Ouled Fares', 'Sendjas', 'Sidi Abderrahmane', 'Sidi Akkacha', 'Sobha',
      'Tadjena', 'Talassa', 'Taougrit', 'Ténès', 'Zeboudja'
    ]
  },
  {
    code: '03',
    name_fr: 'Laghouat',
    name_ar: 'الأغواط',
    communes: [
      'Laghouat', 'Aflou', 'Ain Madhi', 'Ain Sidi Ali', 'Brida', 'El Assafia',
      'El Beidha', 'El Ghicha', 'Gueltat Sidi Saad', 'Hassi Delaa', 'Hassi R\'Mel',
      'Khadra', 'Ksar El Hirane', 'Oued M\'Zi', 'Oued Morra', 'Sebgag',
      'Sidi Bouzid', 'Sidi Makhlouf', 'Tadjemout', 'Tadjrouna'
    ]
  },
  {
    code: '04',
    name_fr: 'Oum El Bouaghi',
    name_ar: 'أم البواقي',
    communes: [
      'Oum El Bouaghi', 'Ain Babouche', 'Ain Beida', 'Ain Diss', 'Ain Fakroun',
      'Ain Kercha', 'Ain M\'lila', 'Ain Zitoun', 'Behir Chergui', 'Berriche',
      'Bir Chouhada', 'Dhalaa', 'El Amiria', 'El Belala', 'El Djazia',
      'El Fedjoudj Boughrara', 'El Harmilia', 'Fkirina', 'Hanchir Toumghani',
      'Ksar Sbahi', 'Meskiana', 'Oued Nini', 'Ouled Gacem', 'Ouled Hamla',
      'Ouled Zouai', 'Rahia', 'Sigus', 'Souk Naamane', 'Zorg'
    ]
  },
  {
    code: '05',
    name_fr: 'Batna',
    name_ar: 'باتنة',
    communes: [
      'Batna', 'Ain Djasser', 'Ain Touta', 'Arris', 'Barika', 'Beni Foudhala',
      'Bouzina', 'Chemora', 'Djerma', 'Djezzar', 'El Madher', 'Fesdis',
      'Ghassira', 'Gosbat', 'Kimmel', 'Ksar Bellezma', 'Larbaa', 'Menaa',
      'Merouana', 'N\'Gaous', 'Oued Chaaba', 'Oued El Ma', 'Oued Taga',
      'Ouled Ammar', 'Ouled Aouf', 'Ouled Fadel', 'Ouled Sellem', 'Ouled Si Ahmed',
      'Ras El Aioun', 'Seggana', 'Seriana', 'Tazoult', 'Theniet El Abed',
      'Tighanimine', 'Tigharghar', 'Tilatou', 'Timgad', 'Tkout', 'Zanat El Beida'
    ]
  },
  {
    code: '06',
    name_fr: 'Béjaïa',
    name_ar: 'بجاية',
    communes: [
      'Béjaïa', 'Adekar', 'Akbou', 'Amakdouz', 'Amizour', 'Aokas', 'Barbacha',
      'Beni Djellil', 'Beni Ksila', 'Beni Maouche', 'Boudjellil', 'Bouhamza',
      'Boukhelifa', 'Chemini', 'Darguina', 'Dra El Caid', 'El Kseur',
      'Fenaia Ilmaten', 'Ighram', 'Ighzer Amokrane', 'Kendira', 'Kherrata',
      'Melbou', 'Oued Ghir', 'Ouzellaguen', 'Seddouk', 'Sidi Aïch',
      'Sidi Ayad', 'Souk El Ténine', 'Tala Hamza', 'Tazmalt', 'Tichy',
      'Timezrit', 'Tinabdher', 'Tizi N\'Berber', 'Touidjinine'
    ]
  },
  {
    code: '07',
    name_fr: 'Biskra',
    name_ar: 'بسكرة',
    communes: [
      'Biskra', 'Ain Naga', 'Ain Zaatout', 'Bordj Ben Azzouz', 'Bouchagroune',
      'Branis', 'Chetma', 'Djemorah', 'El Feidh', 'El Ghrous', 'El Hadjab',
      'El Haouch', 'El Kantara', 'El Mizaraa', 'El Outaya', 'Foughala',
      'Khangat Sidi Nadji', 'Lioua', 'M\'Chouneche', 'M\'Lili', 'Mekhadma',
      'Oumache', 'Ourlal', 'Sidi Khaled', 'Sidi Okba', 'Tolga', 'Zeribet El Oued'
    ]
  },
  {
    code: '08',
    name_fr: 'Béchar',
    name_ar: 'بشار',
    communes: [
      'Béchar', 'Abadla', 'Boukais', 'Erg Ferradj', 'Kenadsa', 'Lahmar',
      'Mechraa Houari Boumedienne', 'Meridja', 'Mougheul', 'Taghit', 'Tabelbala'
    ]
  },
  {
    code: '09',
    name_fr: 'Blida',
    name_ar: 'البليدة',
    communes: [
      'Blida', 'Ain Romana', 'Beni Mered', 'Beni Tamou', 'Benkhelil', 'Bouarfa',
      'Boufarik', 'Bougara', 'Bouinan', 'Chebli', 'Chiffa', 'Chrea',
      'Djebabra', 'El Affroun', 'Guerrouaou', 'Hammam Melouane', 'Larbaa',
      'Meftah', 'Mouzaia', 'Oued Alleug', 'Oued Djer', 'Ouled Slama',
      'Ouled Yaich', 'Souhaa', 'Soumaa'
    ]
  },
  {
    code: '10',
    name_fr: 'Bouira',
    name_ar: 'البويرة',
    communes: [
      'Bouira', 'Ain Bessem', 'Ain El Hadjar', 'Ain Laloui', 'Ahl El Ksar',
      'Aomar', 'Bechloul', 'Bir Ghbalou', 'Bordj Okhriss', 'Bouderbala',
      'Boukram', 'Chorfa', 'Dechmia', 'Dirah', 'Djebahia', 'El Adjiba',
      'El Asnam', 'El Hachimia', 'El Hakimia', 'El Mokrani', 'Guerrouma',
      'Haizer', 'Hadjera Zerga', 'Kadiria', 'Lakhdaria', 'M\'Chedallah',
      'Maala', 'Mamora', 'Oued El Berdi', 'Ouled Rached', 'Ridane',
      'Saharidj', 'Souk El Khemis', 'Sour El Ghozlane', 'Taghzout', 'Zbarbar'
    ]
  },
  {
    code: '11',
    name_fr: 'Tamanrasset',
    name_ar: 'تمنراست',
    communes: [
      'Tamanrasset', 'Abalessa', 'Idles', 'In Amguel', 'Tazrouk'
    ]
  },
  {
    code: '12',
    name_fr: 'Tébessa',
    name_ar: 'تبسة',
    communes: [
      'Tébessa', 'Ain Zerga', 'Bedjene', 'Bekkaria', 'Bir Dheb', 'Bir El Ater',
      'Bir Mokkadem', 'Boukhadra', 'Boulhaf Dyr', 'Cheria', 'El Aouinet',
      'El Houidjbet', 'El Kouif', 'El Ma Labiodh', 'El Meridj', 'El Mezeraa',
      'El Ogla', 'Ferkane', 'Guorriguer', 'Hammamet', 'Morsott', 'Negrine',
      'Ouenza', 'Oum Ali', 'Safsaf El Ouesra', 'Stah Guentis', 'Thlidjene'
    ]
  },
  {
    code: '13',
    name_fr: 'Tlemcen',
    name_ar: 'تلمسان',
    communes: [
      'Tlemcen', 'Ain Fetah', 'Ain Fezza', 'Ain Ghoraba', 'Ain Kebira',
      'Ain Nehala', 'Ain Tellout', 'Ain Youcef', 'Amieur', 'Bab El Assa',
      'Beni Bahdel', 'Beni Boussaid', 'Beni Khellad', 'Beni Mester',
      'Beni Ouarsous', 'Beni Saf', 'Beni Smiel', 'Bensekrane', 'Chetouane',
      'Dar Yaghmouracene', 'Djebala', 'El Aricha', 'El Bouihi', 'El Fehoul',
      'El Gor', 'Ghazaouet', 'Hammam Boughrara', 'Hennaya', 'Honaine',
      'Maghnia', 'Mansourah', 'Marsa Ben M\'Hidi', 'Nedroma', 'Ouled Mimoun',
      'Remchi', 'Sabra', 'Sebdou', 'Sidi Abdelli', 'Sidi Djillali', 'Sidi Medjahed',
      'Souani', 'Souk Tleta', 'Terny Beni Hdiel', 'Tienet', 'Zenata'
    ]
  },
  {
    code: '14',
    name_fr: 'Tiaret',
    name_ar: 'تيارت',
    communes: [
      'Tiaret', 'Ain Bouchekif', 'Ain Deheb', 'Ain Dzarit', 'Ain El Hadid',
      'Ain Kermes', 'Bougara', 'Chehaima', 'Dahmouni', 'Djebilet Rosfa',
      'Djillali Ben Amar', 'Faidja', 'Frenda', 'Guertoufa', 'Hamadia',
      'Ksar Chellala', 'Madna', 'Mahdia', 'Mechraa Safa', 'Medrissa',
      'Medroussa', 'Meghila', 'Mellakou', 'Nadorah', 'Naima', 'Oued Lilli',
      'Rahouia', 'Rechaiga', 'Sebaine', 'Sebt', 'Serghine', 'Si Abdelghani',
      'Sidi Abderrahmane', 'Sidi Ali Mellal', 'Sidi Bakhti', 'Sidi Hosni',
      'Sougueur', 'Tagdemt', 'Takhemaret', 'Tidda', 'Tousnina', 'Zmalet El Emir Abdelkader'
    ]
  },
  {
    code: '15',
    name_fr: 'Tizi Ouzou',
    name_ar: 'تيزي وزو',
    communes: [
      'Tizi Ouzou', 'Abi Youcef', 'Aghribs', 'Agouni Gueghrane', 'Ain El Hammam',
      'Ain Zaouia', 'Ait Aissa Mimoun', 'Ait Aggouacha', 'Ait Bouaddou',
      'Ait Boumahdi', 'Ait Chafaa', 'Ait Khellili', 'Ait Mahmoud', 'Ait Oumalou',
      'Ait Toudert', 'Ait Yahia', 'Ait Yahia Moussa', 'Akerrou', 'Assi Youcef',
      'Azazga', 'Azeffoun', 'Beni Aissi', 'Beni Douala', 'Beni Yenni',
      'Boghni', 'Boudjima', 'Bounouh', 'Bouzeguene', 'Draa Ben Khedda',
      'Draa El Mizan', 'Freha', 'Frikat', 'Iboudrarene', 'Idjeur',
      'Iferhounene', 'Ifigha', 'Iflissen', 'Illilten', 'Illoula Oumalou',
      'Imsouhal', 'Irdjen', 'Larbaa Nath Irathen', 'M\'Kira', 'Maatkas',
      'Makouda', 'Mechtras', 'Mekla', 'Mizrana', 'Ouacif', 'Ouadhia',
      'Ouaguenoun', 'Oued Ksari', 'Panthou', 'Sidi Naamane', 'Souamaa',
      'Souk El Thenine', 'Tadmait', 'Tigzirt', 'Timizart', 'Tirmitine',
      'Tizi Gheniff', 'Tizi N\'Tleta', 'Tizi Rached', 'Yakouren', 'Yatafen', 'Zekri'
    ]
  },
  {
    code: '16',
    name_fr: 'Alger',
    name_ar: 'الجزائر',
    communes: [
      'Alger Centre', 'Sidi M\'Hamed', 'El Madania', 'El Mouradia', 'Bab El Oued',
      'Bologhine', 'Casbah', 'Oued Koriche', 'Bir Mourad Raïs', 'El Biar',
      'Bouzareah', 'Birkhadem', 'El Harrach', 'Baraki', 'Oued Smar',
      'Bachedjerrah', 'Hussein Dey', 'Kouba', 'Bourouba', 'Dar El Beïda',
      'Bab Ezzouar', 'Ben Aknoun', 'Dely Ibrahim', 'El Hammamet', 'Raïs Hamidou',
      'Djasr Kasentina', 'El Magharia', 'Beni Messous', 'Les Eucalyptus',
      'Birtouta', 'Tessala El Merdja', 'Ouled Chebel', 'Sidi Moussa',
      'Ain Taya', 'Bordj El Kiffan', 'El Marsa', 'H\'raoua', 'Rouïba',
      'Reghaïa', 'Ain Benian', 'Staoueli', 'Zeralda', 'Mahelma',
      'Rahmania', 'Souidania', 'Cheraga', 'Ouled Fayet', 'El Achour',
      'Draria', 'Douera', 'Baba Hassen', 'Khraicia', 'Saoula'
    ]
  },
  {
    code: '17',
    name_fr: 'Djelfa',
    name_ar: 'الجلفة',
    communes: [
      'Djelfa', 'Ain Chouhada', 'Ain El Ibel', 'Ain Fekka', 'Ain Maabed',
      'Ain Oussera', 'Benhar', 'Beni Yagoub', 'Birine', 'Bouira Lahdab',
      'Charef', 'Dar Chioukh', 'Deldoul', 'Douis', 'El Guedid', 'El Idrissia',
      'El Khemis', 'Faidh El Botma', 'Guernini', 'Guettara', 'Had Sahary',
      'Hassi Bahbah', 'Hassi El Euch', 'Hassi Fedoul', 'M\'Liliha', 'Messaad',
      'Moudjebara', 'Oum Laadham', 'Sed Rahal', 'Selmana', 'Sidi Baizid',
      'Sidi Ladjel', 'Tadmit', 'Zaafrane', 'Zaccar'
    ]
  },
  {
    code: '18',
    name_fr: 'Jijel',
    name_ar: 'جيجل',
    communes: [
      'Jijel', 'Boucif Ouled Askeur', 'Bordj Taher', 'Chekfa', 'Chahna',
      'Djimla', 'El Ancer', 'El Aouana', 'El Kennar Nouchfi', 'El Milia',
      'Emir Abdelkader', 'Erraguene', 'Ghebala', 'Kaous', 'Khiri Oued Adjoul',
      'Oudjana', 'Ouled Rabah', 'Ouled Yahia Khedrouche', 'Selma Benziada',
      'Settara', 'Sidi Abdelaziz', 'Sidi Maarouf', 'Taher', 'Texenna',
      'Yokous', 'Ziama Mansouriah'
    ]
  },
  {
    code: '19',
    name_fr: 'Sétif',
    name_ar: 'سطيف',
    communes: [
      'Sétif', 'Ain Abessa', 'Ain Arnat', 'Ain Azel', 'Ain El Kebira',
      'Ain Lahdjar', 'Ain Oulmene', 'Ain Roua', 'Ain Sebt', 'Amoucha',
      'Babor', 'Bazer Sakhra', 'Beidha Bordj', 'Bellaa', 'Beni Aziz',
      'Beni Chebana', 'Beni Fouda', 'Beni Mouhli', 'Beni Ouartilane',
      'Bir El Arch', 'Bir Haddada', 'Bouandas', 'Bougaa', 'Bousselam',
      'Dehamcha', 'Djemila', 'Draa Kebila', 'El Eulma', 'El Ouldja',
      'El Ouricia', 'Guellal', 'Guenzet', 'Guidjel', 'Hamma',
      'Hammam Guergour', 'Hammam Soukhna', 'Harbil', 'Kasr El Abtal',
      'Maaouia', 'Mahdia', 'Mezloug', 'Oued El Barad', 'Ouled Addouane',
      'Ouled Saber', 'Ouled Si Ahmed', 'Ouled Tebben', 'Rosfa', 'Salah Bey',
      'Serdj El Ghoul', 'Tachouda', 'Talaifacene', 'Taya', 'Tella', 'Tizi N\'Bechar'
    ]
  },
  {
    code: '20',
    name_fr: 'Saïda',
    name_ar: 'سعيدة',
    communes: [
      'Saïda', 'Ain El Hadjar', 'Ain Sekhouna', 'Ain Soltane', 'Doui Thabet',
      'El Hassasna', 'Hounet', 'Maamora', 'Moulay Larbi', 'Ouled Brahim',
      'Ouled Khaled', 'Sidi Ahmed', 'Sidi Amar', 'Sidi Boubekeur', 'Tircine', 'Youb'
    ]
  },
  {
    code: '21',
    name_fr: 'Skikda',
    name_ar: 'سكيكدة',
    communes: [
      'Skikda', 'Ain Bouziane', 'Ain Charchar', 'Ain Kechera', 'Ain Zouit',
      'Azzaba', 'Bekkouche Lakhdar', 'Ben Azzouz', 'Beni Bechir', 'Beni Oulbane',
      'Beni Zid', 'Bouchtata', 'Cheraia', 'Collo', 'Djendel Saadi Mohamed',
      'El Ghedir', 'El Hadaiek', 'El Harrouch', 'El Marsa', 'Emdjez Edchich',
      'Filfila', 'Hamadi Krouma', 'Kanoua', 'Kerkera', 'Kheneg Mayoum',
      'Oued Zhour', 'Ouldja Boulballout', 'Ouled Attia', 'Ouled Habbaba',
      'Oum Toub', 'Ramdane Djamel', 'Salah Bouchaour', 'Sidi Mezghiche',
      'Tamalous', 'Zerdaza', 'Zitouna'
    ]
  },
  {
    code: '22',
    name_fr: 'Sidi Bel Abbès',
    name_ar: 'سيدي بلعباس',
    communes: [
      'Sidi Bel Abbès', 'Ain Adden', 'Ain El Berd', 'Ain Kada', 'Ain Thrid',
      'Ain Tindamine', 'Amarnas', 'Badredine El Mokrani', 'Belarbi', 'Ben Badis',
      'Benachiba Chelia', 'Bir El Hammam', 'Boudjebaa El Bordj', 'Boukhanafis',
      'Chettouane Belaila', 'Dhaya', 'El Hacaiba', 'Hassi Dahou', 'Hassi Zehana',
      'Lamtar', 'Makeddra', 'Marhoum', 'Merine', 'Mezaourou', 'Mostefa Ben Brahim',
      'Moulay Slissen', 'Oued Sebaa', 'Oued Sefioun', 'Oued Taourira',
      'Ras El Ma', 'Redjem Demouche', 'Sehala Thaoura', 'Sfisef', 'Sidi Ali Benyoub',
      'Sidi Ali Boussidi', 'Sidi Brahim', 'Sidi Chaib', 'Sidi Daho des Zairs',
      'Sidi Hamadouche', 'Sidi Khaled', 'Sidi Lahcene', 'Sidi Yacoub',
      'Tabia', 'Teghalimet', 'Telagh', 'Tenira', 'Tessala', 'Tilmouni', 'Zerouala'
    ]
  },
  {
    code: '23',
    name_fr: 'Annaba',
    name_ar: 'عنابة',
    communes: [
      'Annaba', 'Ain El Berda', 'Berrahal', 'Chetaibi', 'Cheurfa', 'El Bouni',
      'El Hadjar', 'Eulma', 'Oued El Aneb', 'Seraïdi', 'Sidi Amar', 'Treat'
    ]
  },
  {
    code: '24',
    name_fr: 'Guelma',
    name_ar: 'قالمة',
    communes: [
      'Guelma', 'Ain Ben Beida', 'Ain Larbi', 'Ain Makhlouf', 'Ain Reggada',
      'Ain Sandel', 'Belkheir', 'Ben Djerrah', 'Beni Mezline', 'Bordj Sabath',
      'Bouchegouf', 'Bouhachana', 'Bouhamdane', 'Bouhati', 'Boumahra Ahmed',
      'Dahouara', 'Djeballah Khemissi', 'El Fedjoudj', 'Guelaat Bou Sbaa',
      'Hammam Debagh', 'Hammam N\'Bail', 'Heliopolis', 'Houari Boumedienne',
      'Khezarra', 'Medjez Amar', 'Medjez Sfa', 'Nechmaya', 'Oued Cheham',
      'Oued Fragha', 'Oued Zenati', 'Ras El Agba', 'Roknia', 'Sellaoua Announa', 'Tamlouka'
    ]
  },
  {
    code: '25',
    name_fr: 'Constantine',
    name_ar: 'قسنطينة',
    communes: [
      'Constantine', 'Ain Abid', 'Ain Smara', 'Beni Hamiden', 'Didouche Mourad',
      'El Khroub', 'Hamma Bouziane', 'Ibn Badis', 'Ibn Ziad', 'Messaoud Boudjriou',
      'Ouled Rahmoune', 'Zighoud Youcef', 'Ali Mendjeli'
    ]
  },
  {
    code: '26',
    name_fr: 'Médéa',
    name_ar: 'المدية',
    communes: [
      'Médéa', 'Ain Boucif', 'Ain Ouksir', 'Aissaouia', 'Aziz', 'Baata',
      'Ben Chicao', 'Beni Slimane', 'Berrouaghia', 'Bir Ben Laabed', 'Boghar',
      'Bou Aiche', 'Bouaichoune', 'Bouchrahil', 'Boughezoul', 'Bouskene',
      'Chahbounia', 'Chellalat El Adhaoura', 'Cheniguel', 'Derrag', 'Deux Bassins',
      'Djouab', 'Draa Essamar', 'El Azizia', 'El Guelb El Kebir', 'El Hamdania',
      'El Omaria', 'El Ouinet', 'Hannacha', 'Kef Lakhdar', 'Khams Djouamaa',
      'Ksar El Boukhari', 'Meftaha', 'Mezerrena', 'Mihoub', 'Ouamri',
      'Oued Harbil', 'Ouled Antar', 'Ouled Bouachra', 'Ouled Brahim',
      'Ouled Deide', 'Ouled Hellal', 'Ouled Maaref', 'Oum El Djalil', 'Ouzera',
      'Rebaia', 'Roumali', 'Saneg', 'Sedraia', 'Seghouane', 'Si Mahdjoub',
      'Sidi Demed', 'Sidi Naamane', 'Sidi Rabie', 'Sidi Zahar', 'Sidi Ziane',
      'Souagui', 'Tablat', 'Tafraout', 'Tamesguida', 'Tizi Mahdi', 'Tlatet Eddouar', 'Zoubiria'
    ]
  },
  {
    code: '27',
    name_fr: 'Mostaganem',
    name_ar: 'مستغانم',
    communes: [
      'Mostaganem', 'Abdelmalek Ramdane', 'Achaacha', 'Ain Boudinar', 'Ain Nouissy',
      'Ain Sidi Cherif', 'Ain Tedeles', 'Benabdelmalek Ramdane', 'Bouguirat',
      'Chaabane', 'El Hassaine', 'Fornaka', 'Hadjadj', 'Hassi Mameche',
      'Khadra', 'Kheir Dine', 'Mansourah', 'Mesra', 'Nekmaria', 'Oued El Kheir',
      'Ouled Boughalem', 'Ouled Maallah', 'Safsaf', 'Sayada', 'Sidi Ali',
      'Sidi Belaattar', 'Sidi Lakhdar', 'Sirat', 'Souaflia', 'Sour', 'Stidia', 'Tazgait'
    ]
  },
  {
    code: '28',
    name_fr: 'M\'Sila',
    name_ar: 'المسيلة',
    communes: [
      'M\'Sila', 'Ain El Hadjel', 'Ain El Melh', 'Ain Fares', 'Ain Khadra',
      'Ain Rich', 'Belaiba', 'Ben Srour', 'Beni Ilmane', 'Benzouh', 'Berhoum',
      'Bir Foda', 'Bou Saada', 'Bouti Sayah', 'Chellal', 'Dehahna', 'Djebel Messaad',
      'El Hamel', 'El Houamed', 'Hammam Dhalaa', 'Khettouti Sed El Djir',
      'Khoubana', 'Maadid', 'Maarif', 'Magra', 'Mced', 'Medjedel', 'Mohamed Boudiaf',
      'Ouanougha', 'Ouled Addi Guebala', 'Ouled Atia', 'Ouled Derradj',
      'Ouled Madhi', 'Ouled Mansour', 'Ouled Sidi Brahim', 'Ouled Slimane',
      'Oultene', 'Sidi Aissa', 'Sidi Ameur', 'Sidi Hadjeres', 'Sidi M\'Hamed',
      'Slim', 'Souamaa', 'Tagramt', 'Tamsa', 'Tarmount', 'Zarzour'
    ]
  },
  {
    code: '29',
    name_fr: 'Mascara',
    name_ar: 'معسكر',
    communes: [
      'Mascara', 'Ain Fares', 'Ain Fekan', 'Ain Ferah', 'Ain Fras', 'Alaimia',
      'Aouf', 'Benian', 'Bou Hanifia', 'Bou Henni', 'Chorfa', 'El Bordj',
      'El Gaada', 'El Ghomri', 'El Guettana', 'El Keurt', 'El Mamounia',
      'El Menaouer', 'Ferraguig', 'Froha', 'Gharrous', 'Ghriss', 'Guerdjoum',
      'Hachem', 'Hacine', 'Khalouia', 'Makdha', 'Mamounia', 'Maoussa',
      'Matemore', 'Mocta Douz', 'Mohammadia', 'Nesmoth', 'Oggaz', 'Oued El Abtal',
      'Oued Taria', 'Ras El Ain Amirouche', 'Sedjerara', 'Sehailia', 'Sidi Abdeldjebar',
      'Sidi Abdelmoumene', 'Sidi Kada', 'Sidi Boussaid', 'Sig', 'Tighennif',
      'Tizi', 'Zahana', 'Zelmata'
    ]
  },
  {
    code: '30',
    name_fr: 'Ouargla',
    name_ar: 'ورقلة',
    communes: [
      'Ouargla', 'Ain Beida', 'Hassi Ben Abdellah', 'Hassi Messaoud', 'N\'Goussa',
      'Rouissat', 'Sidi Khouiled', 'El Borma'
    ]
  },
  {
    code: '31',
    name_fr: 'Oran',
    name_ar: 'وهران',
    communes: [
      'Oran', 'Ain El Bia', 'Ain El Kerma', 'Ain El Turk', 'Arzew', 'Ben Freha',
      'Bethioua', 'Bir El Djir', 'Boufatis', 'Bousfer', 'El Ancor', 'El Braya',
      'El Kerma', 'Es Senia', 'Gdyel', 'Hassi Ben Okba', 'Hassi Bounif',
      'Hassi Mefsoukh', 'Marsat El Hadjadj', 'Mers El Kebir', 'Misserghin',
      'Oued Tlelat', 'Sidi Ben Yebka', 'Sidi Chami', 'Tafraoui'
    ]
  },
  {
    code: '32',
    name_fr: 'El Bayadh',
    name_ar: 'البيض',
    communes: [
      'El Bayadh', 'Ain El Orak', 'Arbaouat', 'Boualem', 'Bougtoub', 'Boussemghoun',
      'Brezina', 'Cheguig', 'Chellala', 'El Abiodh Sidi Cheikh', 'El Bnoud',
      'El Kheiter', 'El Mehara', 'Ghassoul', 'Kef El Ahmar', 'Krakda',
      'Rogassa', 'Sidi Ameur', 'Sidi Slimane', 'Sidi Tifour', 'Stitten', 'Tousmouline'
    ]
  },
  {
    code: '33',
    name_fr: 'Illizi',
    name_ar: 'إليزي',
    communes: [
      'Illizi', 'In Amenas', 'Bordj Omar Driss', 'Debdeb'
    ]
  },
  {
    code: '34',
    name_fr: 'Bordj Bou Arréridj',
    name_ar: 'برج بوعريريج',
    communes: [
      'Bordj Bou Arréridj', 'Ain Taghrout', 'Ain Tesra', 'Belimour', 'Ben Daoud',
      'Bir Kasdali', 'Bordj Ghdir', 'Bordj Zemoura', 'Colla', 'Djaafra',
      'El Ach', 'El Achir', 'El Anseur', 'El Hamadia', 'El Main', 'El M\'hir',
      'Ghilassa', 'Haraza', 'Hasnaoua', 'Khelil', 'Ksour', 'Mansoura',
      'Medjana', 'Ouled Brahem', 'Ouled Dahmane', 'Ouled Sidi Brahim',
      'Rabta', 'Ras El Oued', 'Sidi Embarek', 'Taglait', 'Tefreg', 'Teniet En Nasr', 'Tixter'
    ]
  },
  {
    code: '35',
    name_fr: 'Boumerdès',
    name_ar: 'بومرداس',
    communes: [
      'Boumerdès', 'Afir', 'Ammal', 'Baghlia', 'Ben Choud', 'Beni Amrane',
      'Bordj Menaiel', 'Boudouaou', 'Boudouaou El Bahri', 'Bouzegza Keddache',
      'Chabet El Ameur', 'Corso', 'Dellys', 'Djinet', 'El Kharrouba',
      'Hammedi', 'Isser', 'Khemis El Khechna', 'Larbatache', 'Leghata',
      'Naciria', 'Ouled Aissa', 'Ouled Hedadj', 'Ouled Moussa', 'Si Mustapha',
      'Sidi Daoud', 'Souk El Had', 'Taourga', 'Thenia', 'Tidjelabine',
      'Timezrit', 'Zemmouri'
    ]
  },
  {
    code: '36',
    name_fr: 'El Tarf',
    name_ar: 'الطارف',
    communes: [
      'El Tarf', 'Ain El Assel', 'Ain Kerma', 'Asfour', 'Ben M\'Hidi', 'Berrihane',
      'Besbes', 'Bougous', 'Bouhadjar', 'Bouteldja', 'Chebaita Mokhtar',
      'Chefia', 'Chihani', 'Dréan', 'Echatt', 'El Aioun', 'El Kala',
      'Hammam Beni Salah', 'Lac des Oiseaux', 'Oued Zitoun', 'Raml Souk',
      'Souarekh', 'Zerizer', 'Zitouna'
    ]
  },
  {
    code: '37',
    name_fr: 'Tindouf',
    name_ar: 'تندوف',
    communes: [
      'Tindouf', 'Oum El Assel'
    ]
  },
  {
    code: '38',
    name_fr: 'Tissemsilt',
    name_ar: 'تيسمسيلت',
    communes: [
      'Tissemsilt', 'Ammari', 'Beni Chaib', 'Beni Lahcene', 'Bordj Bounaama',
      'Bordj El Emir Abdelkader', 'Bou Caid', 'Khemisti', 'Larbaa', 'Lardjem',
      'Layoune', 'Lazharia', 'Maacem', 'Melaab', 'Ouled Bessem', 'Sidi Abed',
      'Sidi Boutouchent', 'Sidi Lantri', 'Sidi Slimane', 'Tamellalet',
      'Theniet El Had', 'Youssoufia'
    ]
  },
  {
    code: '39',
    name_fr: 'El Oued',
    name_ar: 'الوادي',
    communes: [
      'El Oued', 'Bayadha', 'Ben Guecha', 'Debila', 'Douar El Maa', 'El Ogla',
      'Guemar', 'Hamraia', 'Hassi Khalifa', 'Kouinine', 'Magrane', 'Mih Ouansa',
      'Nakhla', 'Oued El Alenda', 'Ourmes', 'Reguiba', 'Robbah', 'Sidi Aoun',
      'Taghzout', 'Taleb Larbi', 'Trifaoui'
    ]
  },
  {
    code: '40',
    name_fr: 'Khenchela',
    name_ar: 'خنشلة',
    communes: [
      'Khenchela', 'Ain Touila', 'Babar', 'Baghai', 'Bouhmama', 'Chelia',
      'Cherchar', 'Djellal', 'El Hamma', 'El Mahmal', 'El Oueldja', 'Ensigha',
      'Fais', 'Kais', 'M\'Sara', 'M\'Toussa', 'Ouled Rechache', 'Remila',
      'Tamza', 'Taouzient', 'Yabous'
    ]
  },
  {
    code: '41',
    name_fr: 'Souk Ahras',
    name_ar: 'سوق أهراس',
    communes: [
      'Souk Ahras', 'Ain Soltane', 'Ain Zana', 'Bir Bouhouche', 'Drea',
      'Haddada', 'Hanencha', 'Khedara', 'Khemissa', 'M\'Daourouch', 'Mechroha',
      'Merahna', 'Ouadhia', 'Ouled Driss', 'Ouled Moumene', 'Oum El Adhaim',
      'Ragouba', 'Safel El Ouiden', 'Sedrata', 'Sidi Fredj', 'Taoura',
      'Terraguelt', 'Tiffech', 'Zaarouria', 'Zouabi'
    ]
  },
  {
    code: '42',
    name_fr: 'Tipaza',
    name_ar: 'تيبازة',
    communes: [
      'Tipaza', 'Aghbal', 'Ahmar El Ain', 'Ain Tagourait', 'Attatba',
      'Beni Milleuk', 'Bou Haroun', 'Bou Ismail', 'Bourkika', 'Chaiba',
      'Cherchell', 'Damous', 'Douaouda', 'Fouka', 'Gouraya', 'Hadjout',
      'Hadjret Ennous', 'Khemisti', 'Koléa', 'Larhat', 'Menaceur', 'Messelmoun',
      'Nador', 'Sidi Amar', 'Sidi Ghiles', 'Sidi Rached', 'Sidi Semiane'
    ]
  },
  {
    code: '43',
    name_fr: 'Mila',
    name_ar: 'ميلة',
    communes: [
      'Mila', 'Ain Beida Harriche', 'Ain Mellouk', 'Ain Tine', 'Amira Arres',
      'Benyahia Abderrahmane', 'Bouhatem', 'Chelghoum Laid', 'Chigara', 'Derradji Bousselah',
      'El Mechira', 'Elayadi Barbes', 'Ferdjioua', 'Grarem Gouga', 'Hamala',
      'Oued Athmania', 'Oued Endja', 'Oued Seguen', 'Ouled Khalouf', 'Rouached',
      'Sidi Khelifa', 'Sidi Merouane', 'Tadjenanet', 'Tala Ifacene', 'Teleghma',
      'Tessala Lemtai', 'Tiberguent', 'Yahia Beni Guecha', 'Zeghaia'
    ]
  },
  {
    code: '44',
    name_fr: 'Aïn Defla',
    name_ar: 'عين الدفلى',
    communes: [
      'Aïn Defla', 'Ain Benian', 'Ain Bouyahia', 'Ain Lechiekh', 'Ain Soltane',
      'Ain Trik', 'Arib', 'Bathia', 'Belaas', 'Ben Allal', 'Birbouche',
      'Bordj Emir Khaled', 'Boumedfaa', 'Bourached', 'Djelida', 'Djemaa Ouled Cheikh',
      'Djendel', 'El Abadia', 'El Amra', 'El Attaf', 'El Hassania', 'El Maine',
      'Hammam Righa', 'Hoceinia', 'Khemis Miliana', 'Mekhatria', 'Miliana',
      'Oued Chorfa', 'Oued Djemaa', 'Rouina', 'Sidi Bouabida', 'Sidi Lakhdar',
      'Tacheta Zougagha', 'Tarik Ibn Ziad', 'Tiberkanine', 'Zeddine'
    ]
  },
  {
    code: '45',
    name_fr: 'Naâma',
    name_ar: 'النعامة',
    communes: [
      'Naâma', 'Ain Ben Khelil', 'Ain Sefra', 'Asla', 'Djenienne Bourezg',
      'El Biod', 'Kasdir', 'Makman Ben Amer', 'Mecheria', 'Moghrar',
      'Sfissifa', 'Tiout'
    ]
  },
  {
    code: '46',
    name_fr: 'Aïn Témouchent',
    name_ar: 'عين تموشنت',
    communes: [
      'Aïn Témouchent', 'Aghlal', 'Ain El Arbaa', 'Ain Kihal', 'Ain Tolba',
      'Aoubellil', 'Beni Saf', 'Bouzedjar', 'Chaabet El Ham', 'Chentouf',
      'El Amria', 'El Malah', 'El Messaid', 'Hammam Bouhadjar', 'Hassasna',
      'Hassi El Ghella', 'Oued Berkeche', 'Oued Sabah', 'Ouled Boudjemaa',
      'Ouled Kihal', 'Oulhaca El Gheraba', 'Sidi Ben Adda', 'Sidi Boumedienne',
      'Sidi Ouriache', 'Sidi Safi', 'Tamzoura', 'Terga'
    ]
  },
  {
    code: '47',
    name_fr: 'Ghardaïa',
    name_ar: 'غرداية',
    communes: [
      'Ghardaïa', 'Berriane', 'Bounoura', 'Dhayet Bendhahoua', 'El Atteuf',
      'El Guerrara', 'Mansoura', 'Metlili', 'Sebseb', 'Zelfana'
    ]
  },
  {
    code: '48',
    name_fr: 'Relizane',
    name_ar: 'غليزان',
    communes: [
      'Relizane', 'Ain Rahma', 'Ain Tarek', 'Ammi Moussa', 'Belassel Bouzegza',
      'Bendaoud', 'Beni Dergoun', 'Beni Zentis', 'Dar Ben Abdellah', 'Djidiouia',
      'El Guettar', 'El Hamadna', 'El Hassi', 'El Matmar', 'El Ouldja',
      'Had Echkalla', 'Hamri', 'Kalaa', 'Lahlef', 'Mazouna', 'Mediouna',
      'Mendes', 'Merdja Sidi Abed', 'Ouarizane', 'Oued Essalem', 'Oued Rhiou',
      'Ouled Aiche', 'Ouled Sidi Mihoub', 'Ramka', 'Sidi Khettab', 'Sidi Lazreg',
      'Sidi M\'Hamed Ben Ali', 'Sidi Saada', 'Souk El Had', 'Yellel', 'Zemmora'
    ]
  },
  {
    code: '49',
    name_fr: 'Timimoun',
    name_ar: 'تيميمون',
    communes: [
      'Timimoun', 'Aougrout', 'Charouine', 'Deldoul', 'Ksar Kaddour',
      'Metarfa', 'Ouled Aissa', 'Ouled Said', 'Talmine', 'Tinerkouk'
    ]
  },
  {
    code: '50',
    name_fr: 'Bordj Badji Mokhtar',
    name_ar: 'برج باجي مختار',
    communes: [
      'Bordj Badji Mokhtar', 'Timiaouine'
    ]
  },
  {
    code: '51',
    name_fr: 'Ouled Djellal',
    name_ar: 'أولاد جلال',
    communes: [
      'Ouled Djellal', 'Besbes', 'Chaiba', 'Doucen', 'Ras El Miad', 'Sidi Khaled'
    ]
  },
  {
    code: '52',
    name_fr: 'Béni Abbès',
    name_ar: 'بني عباس',
    communes: [
      'Béni Abbès', 'Beni Ikhlef', 'El Ouata', 'Igli', 'Kerzaz',
      'Ksabi', 'Ouled Khoudir', 'Tabelbala', 'Tamtert', 'Timoudi'
    ]
  },
  {
    code: '53',
    name_fr: 'In Salah',
    name_ar: 'عين صالح',
    communes: [
      'In Salah', 'Foggaret Ezzoua', 'In Ghar'
    ]
  },
  {
    code: '54',
    name_fr: 'In Guezzam',
    name_ar: 'عين قزام',
    communes: [
      'In Guezzam', 'Tin Zaouatine'
    ]
  },
  {
    code: '55',
    name_fr: 'Touggourt',
    name_ar: 'تقرت',
    communes: [
      'Touggourt', 'Benaceur', 'Blidet Amor', 'El Allia', 'El Hadjira',
      'M\'Naguer', 'Megarine', 'Nezla', 'Sidi Slimane', 'Taibet',
      'Tebesbest', 'Temacine', 'Zaouia El Abidia'
    ]
  },
  {
    code: '56',
    name_fr: 'Djanet',
    name_ar: 'جانت',
    communes: [
      'Djanet', 'Bordj El Haouas'
    ]
  },
  {
    code: '57',
    name_fr: 'El M\'Ghair',
    name_ar: 'المغير',
    communes: [
      'El M\'Ghair', 'Djamaa', 'M\'Rara', 'Oum Touyour', 'Sidi Amrane',
      'Sidi Khelil', 'Still', 'Tendla'
    ]
  },
  {
    code: '58',
    name_fr: 'El Meniaa',
    name_ar: 'المنيعة',
    communes: [
      'El Meniaa', 'Hassi Fehal', 'Hassi Gara'
    ]
  }
];
