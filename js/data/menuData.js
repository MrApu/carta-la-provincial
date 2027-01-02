(function (global) {
  'use strict';

const COOKING_LEVELS = [
  {
    "id": "blue",
    "name": {
      "es": "Blue",
      "en": "Blue\nRare",
      "fr": "Bleu",
      "it": "Al Sangue\n(Blue)"
    },
    "heat": 1,
    "temp": "45–49°C",
    "dotColor": "#991b1b",
    "thumb": "assets/cook-blue.jpg",
    "full": "assets/cook-blue.jpg"
  },
  {
    "id": "jugoso",
    "name": {
      "es": "Jugoso",
      "en": "Juicy\nRare",
      "fr": "Saignant",
      "it": "Succoso"
    },
    "heat": 2,
    "temp": "52–54°C",
    "dotColor": "#dc2626",
    "thumb": "assets/cook-jugoso.jpg",
    "full": "assets/cook-jugoso.jpg"
  },
  {
    "id": "medio",
    "name": {
      "es": "Término\nMedio",
      "en": "Medium",
      "fr": "À Point",
      "it": "Cottura\nMedia"
    },
    "heat": 3,
    "temp": "57–60°C",
    "dotColor": "#ef4444",
    "thumb": "assets/cook-medio.jpg",
    "full": "assets/cook-medio.jpg"
  },
  {
    "id": "tresC",
    "name": {
      "es": "3/4",
      "en": "Medium\nWell",
      "fr": "Presque\nBien",
      "it": "Al Punto\n(3/4)"
    },
    "heat": 4,
    "temp": "63–68°C",
    "dotColor": "#e07a5f",
    "thumb": "assets/cook-tresc.jpg",
    "full": "assets/cook-tresc.jpg"
  },
  {
    "id": "bien",
    "name": {
      "es": "Bien\nCocido",
      "en": "Well\nDone",
      "fr": "Bien\nCuit",
      "it": "Ben\nCotto"
    },
    "heat": 5,
    "temp": "71°C+",
    "dotColor": "#78350f",
    "thumb": "assets/cook-bien.jpg",
    "full": "assets/cook-bien.jpg"
  }
];
const DEFAULT_COOK_ID = 'medio';

// ════════════════════════════════════
//  MENÚ (14 SECCIONES · INCLUYE PASTAS Y ESPECIALES DE LA PROVI Y EL CHE)
// ════════════════════════════════════
const MENU = {
  "sections": [
    {
      "title": {
        "es": "Entradas",
        "en": "Starters",
        "fr": "Entrées",
        "it": "Antipasti"
      },
      "sub": {
        "es": "Para comenzar · Clásicos artesanales a la brasa y horno",
        "en": "To start · Artisan brick-oven & wood-fire starters",
        "fr": "Pour commencer · Entrées artisanales au four et au grill",
        "it": "Per iniziare · Antipasti artigianali al forno e alla brace"
      },
      "customMode": "none",
      "items": [
        {
          "name": {
            "es": "Empanada de Carne",
            "en": "Beef Empanada",
            "fr": "Empanada à la Viande",
            "it": "Empanada di Carne"
          },
          "desc": {
            "es": "Carne, cebolla, huevo y aceitunas verdes (90 gramos).",
            "en": "Beef, onion, egg and green olives (90g).",
            "fr": "Viande, oignon, œuf et olives vertes (90g).",
            "it": "Carne, cipolla, uovo e olive verdi (90g)."
          },
          "price": "12.00",
          "badge": "",
          "weight": "90 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Empanada de Cebolla y Queso",
            "en": "Caramelized Onion & Cheese Empanada",
            "fr": "Empanada Oignon & Fromage",
            "it": "Empanada Cipolla e Formaggio"
          },
          "desc": {
            "es": "Cebolla caramelizada y queso fundido (90 gramos).",
            "en": "Caramelized onion and melted cheese (90g).",
            "fr": "Oignon caramélisé et fromage fondant (90g).",
            "it": "Cipolla caramellata e formaggio fuso (90g)."
          },
          "price": "12.00",
          "badge": "🧀 Clásica",
          "weight": "90 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Empanada de Matambre",
            "en": "Hand-Cut Matambre Empanada",
            "fr": "Empanada au Matambre",
            "it": "Empanada di Matambre"
          },
          "desc": {
            "es": "Matambre cortado al cuchillo, cebolla, huevo y cebolla china (90 gramos).",
            "en": "Hand-cut beef flank, onion, egg and scallions (90g).",
            "fr": "Flanc de bœuf coupé au couteau, oignon, œuf et ciboulette (90g).",
            "it": "Matambre tagliato al coltello, cipolla, uovo ed erba cipollina (90g)."
          },
          "price": "14.00",
          "badge": "🇦🇷 Argentina",
          "weight": "90 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Provoleta Argentina",
            "en": "Argentine Provoleta",
            "fr": "Provoleta Argentine",
            "it": "Provoleta alla Brace"
          },
          "desc": {
            "es": "Cocción a la parrilla y queso provoleta con orégano y ají molido.",
            "en": "Grilled Argentine provolone cheese with oregano and crushed chili.",
            "fr": "Fromage provolone grillé avec origan et piment concassé.",
            "it": "Formaggio provoleta cotto alla griglia con origano e peperoncino."
          },
          "price": "28.00",
          "badge": "🔥 Clásico",
          "weight": "200 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Carpaccio de Alpaca",
            "en": "Alpaca Carpaccio",
            "fr": "Carpaccio d’Alpaga",
            "it": "Carpaccio di Alpaca"
          },
          "desc": {
            "es": "Lomo de alpaca, alcaparras, arúgula y tomate confitado.",
            "en": "Alpaca tenderloin slices, capers, arugula and confit tomato.",
            "fr": "Filet d’alpaga, câpres, roquette et tomate confite.",
            "it": "Filetto di alpaca, capperi, rucola e pomodorini confit."
          },
          "price": "38.00",
          "badge": "✨ Especial",
          "weight": "160 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Morcilla y Chorizo",
            "en": "Blood Sausage & Chorizo",
            "fr": "Boudin Noir & Chorizo",
            "it": "Sanguinaccio e Chorizo"
          },
          "desc": {
            "es": "Morcilla (1 unidad) y chorizo (1 unidad) a la parrilla con chimichurri.",
            "en": "Grilled blood sausage (1 pc) and Argentine chorizo (1 pc) with chimichurri.",
            "fr": "Boudin noir (1 unité) et chorizo (1 unité) grillés au chimichurri.",
            "it": "Morcilla (1 pz) e chorizo (1 pz) alla griglia con chimichurri."
          },
          "price": "32.00",
          "badge": "",
          "weight": "2 unidades",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Tuétanos",
            "en": "Grilled Bone Marrow",
            "fr": "Os à Moelle Grillés",
            "it": "Midollo alla Griglia"
          },
          "desc": {
            "es": "Tuétanos a la parrilla acompañados de pan crocante y chimichurri.",
            "en": "Grilled beef bone marrow served with crusty toasted bread and chimichurri.",
            "fr": "Os à moelle grillés servis avec pain croustillant et chimichurri.",
            "it": "Midollo alla griglia accompagnato da pane croccante e chimichurri."
          },
          "price": "35.00",
          "badge": "🏆 Gourmet",
          "weight": "2 canoas",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Champiñones",
            "en": "Grilled Mushrooms",
            "fr": "Champignons Grillés",
            "it": "Funghi alla Griglia"
          },
          "desc": {
            "es": "Champiñones a la parrilla, tomate confitado, tomate cherry y torre de papas fritas.",
            "en": "Grilled mushrooms, confit tomato, cherry tomatoes and crispy fries tower.",
            "fr": "Champignons grillés, tomates confites, tomates cerises et tour de frites.",
            "it": "Funghi alla griglia, pomodori confit, pomodorini e torre di patatine fritte."
          },
          "price": "24.00",
          "badge": "🌿 Vegetariano",
          "weight": "280 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Achuras",
            "en": "Argentine Achuras (Chunchulí or Kidney)",
            "fr": "Achuras (Chunchulí ou Rognons)",
            "it": "Achuras (Chunchulí o Rognoni)"
          },
          "desc": {
            "es": "Porción de chunchulí o porción de riñón a la provenzal a las brasas.",
            "en": "Portion of grilled beef chitterlings (chunchulí) or Provencal-style kidney.",
            "fr": "Portion de chunchulí grillé ou rognons à la provençale sur braises.",
            "it": "Porzione di chunchulí croccante o rognoni alla provenzale alla brace."
          },
          "price": "26.00",
          "badge": "🔥 Tradición",
          "weight": "Porción",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format",
          "hasSizes": true,
          "sizes": [
            {
              "label": "Chunchulí",
              "price": "26.00",
              "priceDisplay": "S/ 26.00",
              "weight": "300 gramos"
            },
            {
              "label": "Riñón a la provenzal",
              "price": "28.00",
              "priceDisplay": "S/ 28.00",
              "weight": "300 gramos"
            }
          ]
        },
        {
          "name": {
            "es": "Matambre a la Pizza",
            "en": "Pizza-Style Beef Flank",
            "fr": "Matambre à la Pizza",
            "it": "Matambre alla Pizza"
          },
          "desc": {
            "es": "Matambre a la parrilla con salsa roja, queso fundido, orégano y aceituna negra.",
            "en": "Grilled beef flank topped with red sauce, melted cheese, oregano and black olives.",
            "fr": "Flanc de bœuf grillé, sauce rouge, fromage fondant, origan et olives noires.",
            "it": "Matambre alla griglia con salsa rossa, formaggio fuso, origano e olive nere."
          },
          "price": "78.00",
          "badge": "🍕 Especial",
          "weight": "500 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Especiales de la Provi y el Che",
        "en": "La Provi & El Che Specials",
        "fr": "Spéciaux de La Provi & El Che",
        "it": "Specialità de La Provi e El Che"
      },
      "sub": {
        "es": "Creaciones exclusivas de autor · Fusión italo-andina a las brasas",
        "en": "Signature house creations · Italian-Andean grill fusion",
        "fr": "Créations exclusives maison · Fusion italo-andine au feu de bois",
        "it": "Creazioni esclusive della casa · Fusione italo-andina alla brace"
      },
      "isChefSpecial": true,
      "customMode": "special",
      "items": [
        {
          "name": {
            "es": "Lasaña de Cordero",
            "en": "Pisco-Braised Lamb Lasagna",
            "fr": "Lasagne d’Agneau au Pisco",
            "it": "Lasagna d’Agnello al Pisco"
          },
          "desc": {
            "es": "Cordero braseado en pisco con salsa fileto, crema y gratín de queso.",
            "en": "Pisco-braised lamb layered with filetto tomato sauce, cream and cheese gratin.",
            "fr": "Agneau braisé au pisco, sauce filetto, crème et gratin de fromage.",
            "it": "Agnello brasato al pisco con salsa filetto, panna e formaggio gratinato."
          },
          "price": "54.00",
          "badge": "👑 Especial del Che",
          "weight": "450 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1619895092538-128341789043?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Cappelletti Negros",
            "en": "Black Squid-Ink Cappelletti & Trout",
            "fr": "Cappelletti Noirs & Truite",
            "it": "Cappelletti Neri e Trota"
          },
          "desc": {
            "es": "Rellenos de trucha al grill, langostinos y queso, acompañados de trucha rellena a la parrilla.",
            "en": "Stuffed with grilled trout, prawns and cheese, served alongside grilled stuffed trout.",
            "fr": "Farcis à la truite grillée, gambas et fromage, servis avec truite farcie au grill.",
            "it": "Ripieni di trota alla griglia, gamberi e formaggio, serviti con trota ripiena alla brace."
          },
          "price": "58.00",
          "badge": "✨ Mar & Tierra",
          "weight": "480 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Fettuccine de Beterraga",
            "en": "Beetroot Fettuccine & Alpaca Skewer",
            "fr": "Fettuccine de Betterave & Alpaga",
            "it": "Fettuccine alla Barbabietola e Alpaca"
          },
          "desc": {
            "es": "Fettuccine artesanal de beterraga en salsa de hongos con brocheta de alpaca.",
            "en": "Artisan beetroot fettuccine tossed in mushroom cream sauce with grilled alpaca skewer.",
            "fr": "Fettuccine artisanal à la betterave, sauce aux champignons et brochette d’alpaga.",
            "it": "Fettuccine artigianali alla barbabietola con salsa ai funghi e spiedino di alpaca."
          },
          "price": "52.00",
          "badge": "🦙 Fusión Andina",
          "weight": "440 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Raviolón",
            "en": "Giant Raviolón & Tenderloin Malbec",
            "fr": "Raviolón & Filet Mignon Malbec",
            "it": "Raviolón e Filetto al Malbec"
          },
          "desc": {
            "es": "Relleno de espinaca, queso y nueces, acompañado de lomo fino en reducción de salsa Malbec.",
            "en": "Spinach, cheese and walnut giant raviolón served with filet mignon in Malbec reduction.",
            "fr": "Raviolón aux épinards, fromage et noix avec filet mignon réduction Malbec.",
            "it": "Raviolón con spinaci, formaggio e noci accompagnato da filetto alla riduzione Malbec."
          },
          "price": "56.00",
          "badge": "🍷 Obra del Che",
          "weight": "460 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Cortes de Res",
        "en": "Beef Cuts",
        "fr": "Coupes de Bœuf",
        "it": "Tagli di Manzo"
      },
      "sub": {
        "es": "Selección premium a la parrilla",
        "en": "Premium grill selection",
        "fr": "Sélection premium au grill",
        "it": "Selezione premium alla brace"
      },
      "isGrill": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Lomo / Lomo Fino",
            "en": "Tenderloin & Filet Mignon",
            "fr": "Filet de Bœuf & Filet Mignon",
            "it": "Lomo / Filetto di Manzo"
          },
          "desc": {
            "es": "Corte tierno y magro de lomo o corazón de lomo fino a la parrilla con sal gruesa, mantequilla de hierbas y chimichurri.",
            "en": "Ultra-tender beef tenderloin / filet mignon grilled over coals with herb butter, coarse salt and chimichurri.",
            "fr": "Filet de bœuf tendre et cœur de filet mignon grillés, beurre aux herbes, gros sel et chimichurri.",
            "it": "Taglio tenero di lomo e cuore di filetto alla brace con burro alle erbe, sale grosso e chimichurri."
          },
          "price": "55.00",
          "badge": "✨ Premium",
          "weight": "350 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Bife Chorizo",
            "en": "Sirloin Steak (Bife Chorizo)",
            "fr": "Faux-Filet Argentin",
            "it": "Bife Chorizo (Controfiletto)"
          },
          "desc": {
            "es": "Bife ancho argentino de lomo alto con grasa dorada a la brasa, sal parrillera y chimichurri.",
            "en": "Classic Argentine sirloin steak with crispy fat cap, grill salt and house chimichurri.",
            "fr": "Faux-filet argentin avec gras croustillant, gros sel et chimichurri maison.",
            "it": "Controfiletto argentino con crosta dorata alla brace, sale grosso e chimichurri."
          },
          "price": "50.00",
          "badge": "🇦🇷 Estrella",
          "weight": "350 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "T-Bone",
            "en": "T-Bone Steak",
            "fr": "Côte T-Bone",
            "it": "Fiorentina T-Bone"
          },
          "desc": {
            "es": "Lomo y lomo fino divididos por hueso en T a fuego vivo, sal gruesa y chimichurri.",
            "en": "Tenderloin and sirloin separated by the T-bone, wood-fired with grill salt and chimichurri.",
            "fr": "Filet et faux-filet séparés par l’os en T au feu vif, gros sel et chimichurri.",
            "it": "Filetto e controfiletto uniti dall’osso a T sulla brace con sale grosso e chimichurri."
          },
          "price": "70.00",
          "badge": "💎 Clásico",
          "weight": "450 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Tira de Asado",
            "en": "Grilled Beef Short Ribs (Tira de Asado)",
            "fr": "Plat de Côtes Grillé (Tira de Asado)",
            "it": "Tira de Asado (Costine di Manzo)"
          },
          "desc": {
            "es": "Tira de costilla de res con hueso a cocción lenta sobre brasas, sal parrillera y chimichurri.",
            "en": "Slow-grilled bone-in beef short ribs over wood embers with grill salt and chimichurri.",
            "fr": "Travers de bœuf avec os cuit lentement sur braises, gros sel et chimichurri.",
            "it": "Asado di costine di manzo con osso a cottura lenta, sale grosso e chimichurri."
          },
          "price": "70.00",
          "badge": "",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Vacío",
            "en": "Flank Steak",
            "fr": "Vide Argentin",
            "it": "Vacío (Bavetta Argentina)"
          },
          "desc": {
            "es": "Corte jugoso de falda con piel exterior crocante dorada a las brasas, limón y chimichurri.",
            "en": "Juicy Argentine flank steak with crisp seared fat crust, lemon and chimichurri.",
            "fr": "Bavette argentine juteuse à croûte dorée sur braises, citron et chimichurri.",
            "it": "Bavetta argentina succulenta con crosta croccante alla brace, limone e chimichurri."
          },
          "price": "68.00",
          "badge": "",
          "weight": "450 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Churrasco",
            "en": "Argentine Churrasco",
            "fr": "Churrasco Argentin",
            "it": "Churrasco Argentino"
          },
          "desc": {
            "es": "Lámina fina de res sellada a fuego vivo, chimichurri de la casa, papas rústicas y ensalada.",
            "en": "Thin beef steak seared over high heat with house chimichurri, rustic potatoes and salad.",
            "fr": "Fine tranche de bœuf saisie à feu vif, chimichurri, pommes rustiques et salade.",
            "it": "Fettina di manzo scottata a fuoco vivo con chimichurri, patate rustiche e insalata."
          },
          "price": "52.00",
          "badge": "",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Tomahawk",
            "en": "Tomahawk Steak",
            "fr": "Côte de Bœuf Tomahawk",
            "it": "Bistecca Tomahawk"
          },
          "desc": {
            "es": "Ribeye marmoleado con hueso largo sellado a la brasa, romero fresco, ajo y sal de Maras (1/2 Kg o 1 Kg).",
            "en": "Bone-in marbled ribeye steak grilled with rosemary, garlic and Maras salt (500g or 1kg).",
            "fr": "Entrecôte persillée avec os long grillée au romarin, ail et sel de Maras (500g ou 1Kg).",
            "it": "Costata ribeye marezzata con osso lungo al rosmarino, aglio e sale di Maras (500g o 1Kg)."
          },
          "price": "75.00",
          "badge": "👑 El Rey",
          "weight": "500 gramos (1/2 Kg)",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800&h=540&fit=crop&auto=format",
          "hasSizes": true,
          "sizes": [
            {
              "label": "1/2 Kg (500 g)",
              "price": "75.00",
              "priceDisplay": "S/ 75.00",
              "weight": "500 gramos"
            },
            {
              "label": "1 Kg",
              "price": "125.00",
              "priceDisplay": "S/ 125.00",
              "weight": "1 Kilogramo"
            }
          ]
        },
        {
          "name": {
            "es": "Entraña",
            "en": "Skirt Steak",
            "fr": "Hampe de Bœuf",
            "it": "Entraña (Diaframma alla Griglia)"
          },
          "desc": {
            "es": "Diafragma de res (500g) a fuego alto, exterior crocante, centro jugoso, sal gruesa y chimichurri.",
            "en": "High-heat 500g skirt steak with crisp sear, juicy center, coarse salt and chimichurri.",
            "fr": "Hampe de bœuf (500g) saisie à feu vif, extérieur croustillant, cœur juteux et chimichurri.",
            "it": "Diaframma di manzo (500g) a fiamma viva, crosta croccante, cuore succulento e chimichurri."
          },
          "price": "62.00",
          "badge": "🔥 Favorito",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Picaña",
            "en": "Top Sirloin Cap (Picaña)",
            "fr": "Picanha au Grill",
            "it": "Picanha alla Brace"
          },
          "desc": {
            "es": "Tapa de cuadril (350g) con cobertura de grasa dorada y crujiente sobre brasas, sal parrillera y chimichurri.",
            "en": "350g top sirloin cap with crisp seared fat crust over hardwood embers, grill salt and chimichurri.",
            "fr": "Picanha (350g) à croûte de gras dorée et croustillante sur braises, gros sel et chimichurri.",
            "it": "Codone di manzo (350g) con crosta dorata e croccante alla brace, sale grosso e chimichurri."
          },
          "price": "50.00",
          "badge": "🆕 Nuevo",
          "weight": "350 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Colita de Cuadril",
            "en": "Rump Cap",
            "fr": "Pointe de Rumsteck",
            "it": "Spinacino (Colita de Cuadril)"
          },
          "desc": {
            "es": "Punta triangular del cuadril con grasita caramelizada a la brasa, sal marina y chimichurri.",
            "en": "Triangular rump cap with caramelized fat crust grilled over charcoal and sea salt.",
            "fr": "Pointe de rumsteck caramélisée au grill avec sel marin et chimichurri.",
            "it": "Spinacino triangolare di manzo caramellato alla brace con sale marino e chimichurri."
          },
          "price": "70.00",
          "badge": "",
          "weight": "400 gramos",
          "hasCooking": true,
          "status": "hidden",
          "img": "https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Cortes de Cerdo",
        "en": "Pork Cuts",
        "fr": "Coupes de Porc",
        "it": "Tagli di Maiale"
      },
      "sub": {
        "es": "Jugosidad, sabor y crocancia a las brasas",
        "en": "Juiciness, flavor and crunch on the coals",
        "fr": "Jutosité, saveur et croustillant aux braises",
        "it": "Succulenza, sapore e croccantezza alla brace"
      },
      "isGrill": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Matambre de Cerdo",
            "en": "Pork Flank (Matambre)",
            "fr": "Matambre de Porc",
            "it": "Matambre di Maiale"
          },
          "desc": {
            "es": "Lámina de cerdo dorada a la brasa con jugo de limón fresco, sal marina y chimichurri.",
            "en": "Pork flank grilled crispy with fresh lemon juice, sea salt and chimichurri.",
            "fr": "Flanc de porc grillé au citron frais, sel marin et chimichurri.",
            "it": "Matambre di maiale croccante alla brace con limone, sale marino e chimichurri."
          },
          "price": "45.00",
          "badge": "🔥 Favorito",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Bondiola",
            "en": "Pork Shoulder (Bondiola)",
            "fr": "Échine de Porc (Bondiola)",
            "it": "Bondiola (Coppa di Maiale)"
          },
          "desc": {
            "es": "Cabeza de lomo de cerdo marmoleada a fuego lento, hierbas aromáticas, ajo y sal parrillera.",
            "en": "Slow-grilled marbled pork shoulder steak with herbs, garlic and grill salt.",
            "fr": "Échine de porc persillée cuite lentement aux herbes, ail et gros sel.",
            "it": "Coppa di maiale marezzata alla brace lenta con erbe aromatiche, aglio e sale."
          },
          "price": "50.00",
          "badge": "⭐ Clásico",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Costillas de Cerdo",
            "en": "Pork Ribs (Asado)",
            "fr": "Travers de Porc Grillés",
            "it": "Costine di Maiale"
          },
          "desc": {
            "es": "Tiras de costillar de cerdo con hueso doradas a la brasa, sal gruesa, limón y especias.",
            "en": "Charcoal-roasted pork spare ribs seasoned with coarse salt, lemon and spices.",
            "fr": "Travers de porc rôtis sur braises au gros sel, citron et épices.",
            "it": "Costine di maiale arrosto alla brace con sale grosso, limone e spezie."
          },
          "price": "60.00",
          "badge": "",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Ribs a la BBQ",
            "en": "BBQ Glazed Ribs",
            "fr": "Ribs Laqués BBQ",
            "it": "Ribs alla Salsa BBQ"
          },
          "desc": {
            "es": "Costillas de cerdo braseadas y glaseadas en salsa BBQ ahumada de la casa.",
            "en": "Slow-braised pork ribs glazed in smoky house barbecue sauce.",
            "fr": "Travers de porc braisés glacés à la sauce barbecue fumée maison.",
            "it": "Costine di maiale brasate e glassate con salsa barbecue affumicata della casa."
          },
          "price": "73.00",
          "badge": "🍖 Laqueadas",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Vacío de Cerdo",
            "en": "Pork Flank Cut",
            "fr": "Flanc de Porc Grillé",
            "it": "Vacío di Maiale"
          },
          "desc": {
            "es": "Corte lateral jugoso de cerdo con corteza dorada a las brasas, pimienta y romero.",
            "en": "Juicy pork flank with crisp seared skin grilled with pepper and rosemary.",
            "fr": "Bavette de porc juteuse à peau croustillante, poivre et romarin.",
            "it": "Bavetta di maiale succulenta con cotenna croccante, pepe e rosmarino."
          },
          "price": "60.00",
          "badge": "",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Bife de Cerdo",
            "en": "Pork Steak",
            "fr": "Steak de Porc",
            "it": "Bistecca di Maiale (Bife)"
          },
          "desc": {
            "es": "Chuleta gruesa de lomo con hueso sellada a la parrilla, ajo, mostaza y hierbas finas.",
            "en": "Thick bone-in pork chop seared on the grill with garlic, mustard and herbs.",
            "fr": "Côte de porc épaisse saisie au grill, ail, moutarde et fines herbes.",
            "it": "Costata di maiale con osso scottata alla griglia con aglio, senape ed erbe."
          },
          "price": "42.00",
          "badge": "",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Lomo de Cerdo",
            "en": "Pork Tenderloin",
            "fr": "Filet Mignon de Porc",
            "it": "Filetto di Maiale (Lomo)"
          },
          "desc": {
            "es": "Lomo magro de cerdo marinado en naranja, pimienta negra y aceite de oliva a la brasa.",
            "en": "Lean pork tenderloin marinated in citrus, black pepper and olive oil over coals.",
            "fr": "Filet mignon de porc mariné aux agrumes, poivre noir et huile d’olive.",
            "it": "Lombo di maiale magro marinato agli agrumi, pepe nero e olio d’oliva alla brace."
          },
          "price": "45.00",
          "badge": "✨ Suave & Magro",
          "weight": "350 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Cortes de Cordero",
        "en": "Lamb Cuts",
        "fr": "Coupes d'Agneau",
        "it": "Tagli d'Agnello"
      },
      "sub": {
        "es": "Aroma campestre y sabor noble a la leña",
        "en": "Rustic aroma and noble flame-kissed flavor",
        "fr": "Arôme rustique et saveur noble aux braises",
        "it": "Aroma rustico e sapore nobile alla legna"
      },
      "isGrill": true,
      "hidden": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Chuletas Tomahawk de Cordero",
            "en": "Lamb Tomahawk Chops",
            "fr": "Côtelettes Tomahawk d'Agneau",
            "it": "Costolette Tomahawk d'Agnello"
          },
          "desc": {
            "es": "Chuletas de cordero con hueso limpio asadas a la brasa con romero, ajo y sal de Maras.",
            "en": "French-trimmed lamb tomahawk chops grilled with rosemary, garlic and Maras salt.",
            "fr": "Côtelettes d’agneau tomahawk grillées au romarin, ail et sel de Maras.",
            "it": "Costolette tomahawk d’agnello alla brace con rosmarino, aglio e sale di Maras."
          },
          "price": "50.00",
          "badge": "👑 Especial",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Costillar de Cordero",
            "en": "Rack of Lamb",
            "fr": "Carré d'Agneau",
            "it": "Carré d'Agnello Intero"
          },
          "desc": {
            "es": "Costillar de cordero asado lentamente al carbón con finas hierbas andinas y chimichurri.",
            "en": "Whole lamb rack slow-roasted over coals with Andean herbs and chimichurri.",
            "fr": "Carré d’agneau rôti lentement sur braises aux herbes andines et chimichurri.",
            "it": "Costata d’agnello a cottura lenta sui carboni con erbe andine e chimichurri."
          },
          "price": "56.00",
          "badge": "⭐ Clásico",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Marucha de Cordero",
            "en": "Lamb Shoulder Blade (Marucha)",
            "fr": "Paleron d'Agneau",
            "it": "Marucha d'Agnello (Spalla)"
          },
          "desc": {
            "es": "Paleta veteada de cordero sellada a fuego medio con mantequilla de ajo y tomillo.",
            "en": "Marbled lamb shoulder steak seared with garlic herb butter and thyme.",
            "fr": "Palette d’agneau persillée saisie au beurre d’ail et thym.",
            "it": "Spalla d’agnello marezzata cotta al punto con burro all’aglio e timo."
          },
          "price": "60.00",
          "badge": "",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Roasbeef de Cordero",
            "en": "Lamb Roasbeef",
            "fr": "Roasbeef d'Agneau aux Braises",
            "it": "Roasbeef d'Agnello alla Brace"
          },
          "desc": {
            "es": "Pierna de cordero sellada y braseada al ajillo, romero, vino tinto y hierbas andinas.",
            "en": "Garlic-and-rosemary braised lamb cut finished over indirect embers.",
            "fr": "Gigot d’agneau braisé à l’ail, romarin et vin rouge sur braises.",
            "it": "Taglio d’agnello brasato all’aglio, rosmarino e vino rosso alla brace."
          },
          "price": "66.00",
          "badge": "🔥 Jugoso",
          "weight": "450 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Cortes de Alpaca",
        "en": "Alpaca Cuts",
        "fr": "Coupes d'Alpaga",
        "it": "Tagli d'Alpaca"
      },
      "sub": {
        "es": "Proteína andina milenaria, magra y de sabor delicado",
        "en": "Ancestral Andean protein, ultra-lean and delicate",
        "fr": "Protéine andine ancestrale, maigre et raffinée",
        "it": "Carne rossa andina millenaria, magra e delicata"
      },
      "isGrill": true,
      "hidden": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Lomo de Alpaca",
            "en": "Alpaca Tenderloin",
            "fr": "Filet d'Alpaga",
            "it": "Filetto d'Alpaca (Lomo)"
          },
          "desc": {
            "es": "Lomo andino ultra magro sellado a fuego vivo con aceite de oliva, muña y sal de Maras.",
            "en": "Ultra-lean Andean alpaca tenderloin seared with olive oil, muña herb and Maras salt.",
            "fr": "Filet d’alpaga andin très maigre saisi à l’huile d’olive, herbes et sel de Maras.",
            "it": "Filetto andino di alpaca magrissimo scottato con olio d’oliva, erbe e sale di Maras."
          },
          "price": "60.00",
          "badge": "✨ Especial Andino",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Marucha de Alpaca",
            "en": "Alpaca Shoulder Cut (Marucha)",
            "fr": "Paleron d'Alpaga",
            "it": "Marucha d'Alpaca (Spalla)"
          },
          "desc": {
            "es": "Paleta tierna de alpaca aderezada con huacatay, muña, ajo y especias andinas a la brasa.",
            "en": "Tender alpaca shoulder seasoned with huacatay, Andean mint and garlic over coals.",
            "fr": "Épaule d’alpaga tendre marinée au huacatay, menthe andine et ail.",
            "it": "Spalla tenera di alpaca insaporita con huacatay, menta andina e aglio."
          },
          "price": "55.00",
          "badge": "",
          "weight": "400 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Costillar de Alpaca",
            "en": "Alpaca Ribs",
            "fr": "Travers d'Alpaga",
            "it": "Costine d'Alpaca"
          },
          "desc": {
            "es": "Costillas de alpaca marinadas en chicha de jora, ají panca y comino asadas al carbón.",
            "en": "Alpaca ribs marinated in corn beer, ají panca chili and cumin over wood charcoal.",
            "fr": "Côtes d’alpaga marinées à la chicha de jora, piment panca et cumin.",
            "it": "Costine di alpaca marinate con chicha de jora, ají panca e cumino alla brace."
          },
          "price": "58.00",
          "badge": "🔥 A la Leña",
          "weight": "500 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Roasbeef de Alpaca",
            "en": "Alpaca Roasbeef",
            "fr": "Roasbeef d'Alpaga",
            "it": "Roasbeef d'Alpaca alla Griglia"
          },
          "desc": {
            "es": "Pieza magra de alpaca sellada con costra de pimientas andinas, romero y aceite de oliva.",
            "en": "Lean alpaca roast crusted with Andean peppercorns, rosemary and olive oil.",
            "fr": "Rôti d’alpaga maigre en croûte de poivres andins et huile d’olive.",
            "it": "Arrosto magro di alpaca con pepe andino, rosmarino e olio d’oliva."
          },
          "price": "56.00",
          "badge": "",
          "weight": "450 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Pollo a la Parrilla",
        "en": "Grilled Chicken",
        "fr": "Poulet au Grill",
        "it": "Pollo alla Brace"
      },
      "sub": {
        "es": "Marinado criollo y cocción dorada a las brasas",
        "en": "Creole marinade and golden charcoal roast",
        "fr": "Marinade créole et dorure aux braises",
        "it": "Marinatura creola tradizionale e doratura uniforme"
      },
      "isGrill": false,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Pollo a la Parrilla (Pechuga)",
            "en": "Grilled Chicken Breast",
            "fr": "Blanc de Poulet au Grill",
            "it": "Petto di Pollo alla Brace"
          },
          "desc": {
            "es": "Pechuga de pollo marinada en cerveza negra, ají panca, ajo, orégano, papas fritas y ensalada.",
            "en": "Grilled chicken breast marinated in dark beer, ají panca, garlic and oregano with fries and salad.",
            "fr": "Blanc de poulet mariné à la bière brune, piment panca et ail avec frites et salade.",
            "it": "Petto di pollo marinato in birra scura, ají panca e aglio con patatine e insalata."
          },
          "price": "26.00",
          "badge": "⭐ Clásico",
          "weight": "Pechuga (350g - 400g)",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Roullete de Pollo",
            "en": "Grilled Chicken Roullete",
            "fr": "Roullette de Poulet au Grill",
            "it": "Roullete di Pollo alla Brace"
          },
          "desc": {
            "es": "Queso, jamón, pimiento asado y aceituna negra.",
            "en": "Cheese, ham, roasted bell pepper and black olives.",
            "fr": "Fromage, jambon, poivron rôti et olives noires.",
            "it": "Formaggio, prosciutto, peperone arrostito e olive nere."
          },
          "price": "40.00",
          "badge": "🔥 Especial",
          "weight": "1/4 (350g - 400g)",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Pierna de Pollo",
            "en": "Grilled Chicken Leg Quarter",
            "fr": "Cuisse de Poulet Grillée",
            "it": "Coscia di Pollo alla Brace"
          },
          "desc": {
            "es": "Pierna con encuentro de pollo marinada en aderezo criollo y cerveza negra, asada a la brasa con papas fritas y ensalada.",
            "en": "Charcoal-grilled chicken leg quarter in Creole dark-beer marinade served with fries and fresh salad.",
            "fr": "Cuisse de poulet marinée aux épices créoles et bière brune, servie avec frites et salade.",
            "it": "Coscia di pollo alla brace in marinatura creola servita con patatine fritte e insalata."
          },
          "price": "24.00",
          "badge": "🆕 Nuevo",
          "weight": "320 - 380 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Pescados & Mariscos a la Parrilla",
        "en": "Grilled Fish & Seafood",
        "fr": "Poissons & Fruits de Mer au Grill",
        "it": "Pesce & Frutti di Mare alla Brace"
      },
      "sub": {
        "es": "La frescura de nuestras aguas con el toque ahumado del carbón",
        "en": "Fresh catches infused with delicate smoky grill notes",
        "fr": "Fraîcheur marine et arômes fumés du grill",
        "it": "La freschezza delle acque con l'aroma affumicato dei carboni"
      },
      "hidden": true,
      "isGrill": false,
      "isSeafood": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Trucha a la Parrilla",
            "en": "Grilled Whole Mountain Trout",
            "fr": "Truite Entière Grillée",
            "it": "Trota Salmonata alla Griglia"
          },
          "desc": {
            "es": "Trucha entera a la brasa con mantequilla de ajo, limón fresco, perejil, papas doradas y ensalada.",
            "en": "Whole grilled trout with garlic butter, fresh lemon, parsley, golden potatoes and salad.",
            "fr": "Truite entière grillée au beurre d’ail, citron, persil, pommes dorées et salade.",
            "it": "Trota intera alla brace con burro all’aglio, limone, prezzemolo, patate e insalata."
          },
          "price": "38.00",
          "badge": "🐟 Fresco",
          "weight": "400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Trucha Rellena a la Parrilla",
            "en": "Stuffed Grilled Trout",
            "fr": "Truite Farcie au Grill",
            "it": "Trota Farcita alla Griglia"
          },
          "desc": {
            "es": "Queso, poro, pesto de tomate y trucha a la parrilla.",
            "en": "Cheese, leek, tomato pesto and grilled trout.",
            "fr": "Fromage, poireau, pesto de tomate et truite grillée.",
            "it": "Formaggio, porro, pesto di pomodoro e trota alla griglia."
          },
          "price": "48.00",
          "badge": "✨ Especialidad",
          "weight": "500 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Pulpo a la Parrilla",
            "en": "Grilled Octopus Tentacles",
            "fr": "Poulpe Grillé aux Braises",
            "it": "Polpo alla Brace (Anticuchero)"
          },
          "desc": {
            "es": "Tentáculos de pulpo braseados con salsa anticuchera de ají panca, chimichurri y papas doradas.",
            "en": "Grilled octopus tentacles marinated in ají panca anticucho sauce with golden potatoes.",
            "fr": "Tentacules de poulpe grillés sauce ají panca, chimichurri et pommes dorées.",
            "it": "Tentacoli di polpo alla brace con salsa ají panca, chimichurri e patate dorate."
          },
          "price": "58.00",
          "badge": "🐙 Favorito",
          "weight": "400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Pulpo al Ajillo a la Parrilla",
            "en": "Garlic Butter Grilled Octopus",
            "fr": "Poulpe à l'Ail aux Braises",
            "it": "Polpo all'Aglio alla Griglia"
          },
          "desc": {
            "es": "Aceite de oliva, ajo salteado y pulpo a la parrilla.",
            "en": "Olive oil, sautéed garlic and grilled octopus.",
            "fr": "Huile d’olive, ail sauté et poulpe grillé.",
            "it": "Olio d’oliva, aglio saltato e polpo alla griglia."
          },
          "price": "52.00",
          "badge": "🧄 Al Ajillo",
          "weight": "300 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Brochetas a la Brasa",
        "en": "Charcoal Skewers",
        "fr": "Brochettes aux Braises",
        "it": "Spiedini alla Brace (Brochetas)"
      },
      "sub": {
        "es": "Enfiladas con vegetales parrilleros y glaseado criollo",
        "en": "Skewered with grill vegetables and savoury basting",
        "fr": "Enfilées de légumes du grill et laquage créole",
        "it": "Infilzati con verdure arrostite e marinature profumate"
      },
      "isGrill": false,
      "hidden": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Brocheta de Cerdo",
            "en": "Pork Skewer",
            "fr": "Brochette de Porc",
            "it": "Spiedino di Maiale"
          },
          "desc": {
            "es": "Cerdo a la brasa, cebolla, pimiento, zucchini, champiñón y tomate.",
            "en": "Charcoal-grilled pork, onion, bell pepper, zucchini, mushroom and tomato.",
            "fr": "Porc grillé au feu de bois, oignon, poivron, courgette, champignon et tomate.",
            "it": "Maiale alla brace, cipolla, peperone, zucchina, fungo e pomodoro."
          },
          "price": "32.00",
          "badge": "",
          "weight": "350 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Brocheta de Res",
            "en": "Beef Skewer",
            "fr": "Brochette de Bœuf",
            "it": "Spiedino di Manzo"
          },
          "desc": {
            "es": "Res a la brasa, cebolla, pimiento, zucchini, champiñón y tomate.",
            "en": "Charcoal-grilled beef, onion, bell pepper, zucchini, mushroom and tomato.",
            "fr": "Bœuf grillé au feu de bois, oignon, poivron, courgette, champignon et tomate.",
            "it": "Manzo alla brace, cipolla, peperone, zucchina, fungo e pomodoro."
          },
          "price": "36.00",
          "badge": "⭐ Clásica",
          "weight": "350 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Brocheta de Pollo",
            "en": "Chicken Skewer",
            "fr": "Brochette de Poulet",
            "it": "Spiedino di Pollo"
          },
          "desc": {
            "es": "Pollo a la brasa, cebolla, pimiento, zucchini, champiñón y tomate.",
            "en": "Charcoal-grilled chicken, onion, bell pepper, zucchini, mushroom and tomato.",
            "fr": "Poulet grillé au feu de bois, oignon, poivron, courgette, champignon et tomate.",
            "it": "Pollo alla brace, cipolla, peperone, zucchina, fungo e pomodoro."
          },
          "price": "28.00",
          "badge": "",
          "weight": "350 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Brocheta de Langostino",
            "en": "Prawn & Shrimp Skewer",
            "fr": "Brochette de Gambas",
            "it": "Spiedino di Mazzancolle & Gamberi"
          },
          "desc": {
            "es": "Langostinos a la brasa, cebolla, pimiento, zucchini, champiñón y tomate.",
            "en": "Charcoal-grilled prawns, onion, bell pepper, zucchini, mushroom and tomato.",
            "fr": "Gambas grillées au feu de bois, oignon, poivron, courgette, champignon et tomate.",
            "it": "Gamberoni alla brace, cipolla, peperone, zucchina, fungo e pomodoro."
          },
          "price": "44.00",
          "badge": "🦐 Marina",
          "weight": "350 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Mix de Brochetas",
            "en": "Mixed Skewers Duo",
            "fr": "Duo de Brochettes Mixtes",
            "it": "Mix di Spiedini a Scelta"
          },
          "desc": {
            "es": "Mix de carnes a elección a la brasa, cebolla, pimiento, zucchini, champiñón y tomate.",
            "en": "Choice of 2 charcoal-grilled meats with onion, bell pepper, zucchini, mushroom and tomato.",
            "fr": "Duo de viandes grillées au choix, oignon, poivron, courgette, champignon et tomate.",
            "it": "Mix di 2 carni a scelta alla brace, cipolla, peperone, zucchina, fungo e pomodoro."
          },
          "price": "46.00",
          "badge": "🔥 A Elección",
          "weight": "2 carnes a elegir",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Anticuchos Tradicionales",
        "en": "Traditional Anticuchos",
        "fr": "Anticuchos Traditionnels",
        "it": "Anticuchos Tradizionali"
      },
      "sub": {
        "es": "La mayor tradición parrillera peruana con adobo anticuchero de antaño",
        "en": "Peru's premier skewer tradition marinated in classic aji panca recipe",
        "fr": "Le grand classique péruvien mariné au piment panca traditionnel",
        "it": "La più celebre tradizione peruviana marinata con ricetta creola d'epoca"
      },
      "isGrill": true,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Anticucho de Corazón",
            "en": "Beef Heart Anticuchos",
            "fr": "Anticuchos de Cœur de Bœuf",
            "it": "Anticucho di Cuore di Manzo"
          },
          "desc": {
            "es": "Corazón de res macerado en ají panca, vinagre, comino y orégano con papas doradas y choclo.",
            "en": "Beef heart marinated in ají panca, vinegar and cumin served with golden potatoes and corn.",
            "fr": "Cœur de bœuf mariné au piment panca, vinaigre et cumin avec pommes dorées et maïs.",
            "it": "Cuore di manzo marinato in ají panca, aceto e cumino con patate dorate e mais."
          },
          "price": "32.00",
          "badge": "⭐ Tradición",
          "weight": "300 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Anticucho de Res",
            "en": "Beef Steak Anticuchos",
            "fr": "Anticuchos de Bœuf",
            "it": "Anticucho di Manzo"
          },
          "desc": {
            "es": "Lomo de res aderezado en ají panca tradicional, ajo y especias con papas doradas y choclo.",
            "en": "Beef loin marinated in traditional ají panca rub with golden potatoes and Andean corn.",
            "fr": "Faux-filet mariné au piment panca et épices avec pommes dorées et maïs.",
            "it": "Controfiletto marinato con ají panca e spezie servito con patate dorate e mais."
          },
          "price": "36.00",
          "badge": "",
          "weight": "300 gramos",
          "hasCooking": true,
          "img": "https://images.unsplash.com/photo-1558030006-450675393462?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Anticucho de Pollo",
            "en": "Chicken Anticuchos",
            "fr": "Anticuchos de Poulet",
            "it": "Anticucho di Pollo"
          },
          "desc": {
            "es": "Pechuga de pollo en salsa anticuchera de la casa, asada a la brasa con papas y choclo.",
            "en": "Chicken breast glazed in house anticuchera marinade with golden potatoes and corn.",
            "fr": "Blanc de poulet sauce anticuchera maison, pommes dorées et maïs andin.",
            "it": "Petto di pollo in salsa anticuchera della casa con patate dorate e mais."
          },
          "price": "28.00",
          "badge": "",
          "weight": "300 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Anticucho Mix",
            "en": "Mixed Anticuchos Combo",
            "fr": "Duo Mixte d'Anticuchos",
            "it": "Anticucho Misto"
          },
          "desc": {
            "es": "2 carnes a elección (corazón, res o pollo) a las brasas, ají rocoto, choclo con queso y papas.",
            "en": "Choose 2 meats (beef heart, beef or chicken) with rocoto chili sauce, corn and potatoes.",
            "fr": "2 viandes au choix (cœur, bœuf ou poulet), sauce rocoto, maïs au fromage et pommes.",
            "it": "2 carni a scelta (cuore, manzo o pollo), salsa rocoto, mais con formaggio e patate."
          },
          "price": "36.00",
          "badge": "🔥 Dúo Criollo",
          "weight": "2 carnes a elegir",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Milanesas Argentinas",
        "en": "Argentine Milanesas",
        "fr": "Milanesas Argentines",
        "it": "Cotolette Milanesas Argentine"
      },
      "sub": {
        "es": "Empanizado artesanal dorado, crocante y cubiertas generosas de queso fundido",
        "en": "Hand-breaded golden cutlets crowned with rich melted cheeses and toppings",
        "fr": "Escalopes panées artisanales, croustillantes et généreusement gratinées",
        "it": "Impanatura artigianale dorata e generose coperture di formaggi fusi"
      },
      "isGrill": false,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Milanesa Clásica",
            "en": "Classic Argentine Milanesa",
            "fr": "Milanesa Classique",
            "it": "Milanesa Classica"
          },
          "desc": {
            "es": "Carne apanada, papas fritas y ensalada.",
            "en": "Breaded beef cutlet, French fries and salad.",
            "fr": "Viande panée, frites et salade.",
            "it": "Carne impanata, patatine fritte e insalata."
          },
          "price": "32.00",
          "badge": "🇦🇷 Clásica",
          "weight": "350 - 400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Milanesa Napolitana",
            "en": "Napolitana Milanesa",
            "fr": "Milanesa Napolitaine",
            "it": "Milanesa Napoletana"
          },
          "desc": {
            "es": "Carne apanada, salsa roja, queso, tomate, orégano, papas fritas y ensalada.",
            "en": "Breaded beef cutlet, red tomato sauce, cheese, tomato, oregano, fries and salad.",
            "fr": "Viande panée, sauce rouge, fromage, tomate, origan, frites et salade.",
            "it": "Carne impanata, salsa rossa, formaggio, pomodoro, origano, patatine fritte e insalata."
          },
          "price": "38.00",
          "badge": "⭐ La Más Pedida",
          "weight": "350 - 400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Milanesa Fugazzeta",
            "en": "Fugazzeta Onion & Cheese Milanesa",
            "fr": "Milanaise Oignons & Fromage",
            "it": "Cotoletta alla Fugazzeta"
          },
          "desc": {
            "es": "Carne apanada, queso, cebolla caramelizada, papas fritas y ensalada.",
            "en": "Breaded beef cutlet, cheese, caramelized onion, French fries and salad.",
            "fr": "Viande panée, fromage, oignon caramélisé, frites et salade.",
            "it": "Carne impanata, formaggio, cipolla caramellata, patatine fritte e insalata."
          },
          "price": "38.00",
          "badge": "🧅 Con Mucho Queso",
          "weight": "350 - 400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Milanesa Americana",
            "en": "American BBQ & Bacon Milanesa",
            "fr": "Milanesa Américaine",
            "it": "Cotoletta Americana"
          },
          "desc": {
            "es": "Carne apanada, queso cheddar, tocino crocante, cebolla china, papas fritas y ensalada.",
            "en": "Breaded beef cutlet, cheddar cheese, crispy bacon, scallions, fries and salad.",
            "fr": "Viande panée, cheddar, bacon croustillant, ciboulette, frites et salade.",
            "it": "Carne impanata, cheddar, bacon croccante, erba cipollina, patatine e insalata."
          },
          "price": "44.00",
          "badge": "🥓 Bacon & Cheddar",
          "weight": "350 - 400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Milanesa Arúgula y Serrana",
            "en": "Arugula & Serrano Ham Milanesa",
            "fr": "Milanesa Roquette & Jambon Serrano",
            "it": "Milanesa Rucola e Prosciutto Serrano"
          },
          "desc": {
            "es": "Carne apanada, queso, arúgula, jamón serrano, tomate confitado, papas fritas y ensalada.",
            "en": "Breaded beef cutlet, cheese, arugula, Serrano ham, confit tomato, fries and salad.",
            "fr": "Viande panée, fromage, roquette, jambon serrano, tomate confite, frites et salade.",
            "it": "Carne impanata, formaggio, rucola, prosciutto crudo, pomodori confit, patatine e insalata."
          },
          "price": "48.00",
          "badge": "🥬 Gourmet",
          "weight": "350 - 400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Milanesa a los 4 Quesos",
            "en": "Four Cheese Melt Milanesa",
            "fr": "Milanesa aux 4 Fromages",
            "it": "Milanesa ai 4 Formaggi"
          },
          "desc": {
            "es": "Carne apanada, queso mozzarella, queso cheddar, queso azul, queso parmesano, aceituna negra, papas fritas y ensalada.",
            "en": "Breaded beef cutlet, mozzarella, cheddar, blue cheese, parmesan, black olives, fries and salad.",
            "fr": "Viande panée, mozzarella, cheddar, fromage bleu, parmesan, olives noires, frites et salade.",
            "it": "Carne impanata, mozzarella, cheddar, gorgonzola, parmigiano, olive nere, patatine e insalata."
          },
          "price": "48.00",
          "badge": "🧀 4 Quesos",
          "weight": "350 - 400 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Burgers La Provincial y el Che",
        "en": "La Provincial & El Che Burgers",
        "fr": "Burgers Maison La Provincial & El Che",
        "it": "Burgers La Provincial e El Che"
      },
      "sub": {
        "es": "Blend parrillero artesanal de 140g servido en pan artesanal de papa con papas fritas",
        "en": "House 140g artisanal beef blend in fluffy potato brioche with golden fries",
        "fr": "Steak haché de bœuf 140g fait maison dans un pain brioché à la pomme de terre avec frites",
        "it": "Blend artigianale di carne da 140g in morbido pane di patate con patatine fritte"
      },
      "isGrill": false,
      "customMode": "grill",
      "items": [
        {
          "name": {
            "es": "Burger Clásica",
            "en": "Classic Burger",
            "fr": "Burger Classique",
            "it": "Burger Classica"
          },
          "desc": {
            "es": "Blend 140g a la parrilla, queso, lechuga, tomate, salsa ranch, pan de papa y papas fritas.",
            "en": "140g grilled beef patty, cheese, lettuce, tomato, ranch sauce, potato bun and fries.",
            "fr": "Steak grillé 140g, fromage, laitue, tomate, sauce ranch, pain pomme de terre et frites.",
            "it": "Hamburger 140g alla griglia, formaggio, lattuga, pomodoro, salsa ranch, pane e patatine."
          },
          "price": "20.00",
          "badge": "⭐ Clásica",
          "weight": "Blend 140g",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Burger Hawaiana",
            "en": "Hawaiian BBQ Burger",
            "fr": "Burger Hawaïen",
            "it": "Hamburger Hawaiano"
          },
          "desc": {
            "es": "Blend 140g a la parrilla, jamón inglés, piña glaseada a las brasas, salsa BBQ, pan de papa y papas fritas.",
            "en": "140g grilled beef, seared ham, flame-glazed pineapple, BBQ sauce, potato bun and fries.",
            "fr": "Steak 140g, jambon, ananas caramélisé au grill, sauce BBQ, pain brioché et frites.",
            "it": "Hamburger 140g, prosciutto, ananas alla brace, salsa BBQ, pane di patate e patatine."
          },
          "price": "23.00",
          "badge": "🍍 Tropical BBQ",
          "weight": "Blend 140g",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Burger Americana",
            "en": "American Bacon & Pickles Burger",
            "fr": "Burger Américain Bacon & Pickles",
            "it": "Hamburger Americano"
          },
          "desc": {
            "es": "Blend 140g, queso edam, tocino ahumado crocante, cebolla caramelizada, pepinillos, BBQ y papas fritas.",
            "en": "140g patty, Edam cheese, crisp smoked bacon, caramelized onion, pickles, BBQ and fries.",
            "fr": "Steak 140g, edam fondant, bacon fumé, oignons confits, pickles, BBQ et frites.",
            "it": "Hamburger 140g, edam, bacon affumicato croccante, cipolle caramellate, cetriolini, BBQ e patatine."
          },
          "price": "25.00",
          "badge": "🥓 Bacon Crunch",
          "weight": "Blend 140g",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Burger La Puneña",
            "en": "La Puneña Highland Burger",
            "fr": "Burger La Puneña Maison",
            "it": "Hamburger La Puneña"
          },
          "desc": {
            "es": "Blend 140g, huevo frito, queso cheddar, jamón inglés, lechuga, tomate, salsa golf y papas fritas.",
            "en": "140g patty, fried egg, cheddar cheese, ham, lettuce, tomato, golf sauce and fries.",
            "fr": "Steak 140g, œuf au plat, cheddar, jambon, laitue, tomate, sauce golf et frites.",
            "it": "Hamburger 140g, uovo fritto, cheddar, prosciutto, lattuga, pomodoro, salsa golf e patatine."
          },
          "price": "28.00",
          "badge": "🇵🇪 Identidad Local",
          "weight": "Blend 140g",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Burger La Argenta",
            "en": "La Argenta Gaucho Burger",
            "fr": "Burger La Argenta au Chorizo",
            "it": "Hamburger La Argenta"
          },
          "desc": {
            "es": "Blend 140g, chorizo criollo a la brasa, queso edam, huevo frito, lechuga, chimichurri y papas fritas.",
            "en": "140g patty, grilled Argentine chorizo, Edam cheese, egg, lettuce, chimichurri and fries.",
            "fr": "Steak 140g, chorizo argentin grillé, edam, œuf, laitue, chimichurri et frites.",
            "it": "Hamburger 140g, chorizo argentino alla brace, edam, uovo, lattuga, chimichurri e patatine."
          },
          "price": "30.00",
          "badge": "🇦🇷 Chimichurri & Chorizo",
          "weight": "Blend 140g",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Pastas Artesanales",
        "en": "Artisan Pastas",
        "fr": "Pâtes Artisanales",
        "it": "Pasta Artigianale"
      },
      "sub": {
        "es": "Pastas frescas hechas en casa con salsa a elección",
        "en": "House-made fresh pasta with your choice of sauce",
        "fr": "Pâtes fraîches maison avec sauce au choix",
        "it": "Pasta fresca fatta in casa con sugo a scelta"
      },
      "hidden": true,
      "isPastaSection": true,
      "customMode": "pasta",
      "items": [
        {
          "name": {
            "es": "Ravioles",
            "en": "Alpaca Ravioli",
            "fr": "Raviolis d’Alpaga",
            "it": "Ravioli di Alpaca"
          },
          "desc": {
            "es": "Relleno de alpaca, pimiento asado, nueces y queso.",
            "en": "Stuffed with alpaca, roasted bell pepper, walnuts and cheese.",
            "fr": "Farcis à l’alpaga, poivron rôti, noix et fromage.",
            "it": "Ripieni di alpaca, peperone arrostito, noci e formaggio."
          },
          "price": "42.00",
          "badge": "🦙 Relleno Andino",
          "weight": "340 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=800&h=540&fit=crop&auto=format",
          "hasSauce": true
        },
        {
          "name": {
            "es": "Sorrentinos",
            "en": "Malbec Ossobuco Sorrentinos",
            "fr": "Sorrentinos d’Ossobuco",
            "it": "Sorrentinos di Ossobuco"
          },
          "desc": {
            "es": "Rellenos de osobuco braseado al Malbec y queso.",
            "en": "Stuffed with Malbec-braised ossobuco beef and cheese.",
            "fr": "Farcis d’ossobuco braisé au Malbec et fromage.",
            "it": "Ripieni di ossobuco brasato al Malbec e formaggio."
          },
          "price": "46.00",
          "badge": "🍷 Braseado al Malbec",
          "weight": "360 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=540&fit=crop&auto=format",
          "hasSauce": true
        },
        {
          "name": {
            "es": "Agnolotti",
            "en": "Pesto & Mushroom Agnolotti",
            "fr": "Agnolotti Pesto & Champignons",
            "it": "Agnolotti Pesto e Funghi"
          },
          "desc": {
            "es": "Relleno de pesto, hongos y queso.",
            "en": "Stuffed with fresh basil pesto, mushrooms and cheese.",
            "fr": "Farcis au pesto, champignons et fromage.",
            "it": "Ripieni di pesto, funghi e formaggio."
          },
          "price": "40.00",
          "badge": "🌿 Artesanal",
          "weight": "340 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&h=540&fit=crop&auto=format",
          "hasSauce": true
        },
        {
          "name": {
            "es": "Fettuccine Negro",
            "en": "Black Squid-Ink Fettuccine",
            "fr": "Fettuccine Noir à l’Encre",
            "it": "Fettuccine Neri al Nero di Seppia"
          },
          "desc": {
            "es": "Masa artesanal bañada en tinta de calamar, textura al dente con mantequilla de hierbas frescas y aceite de oliva.",
            "en": "Artisan pasta infused with squid ink, al dente texture finished with fresh herb butter and olive oil.",
            "fr": "Pâtes artisanales à l’encre de seiche al dente, beurre aux herbes et huile d’olive.",
            "it": "Pasta artigianale al nero di seppia al dente con burro alle erbe e olio d’oliva."
          },
          "price": "44.00",
          "badge": "🖤 Tinta de Calamar",
          "weight": "350 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&h=540&fit=crop&auto=format",
          "hasSauce": true
        },
        {
          "name": {
            "es": "Lasaña de Carne",
            "en": "Classic Meat Lasagna",
            "fr": "Lasagne à la Viande",
            "it": "Lasagna di Carne"
          },
          "desc": {
            "es": "Láminas de pasta artesanal y carne braseada con terminación en salsa fileto, crema y gratín de queso.",
            "en": "Fresh pasta layers and braised beef finished with filetto tomato sauce, cream and cheese gratin.",
            "fr": "Couches de pâtes fraîches et bœuf braisé, sauce filetto, crème et fromage gratiné.",
            "it": "Sfoglie di pasta fresca e carne brasata con salsa filetto, panna e formaggio gratinato."
          },
          "price": "45.00",
          "badge": "🔥 Gratinada",
          "weight": "420 gramos",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Bebidas con Alcohol & Vinos",
        "en": "Alcoholic Drinks & Wines",
        "fr": "Boissons Alcoolisées & Vins",
        "it": "Bevande Alcoliche & Vini"
      },
      "sub": {
        "es": "Tragos clásicos, cervezas heladas y vinos de la casa",
        "en": "Classic cocktails, ice-cold beers and house wine selection",
        "fr": "Cocktails classiques, bières glacées et vins maison",
        "it": "Cocktail tradizionali, birre ghiacciate e vini della casa"
      },
      "isDrinks": true,
      "isAlcoholDrinks": true,
      "customMode": "none",
      "items": [
        {
          "name": {
            "es": "Fernet con Coca",
            "en": "Classic Fernet Branca & Cola",
            "fr": "Fernet Branca & Cola",
            "it": "Fernet con Coca-Cola"
          },
          "desc": {
            "es": "Fernet Branca con Coca-Cola helada en vaso de 450 ml con abundante hielo.",
            "en": "Chilled Fernet Branca mixed with Coca-Cola in a 450ml tall glass over plenty of ice.",
            "fr": "Fernet Branca frais et Coca-Cola sur glaçons en grand verre de 450 ml.",
            "it": "Fernet Branca con Coca-Cola ghiacciata in bicchiere da 450 ml con ghiaccio."
          },
          "price": "25.00",
          "badge": "🇦🇷 El Clásico Porteño",
          "weight": "Vaso 450 ml",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Cerveza Quilmes",
            "en": "Quilmes Beer (Can)",
            "fr": "Bière Quilmes (Canette)",
            "it": "Birra Quilmes (Lattina)"
          },
          "desc": {
            "es": "Cerveza lager clásica argentina bien fría en lata de 330 ml.",
            "en": "Classic Argentine golden lager served ice-cold in a 330ml can.",
            "fr": "Bière lager classique argentine bien fraîche en canette 330 ml.",
            "it": "Classica birra lager argentina ghiacciata in lattina da 330 ml."
          },
          "price": "20.00",
          "badge": "🍺 Helada",
          "weight": "Lata 330 ml",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Cerveza Pilsen",
            "en": "Pilsen Callao Beer",
            "fr": "Bière Pilsen Callao",
            "it": "Birra Pilsen Callao"
          },
          "desc": {
            "es": "Cerveza rubia peruana tradicional bien helada. Disponible en 630 ml (unidad, media caja x6, caja x12) y 305 ml (unidad).",
            "en": "Classic Peruvian golden lager served ice-cold. Available in 630ml (single, 6-pack, 12-pack box) & 305ml (single).",
            "fr": "Bière blonde péruvienne traditionnelle bien fraîche (305 ml, 630 ml unité, pack x6 ou caisse x12).",
            "it": "Classica birra chiara peruviana ghiacciata (305 ml, 630 ml singola, mezza cassa x6 o cassa x12)."
          },
          "price": "12.00",
          "badge": "🍺 Clásica",
          "weight": "630 ml (Unidad)",
          "hasCooking": false,
          "hasSizes": true,
          "sizes": [
            {
              "label": "630 ml (Unidad)",
              "price": "12.00",
              "priceDisplay": "S/ 12.00",
              "weight": "630 ml · Unidad"
            },
            {
              "label": "630 ml (Media caja x6)",
              "price": "70.00",
              "priceDisplay": "S/ 70.00",
              "weight": "630 ml · Media caja x6"
            },
            {
              "label": "630 ml (Caja x12)",
              "price": "120.00",
              "priceDisplay": "S/ 120.00",
              "weight": "630 ml · Caja x12"
            },
            {
              "label": "305 ml (Unidad)",
              "price": "7.00",
              "priceDisplay": "S/ 7.00",
              "weight": "305 ml · Unidad"
            }
          ],
          "img": "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Cerveza Cusqueña",
            "en": "Cusqueña Premium Beer",
            "fr": "Bière Cusqueña Premium",
            "it": "Birra Cusqueña Premium"
          },
          "desc": {
            "es": "Cerveza peruana 100% malta de cebada en variedades Trigo o Dorada (310 ml) bien fría.",
            "en": "100% pure malt Peruvian premium beer in Wheat (Trigo) or Golden (Dorada) 310ml bottles served ice-cold.",
            "fr": "Bière péruvienne pur malt en variétés Blé (Trigo) ou Dorée (Dorada) 310 ml servie bien fraîche.",
            "it": "Birra peruviana puro malto nelle varietà Trigo o Dorada (310 ml) servita ghiacciata."
          },
          "price": "8.00",
          "badge": "🍺 Peruana",
          "weight": "310 ml (Trigo o Dorada)",
          "hasCooking": false,
          "hasSizes": true,
          "sizes": [
            {
              "label": "Trigo 310 ml",
              "price": "8.00",
              "priceDisplay": "S/ 8.00",
              "weight": "310 ml · Trigo"
            },
            {
              "label": "Dorada 310 ml",
              "price": "8.00",
              "priceDisplay": "S/ 8.00",
              "weight": "310 ml · Dorada"
            }
          ],
          "img": "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Sangría Argentina",
            "en": "Argentine Wine Sangria",
            "fr": "Sangria Argentine Maison",
            "it": "Sangria Argentina Tradizionale"
          },
          "desc": {
            "es": "Vino tinto macerado con naranja, manzana, durazno, canela, licor artesanal y hielo en jarra de litro.",
            "en": "Red wine steeped with orange, apple, peach, cinnamon, artisan liquor and ice (1L pitcher).",
            "fr": "Vin rouge macéré aux agrumes, pomme, pêche, cannelle et glaçons (Pichet 1L).",
            "it": "Vino rosso macerato con arancia, mela, pesca, cannella e ghiaccio (Caraffa 1L)."
          },
          "price": "25.00",
          "badge": "🍷 Vinos · Jarra 1 Litro",
          "weight": "Jarra 1 Litro",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1560508180-03f285f67ded?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Bebidas Refrescantes (Sin Alcohol)",
        "en": "Refreshing Non-Alcoholic Drinks",
        "fr": "Boissons Sans Alcool",
        "it": "Bevande Analcoliche & Succhi"
      },
      "sub": {
        "es": "Gaseosas heladas, jugos naturales en jarra de litro, chicha morada y limonadas",
        "en": "Chilled sodas, 1-liter fresh fruit juice pitchers, chicha morada and lemonades",
        "fr": "Sodas glacés, pichets de jus naturels 1L, chicha morada et citronnades",
        "it": "Bibite gassate, succhi freschi in caraffa da 1 litro, chicha morada e limonate"
      },
      "isDrinks": true,
      "isAlcoholFree": true,
      "customMode": "none",
      "items": [
        {
          "name": {
            "es": "Inca Kola",
            "en": "Inca Kola Soda",
            "fr": "Soda Inca Kola",
            "it": "Bibita Inca Kola"
          },
          "desc": {
            "es": "Gaseosa dorada peruana bien helada con hielo y rodaja de limón. Presentaciones: Personal 296 ml, 600 ml, 1 Litro, 1 Litro y medio y 2 Litros.",
            "en": "Ice-cold Peruvian golden soda served chilled with ice and fresh lime. Sizes: Personal 296ml, 600ml, 1 Liter, 1.5 Liters & 2 Liters.",
            "fr": "Soda péruvien doré bien frais servi avec glaçons et citron vert. Formats : 296 ml, 600 ml, 1 L, 1,5 L et 2 L.",
            "it": "Storica bibita dorata peruviana ghiacciata con ghiaccio e lime. Formati: 296 ml, 600 ml, 1 L, 1,5 L e 2 L."
          },
          "price": "4.00",
          "badge": "🥤 Gaseosa",
          "weight": "Personal 296 ml",
          "hasCooking": false,
          "hasSizes": true,
          "sizes": [
            {
              "label": "Personal 296 ml",
              "price": "4.00",
              "priceDisplay": "S/ 4.00",
              "weight": "296 ml"
            },
            {
              "label": "600 ml",
              "price": "6.00",
              "priceDisplay": "S/ 6.00",
              "weight": "600 ml"
            },
            {
              "label": "1 Litro",
              "price": "9.00",
              "priceDisplay": "S/ 9.00",
              "weight": "1 Litro"
            },
            {
              "label": "1 Litro y medio",
              "price": "0.00",
              "priceDisplay": "",
              "weight": "1.5 Litros",
              "priceTbd": true
            },
            {
              "label": "2 Litros",
              "price": "0.00",
              "priceDisplay": "",
              "weight": "2 Litros",
              "priceTbd": true
            }
          ],
          "img": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Coca-Cola",
            "en": "Coca-Cola",
            "fr": "Coca-Cola",
            "it": "Coca-Cola"
          },
          "desc": {
            "es": "Coca-Cola original o sin azúcar bien helada con hielo y rodaja de limón. Presentaciones: Personal 296 ml, 600 ml, 1 Litro, 1 Litro y medio y 2 Litros.",
            "en": "Ice-cold Coca-Cola (original or zero sugar) served with ice and lime slice. Sizes: Personal 296ml, 600ml, 1 Liter, 1.5 Liters & 2 Liters.",
            "fr": "Coca-Cola glacé (original ou zéro) servi avec glaçons et rondelle de citron. Formats : 296 ml, 600 ml, 1 L, 1,5 L et 2 L.",
            "it": "Coca-Cola ghiacciata (classica o zero) con ghiaccio e limone. Formati: 296 ml, 600 ml, 1 L, 1,5 L e 2 L."
          },
          "price": "4.00",
          "badge": "🥤 Gaseosa",
          "weight": "Personal 296 ml",
          "hasCooking": false,
          "hasSizes": true,
          "sizes": [
            {
              "label": "Personal 296 ml",
              "price": "4.00",
              "priceDisplay": "S/ 4.00",
              "weight": "296 ml"
            },
            {
              "label": "600 ml",
              "price": "6.00",
              "priceDisplay": "S/ 6.00",
              "weight": "600 ml"
            },
            {
              "label": "1 Litro",
              "price": "9.00",
              "priceDisplay": "S/ 9.00",
              "weight": "1 Litro"
            },
            {
              "label": "1 Litro y medio",
              "price": "0.00",
              "priceDisplay": "",
              "weight": "1.5 Litros",
              "priceTbd": true
            },
            {
              "label": "2 Litros",
              "price": "0.00",
              "priceDisplay": "",
              "weight": "2 Litros",
              "priceTbd": true
            }
          ],
          "img": "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Fanta",
            "en": "Fanta Orange",
            "fr": "Fanta Orange",
            "it": "Fanta Aranciata"
          },
          "desc": {
            "es": "Gaseosa sabor naranja bien helada, refrescante y burbujeante. Presentaciones: Personales, Litro, 2 Litros, 2 Litros y medio y 3 Litros.",
            "en": "Chilled sparkling orange Fanta soda served with plenty of ice. Sizes: Personal, 1 Liter, 2 Liters, 2.5 Liters & 3 Liters.",
            "fr": "Soda Fanta à l’orange bien glacé servi sur glaçons. Formats : Individuel, 1 Litre, 2 Litres, 2,5 Litres et 3 Litres.",
            "it": "Fanta all’arancia ben ghiacciata e frizzante. Formati: Personale, 1 Litro, 2 Litri, 2,5 Litri e 3 Litri."
          },
          "price": "0.00",
          "priceTbd": true,
          "badge": "🥤 Gaseosa",
          "weight": "Personales · Litro · 2L · 2.5L · 3L",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Jugo de Piña",
            "en": "Fresh Golden Pineapple Juice",
            "fr": "Jus d'Ananas Frais",
            "it": "Succo Fresco d'Ananas"
          },
          "desc": {
            "es": "Jugo natural recién licuado de piña golden madura en jarra de litro.",
            "en": "Freshly blended ripe golden pineapple juice served in a 1-liter pitcher.",
            "fr": "Jus frais d’ananas doré mixé à la minute servi en pichet d’un litre.",
            "it": "Succo fresco di ananas dorato frullato al momento in caraffa da 1 litro."
          },
          "price": "15.00",
          "badge": "🍍 Jarra 1 Litro",
          "weight": "Jarra 1 Litro",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Jugo de Fresa",
            "en": "Fresh Strawberry Juice",
            "fr": "Jus de Fraise Frais",
            "it": "Succo Fresco di Fragola"
          },
          "desc": {
            "es": "Fresas frescas seleccionadas licuadas al instante en jarra de litro.",
            "en": "Fresh selected strawberries blended to order served in a 1-liter pitcher.",
            "fr": "Fraises fraîches mixées à la minute servies en pichet d’un litre.",
            "it": "Fragole fresche frullate al momento servite in caraffa da 1 litro."
          },
          "price": "17.00",
          "badge": "🍓 Jarra 1 Litro",
          "weight": "Jarra 1 Litro",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Jugo de Maracuyá",
            "en": "Passion Fruit Juice",
            "fr": "Jus de Maracuja",
            "it": "Succo di Maracuja (Frutto della Passione)"
          },
          "desc": {
            "es": "Pulpa pura de maracuyá fresca batida al momento, cítrica y refrescante en jarra de litro.",
            "en": "Fresh passion fruit pulp served cold with tropical tang in a 1-liter pitcher.",
            "fr": "Pulpe fraîche de fruit de la passion servie bien fraîche en pichet d’un litre.",
            "it": "Polpa fresca di frutto della passione servita ben fredda in caraffa da 1 litro."
          },
          "price": "15.00",
          "badge": "✨ Jarra 1 Litro",
          "weight": "Jarra 1 Litro",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Chicha Morada de la Casa",
            "en": "Traditional Purple Corn Chicha",
            "fr": "Chicha Morada Traditionnelle",
            "it": "Chicha Morada Tradizionale"
          },
          "desc": {
            "es": "Maíz morado hervido con piña, membrillo, canela, clavo de olor y limón fresco.",
            "en": "Andean purple corn boiled with pineapple, quince, cinnamon, clove and fresh lime.",
            "fr": "Maïs violet bouilli à l’ananas, coing, cannelle, clou de girofle et citron.",
            "it": "Mais viola bollito con ananas, mela cotogna, cannella, chiodi di garofano e limone."
          },
          "price": "13.00",
          "badge": "🇵🇪 Receta Criolla",
          "weight": "Jarra 1 Litro",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Limonada Clásica",
            "en": "Classic Fresh Lemonade",
            "fr": "Citronnade Classique",
            "it": "Limonata Classica"
          },
          "desc": {
            "es": "Zumo de limón sutil recién exprimido en su punto justo de frescura y dulzor con abundante hielo.",
            "en": "Freshly squeezed lime lemonade balanced with ice and refreshing citrus aroma.",
            "fr": "Jus de citron vert fraîchement pressé, équilibré et servi sur glaçons.",
            "it": "Succo di limone fresco spremuto al momento servito ghiacciato."
          },
          "price": "12.00",
          "badge": "🍋 Refrescante",
          "weight": "Jarra 1 Litro",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Limonada de Fresa",
            "en": "Strawberry Basil Lemonade",
            "fr": "Limonade aux Fraises",
            "it": "Limonata alla Fragola"
          },
          "desc": {
            "es": "Zumo de limón recién exprimido, fresas frescas, hojas de menta y hielo.",
            "en": "Fresh-squeezed lime juice, fresh strawberries, mint leaves and ice.",
            "fr": "Jus de citron vert, fraises fraîches, menthe et glace pilée.",
            "it": "Succo di limone fresco, fragole, foglie di menta e ghiaccio."
          },
          "price": "12.00",
          "badge": "🍓 Frutal Refrescante",
          "weight": "Vaso 400ml / Jarra",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Limonada de Arándanos",
            "en": "Blueberry Mint Lemonade",
            "fr": "Limonade aux Myrtilles",
            "it": "Limonata ai Mirtilli Andini"
          },
          "desc": {
            "es": "Limonada artesanal batida con reducción de arándanos andinos, limón y hielo frappé.",
            "en": "Craft lemonade shaken with Andean blueberry reduction, lime and crushed ice.",
            "fr": "Limonade artisanale aux myrtilles andines, citron et glace pilée.",
            "it": "Limonata artigianale con mirtilli andini, limone e ghiaccio tritato."
          },
          "price": "14.00",
          "badge": "🫐 Antioxidante",
          "weight": "Vaso 400ml / Jarra",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1556881286-fc6915169721?w=800&h=540&fit=crop&auto=format"
        }
      ]
    },
    {
      "title": {
        "es": "Infusiones",
        "en": "Hot Infusions & Teas",
        "fr": "Infusions & Thés Chauds",
        "it": "Infusi & Tisane Calde"
      },
      "sub": {
        "es": "Infusiones calientes naturales de hierbas y frutas seleccionadas",
        "en": "Freshly steeped natural herbal and fruit hot infusions",
        "fr": "Infusions chaudes d’herbes et de fruits sélectionnés",
        "it": "Infusi caldi naturali di erbe e frutta selezionate"
      },
      "isDrinks": true,
      "isAlcoholFree": true,
      "customMode": "none",
      "items": [
        {
          "name": {
            "es": "Hierba Luisa",
            "en": "Lemon Verbena Infusion",
            "fr": "Infusion de Verveine Citronnelle",
            "it": "Infuso di Erba Luisa"
          },
          "desc": {
            "es": "Infusión caliente natural de hierba luisa aromática, suave y digestiva.",
            "en": "Soothing aromatic hot lemon verbena herbal infusion.",
            "fr": "Infusion chaude aromatique et digestive à la verveine citronnelle.",
            "it": "Infuso caldo aromatico e digestivo all’erba luisa."
          },
          "price": "5.00",
          "badge": "🌿 Herbal",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Mora",
            "en": "Blackberry Infusion",
            "fr": "Infusion aux Mûres",
            "it": "Infuso alle More"
          },
          "desc": {
            "es": "Infusión frutal caliente de mora silvestre, de notas dulces y aroma intenso.",
            "en": "Warm wild blackberry fruit infusion with sweet notes and rich aroma.",
            "fr": "Infusion fruitée chaude à la mûre sauvage, douce et parfumée.",
            "it": "Infuso caldo fruttato alle more selvatiche dal profumo intenso."
          },
          "price": "5.00",
          "badge": "🫐 Frutal",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Té Canela y Clavo",
            "en": "Cinnamon & Clove Tea",
            "fr": "Thé Cannelle & Clou de Girofle",
            "it": "Tè Cannella e Chiodi di Garofano"
          },
          "desc": {
            "es": "Té caliente aromático infusionado con rama de canela y clavo de olor.",
            "en": "Spiced hot tea steeped with warm cinnamon stick and aromatic clove.",
            "fr": "Thé chaud parfumé infusé au bâton de cannelle et clou de girofle.",
            "it": "Tè caldo speziato infuso con stecca di cannella e chiodi di garofano."
          },
          "price": "5.00",
          "badge": "🫖 Especiado",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Naranja",
            "en": "Warm Orange Infusion",
            "fr": "Infusion à l’Orange",
            "it": "Infuso all’Arancia"
          },
          "desc": {
            "es": "Infusión cítrica caliente de naranja, reconfortante y ligeramente dulce.",
            "en": "Comforting citrus hot orange infusion with gentle natural sweetness.",
            "fr": "Infusion chaude aux agrumes d’orange, réconfortante et douce.",
            "it": "Infuso caldo agrumato all’arancia, confortevole e delicato."
          },
          "price": "5.00",
          "badge": "🍊 Cítrica",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Maracumango",
            "en": "Passion Fruit & Mango Infusion",
            "fr": "Infusion Passion & Mangue",
            "it": "Infuso Maracuja e Mango"
          },
          "desc": {
            "es": "Infusión tropical caliente con fusión equilibrada de maracuyá y mango.",
            "en": "Warm tropical blend balancing tangy passion fruit and sweet mango.",
            "fr": "Infusion tropicale chaude mêlant fruit de la passion et mangue.",
            "it": "Infuso tropicale caldo con equilibrata fusione di maracuja e mango."
          },
          "price": "5.00",
          "badge": "🥭 Tropical",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Frutos del Bosque",
            "en": "Wild Berries Infusion",
            "fr": "Infusion Fruits des Bois",
            "it": "Infuso ai Frutti di Bosco"
          },
          "desc": {
            "es": "Infusión aromática de frutos rojos seleccionados con sabor frutal vibrante.",
            "en": "Vibrant aromatic hot infusion crafted with selected wild red berries.",
            "fr": "Infusion aromatique chaude aux baies et fruits rouges des bois.",
            "it": "Infuso caldo aromatico ai frutti di bosco selezionati."
          },
          "price": "5.00",
          "badge": "🍓 Frutos Rojos",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Piña",
            "en": "Golden Pineapple Infusion",
            "fr": "Infusion à l’Ananas",
            "it": "Infuso all’Ananas"
          },
          "desc": {
            "es": "Infusión caliente de piña dorada, aromática, ligera y digestiva.",
            "en": "Light and soothing hot golden pineapple infusion with crisp aroma.",
            "fr": "Infusion chaude d’ananas doré, légère, parfumée et digestive.",
            "it": "Infuso caldo all’ananas dorato, leggero e digestivo."
          },
          "price": "5.00",
          "badge": "🍍 Digestiva",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=800&h=540&fit=crop&auto=format"
        },
        {
          "name": {
            "es": "Durazno",
            "en": "Peach Infusion",
            "fr": "Infusion à la Pêche",
            "it": "Infuso alla Pesca"
          },
          "desc": {
            "es": "Infusión frutal caliente de durazno, delicada, dulce y perfumada.",
            "en": "Delicate and fragrant warm peach fruit infusion.",
            "fr": "Infusion chaude fruitée à la pêche, douce et délicate.",
            "it": "Infuso caldo fruttato alla pesca, delicato e profumato."
          },
          "price": "5.00",
          "badge": "🍑 Aromática",
          "weight": "Taza",
          "hasCooking": false,
          "img": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=540&fit=crop&auto=format"
        }
      ]
    }
  ]
};

// ════════════════════════════════════
//  CONFIGURACIÓN Y MULTILINGÜE COMPLETO
// ════════════════════════════════════
const WHATSAPP_PHONE = "51960400760";

const COOK_HINTS = {
  "blue": {
    "es": "45–49°C · Sellado rápido exterior, centro rojo vivo",
    "en": "45–49°C · Quick sear crust, deep ruby-red center",
    "fr": "45–49°C · Saisie rapide, cœur rouge vif cru",
    "it": "45–49°C · Crosta rosolata, cuore rosso vivo"
  },
  "jugoso": {
    "es": "52–54°C · Centro rojo tibio, muy jugoso",
    "en": "52–54°C · Warm ruby-red center, very juicy",
    "fr": "52–54°C · Cœur rouge tiède, très juteux",
    "it": "52–54°C · Cuore rosso tiepido, molto succoso"
  },
  "medio": {
    "es": "57–60°C · Centro rosado intenso y tierno",
    "en": "57–60°C · Warm rosy-pink tender center",
    "fr": "57–60°C · Cœur rosé tendre et juteux",
    "it": "57–60°C · Cuore rosato intenso e tenero"
  },
  "tresC": {
    "es": "63–68°C · Centro rosado suave y firme",
    "en": "63–68°C · Soft pale-pink firm center",
    "fr": "63–68°C · Rosé clair, cuisson ferme",
    "it": "63–68°C · Rosa tenue e consistenza soda"
  },
  "bien": {
    "es": "71°C+ · Dorado firme, cocción completa",
    "en": "71°C+ · Firm golden sear, cooked through",
    "fr": "71°C+ · Cuit à cœur et bien doré",
    "it": "71°C+ · Ben cotto, dorato e uniforme"
  }
};

const UI = {
  es: {
    summary: "🔥 DONDE EL FUEGO SE CONVIERTE EN SABOR · LA PROVINCIAL",
    quickBar: "SELECCIONA O DESPLIEGA CADA SECCIÓN:",
    openAll: "➕ Abrir todas",
    closeAll: "➖ Cerrar todas",
    dishCount: "platos",
    soles: "soles",
    zoomHint: "🔍 Ver en detalle",
    cookLabel: "¿Cómo lo prefieres?",
    sizeLabel: "Elige el tamaño",
    addBtn: "➕ Agregar",
    addedToast: "Agregado ✓",
    cartTitle: "🛒 Tu pedido",
    cartEmpty: "Tu pedido está vacío. Toca \"➕ Agregar\" en cualquier plato para armar tu pre-orden.",
    cartTotal: "Total",
    cartSend: "💬 Pedir por WhatsApp",
    cartClear: "🗑️ Vaciar pedido",
    cartInHouseHint: "🍽️ Carta principal de mesa. Muestra esta selección a tu mozo al ordenar.",
    viewCartBtn: "🛒 Ver pedido",
    favSectionTitle: "❤️ Mis favoritos",
    favSectionSub: "Lo que te gustó (guardado en este dispositivo)",
    favClearBtn: "Limpiar favoritos",
    upsellTitle: "Ya tienes tu corte. ¿Quieres completar el plato?",
    modalWeight: "Peso / Porción",
    modalIngredients: "Ingredientes destacados",
    modalAllergens: "Alérgenos",
    modalPairing: "Maridaje recomendado",
    footerMaps: "🗺️ Cómo llegar",
    footerCall: "📞 Llamar",
    footerWA: "💬 WhatsApp",
    waGreeting: "Hola, quisiera realizar el siguiente pedido:",
    navOrderTitle: "HAZ TU PEDIDO EN LÍNEA",
    navCarta: "Carta",
    navPromos: "Promociones",
    navVisitTitle: "VISÍTANOS",
    navLocation: "Ubicación",
    navReserve: "Solicitar reservación",
    navContactTitle: "CONTÁCTANOS",
    promosModalTitle: "🔥 Promociones & Favoritos de la Casa",
    resModalTitle: "📅 Solicitar reservación",
    resName: "Tu nombre",
    resPhone: "Teléfono / WhatsApp",
    resPeople: "Personas",
    resDate: "Fecha",
    resTime: "Hora",
    resObs: "Observación (opcional)",
    resSendWA: "💬 Enviar solicitud de reserva",
    resWaMsg: (n, ph, p, d, t, obs) => `Hola La Provincial, envío una nueva solicitud de reserva:\n• Nombre: ${n}${ph ? '\n• Teléfono: ' + ph : ''}\n• Personas: ${p}\n• Fecha: ${d}\n• Hora: ${t}${obs ? '\n• Observación: ' + obs : ''}`,
    searchPlaceholder: "Buscar corte, plato o ingrediente...",
    filters: {"all":"🍽️ Todos","grill":"🥩 Con término","value":"💰 Mejor precio","drinks":"🍷 Bebidas"},
    noResults: "No encontramos platos con ese filtro o búsqueda.",
    resetFilters: "🔄 Ver toda la carta",
    orderModes: {"mesa":"🍽️ En Mesa","llevar":"🛍️ Para Llevar","delivery":"🛵 Delivery"},
    refPlaceholders: {"mesa":"N° de mesa o tu nombre","llevar":"Tu nombre y hora de recojo","delivery":"Tu dirección en Puno y referencia"},
    notePlaceholder: "Notas (ej. sin cebolla, chimichurri aparte)",
    waModeLabel: "Modalidad",
    waRefLabel: "Referencia",
    waNoteLabel: "Notas",
    waTableLabel: "MESA",
    recommendedTitle: "⭐ Recomendados de la Casa",
    recommendedSub: "Nuestros cortes y platos destacados para ti",
    soldOutBadge: "❌ Agotado temporalmente",
    soldOutBtn: "Agotado",
    customizeTitle: "Personaliza tu plato",
    sideLabel: "Elige acompañamiento",
    extrasLabel: "Extras opcionales",
    confirmAddBtn: "➕ Agregar al pedido",
    minOrderWarn: (min, missing) => `Pedido mínimo: S/ ${min.toFixed(2)}. Agrega S/ ${missing.toFixed(2)} más para enviar por WhatsApp.`,
    tableDetected: (tbl) => `🪑 Mesa ${tbl}`,
    flagLabels: {"recommended":"⭐ Recomendado","bestSeller":"🔥 Más vendido","isNew":"🆕 Nuevo","promo":"🏷️ Promoción"},
    sauceLabel: "Elige tu salsa (solo pastas)",
    sauceBoxTitle: "🥣 SALSAS DISPONIBLES PARA PASTAS",
    priceTbdLabel: "Precio por confirmar",
    priceTbdBtn: "⏳ Por confirmar",
    proviInformaBtn: "🔥 La Provi Informa · Términos de la Carne ↗",
    backToCartaBtn: "← Volver a la Carta",
    proviBackCta: "🥩 Volver a la Carta y elegir mi corte",
    proviInfoKicker: "LA PROVI INFORMA",
    proviInfoTitle: "🔥 Conoce los Términos de la Carne",
    proviInfoSub: "Toca para ver nuestra guía visual de cocción · 5 Términos",
    proviInfoPosterTitle: "CONOCE LOS TÉRMINOS DE COCCIÓN DE LA CARNE",
    proviInfoQuestion: "¿Cuál término prefieres?",
    proviInfoBadge: "5 Términos",
    proviTermsDesc: {
      blue: "Sellada por fuera y cruda por dentro. Muy suave y blanda.",
      jugoso: "Sellada por fuera y ligeramente cocida por dentro.",
      medio: "Un punto en el cual la carne no pierde jugo ni suavidad.",
      tresC: "El centro se observa más cocido y las orillas doradas.",
      bien: "El interior se observa completamente cocido y dorado firme."
    }
  },
  en: {
    summary: "🔥 WHERE FIRE TURNS INTO FLAVOR · LA PROVINCIAL",
    quickBar: "SELECT OR EXPAND EACH SECTION:",
    openAll: "➕ Open all",
    closeAll: "➖ Close all",
    dishCount: "dishes",
    soles: "soles",
    zoomHint: "🔍 View details",
    cookLabel: "How would you like it?",
    sizeLabel: "Choose your size",
    addBtn: "➕ Add",
    addedToast: "Added ✓",
    cartTitle: "🛒 Your order",
    cartEmpty: "Your order is empty. Tap \"➕ Add\" on any dish to build your pre-order.",
    cartTotal: "Total",
    cartSend: "💬 Order via WhatsApp",
    cartClear: "🗑️ Clear order",
    cartInHouseHint: "🍽️ Main dine-in menu. Show this selection to your server when ordering.",
    viewCartBtn: "🛒 View order",
    favSectionTitle: "❤️ My favorites",
    favSectionSub: "Dishes you liked (saved on this device)",
    favClearBtn: "Clear favorites",
    upsellTitle: "You have your cut. Want to complete the meal?",
    modalWeight: "Weight / Portion",
    modalIngredients: "Key ingredients",
    modalAllergens: "Allergens",
    modalPairing: "Recommended pairing",
    footerMaps: "🗺️ Directions",
    footerCall: "📞 Call",
    footerWA: "💬 WhatsApp",
    waGreeting: "Hello, I would like to place the following order:",
    navOrderTitle: "ORDER ONLINE",
    navCarta: "Menu",
    navPromos: "Promotions",
    navVisitTitle: "VISIT US",
    navLocation: "Location",
    navReserve: "Request reservation",
    navContactTitle: "CONTACT US",
    promosModalTitle: "🔥 House Promotions & Specials",
    resModalTitle: "📅 Request a Reservation",
    resName: "Your name",
    resPhone: "Phone / WhatsApp",
    resPeople: "Guests",
    resDate: "Date",
    resTime: "Time",
    resObs: "Notes (optional)",
    resSendWA: "💬 Send reservation request",
    resWaMsg: (n, ph, p, d, t, obs) => `Hello La Provincial, I am sending a reservation request:\n• Name: ${n}${ph ? '\n• Phone: ' + ph : ''}\n• Guests: ${p}\n• Date: ${d}\n• Time: ${t}${obs ? '\n• Notes: ' + obs : ''}`,
    searchPlaceholder: "Search cut, dish or ingredient...",
    filters: {"all":"🍽️ All","grill":"🥩 Choose doneness","value":"💰 Best value","drinks":"🍷 Drinks"},
    noResults: "No dishes match your search or filter.",
    resetFilters: "🔄 Show full menu",
    orderModes: {"mesa":"🍽️ Dine-in","llevar":"🛍️ Takeout","delivery":"🛵 Delivery"},
    refPlaceholders: {"mesa":"Table # or your name","llevar":"Your name & pickup time","delivery":"Delivery address & reference"},
    notePlaceholder: "Notes (e.g. no onions, extra chimichurri)",
    waModeLabel: "Order type",
    waRefLabel: "Details",
    waNoteLabel: "Notes",
    waTableLabel: "TABLE",
    recommendedTitle: "⭐ House Recommendations",
    recommendedSub: "Our top grill picks and customer favorites",
    soldOutBadge: "❌ Temporarily sold out",
    soldOutBtn: "Sold out",
    customizeTitle: "Customize your dish",
    sideLabel: "Choose a side",
    extrasLabel: "Optional extras",
    confirmAddBtn: "➕ Add to order",
    minOrderWarn: (min, missing) => `Minimum order: S/ ${min.toFixed(2)}. Add S/ ${missing.toFixed(2)} more to send via WhatsApp.`,
    tableDetected: (tbl) => `🪑 Table ${tbl}`,
    flagLabels: {"recommended":"⭐ Chef Choice","bestSeller":"🔥 Best Seller","isNew":"🆕 New","promo":"🏷️ Promo"},
    sauceLabel: "Choose your pasta sauce",
    sauceBoxTitle: "🥣 AVAILABLE PASTA SAUCES",
    priceTbdLabel: "Price to be confirmed",
    priceTbdBtn: "⏳ Price TBD",
    proviInformaBtn: "🔥 La Provi Informs · Steak Doneness ↗",
    backToCartaBtn: "← Back to Menu",
    proviBackCta: "🥩 Back to Menu & Choose Your Cut",
    proviInfoKicker: "LA PROVI INFORMS",
    proviInfoTitle: "🔥 Know Your Steak Doneness",
    proviInfoSub: "Tap to view our visual charcoal grilling guide · 5 Levels",
    proviInfoPosterTitle: "KNOW YOUR STEAK DONENESS LEVELS",
    proviInfoQuestion: "Which doneness do you prefer?",
    proviInfoBadge: "5 Levels",
    proviTermsDesc: {
      blue: "Quick sear outside, raw deep ruby-red center. Ultra soft.",
      jugoso: "Seared outside and lightly cooked within, very juicy.",
      medio: "Sweet spot where the steak keeps all its juice and tenderness.",
      tresC: "Light rosy-brown center with thoroughly cooked edges.",
      bien: "Cooked completely through with a firm golden-brown interior."
    }
  },
  fr: {
    summary: "🔥 OÙ LE FEU DEVIENT SAVEUR · LA PROVINCIAL",
    quickBar: "SÉLECTIONNEZ OU DÉPLIEZ CHAQUE SECTION :",
    openAll: "➕ Tout ouvrir",
    closeAll: "➖ Tout fermer",
    dishCount: "plats",
    soles: "soles",
    zoomHint: "🔍 Voir en détail",
    cookLabel: "Comment le souhaitez-vous ?",
    sizeLabel: "Choisissez la taille",
    addBtn: "➕ Ajouter",
    addedToast: "Ajouté ✓",
    cartTitle: "🛒 Votre commande",
    cartEmpty: "Votre commande est vide. Appuyez sur \"➕ Ajouter\" pour préparer votre pré-commande.",
    cartTotal: "Total",
    cartSend: "💬 Commander via WhatsApp",
    cartClear: "🗑️ Vider la commande",
    cartInHouseHint: "🍽️ Carte principale sur place. Montrez cette sélection à votre serveur.",
    viewCartBtn: "🛒 Voir la commande",
    favSectionTitle: "❤️ Mes favoris",
    favSectionSub: "Vos coups de cœur (enregistrés sur cet appareil)",
    favClearBtn: "Effacer les favoris",
    upsellTitle: "Vous avez votre coupe. Compléter le repas ?",
    modalWeight: "Poids / Portion",
    modalIngredients: "Ingrédients clés",
    modalAllergens: "Allergènes",
    modalPairing: "Accord recommandé",
    footerMaps: "🗺️ Itinéraire",
    footerCall: "📞 Appeler",
    footerWA: "💬 WhatsApp",
    waGreeting: "Bonjour, je voudrais passer la commande suivante :",
    navOrderTitle: "COMMANDEZ EN LIGNE",
    navCarta: "Carte",
    navPromos: "Promotions",
    navVisitTitle: "VISITEZ-NOUS",
    navLocation: "Emplacement",
    navReserve: "Demander une réservation",
    navContactTitle: "CONTACTEZ-NOUS",
    promosModalTitle: "🔥 Promotions & Coups de Cœur",
    resModalTitle: "📅 Demander une réservation",
    resName: "Votre nom",
    resPhone: "Téléphone / WhatsApp",
    resPeople: "Personnes",
    resDate: "Date",
    resTime: "Heure",
    resObs: "Remarques (optionnel)",
    resSendWA: "💬 Envoyer la demande",
    resWaMsg: (n, ph, p, d, t, obs) => `Bonjour La Provincial, voici ma demande de réservation :\n• Nom : ${n}${ph ? '\n• Téléphone : ' + ph : ''}\n• Personnes : ${p}\n• Date : ${d}\n• Heure : ${t}${obs ? '\n• Remarques : ' + obs : ''}`,
    searchPlaceholder: "Rechercher une coupe, plat ou ingrédient...",
    filters: {"all":"🍽️ Tous","grill":"🥩 Cuisson au choix","value":"💰 Meilleur prix","drinks":"🍷 Boissons"},
    noResults: "Aucun plat ne correspond à votre recherche.",
    resetFilters: "🔄 Voir toute la carte",
    orderModes: {"mesa":"🍽️ Sur place","llevar":"🛍️ À emporter","delivery":"🛵 Livraison"},
    refPlaceholders: {"mesa":"N° de table ou votre nom","llevar":"Votre nom et heure de retrait","delivery":"Adresse de livraison"},
    notePlaceholder: "Notes (ex. sans oignon, chimichurri en plus)",
    waModeLabel: "Mode",
    waRefLabel: "Détails",
    waNoteLabel: "Notes",
    waTableLabel: "TABLE",
    recommendedTitle: "⭐ Recommandés de la Maison",
    recommendedSub: "Nos meilleures pièces grillées et coups de cœur",
    soldOutBadge: "❌ Épuisé temporairement",
    soldOutBtn: "Épuisé",
    customizeTitle: "Personnalisez votre plat",
    sideLabel: "Accompagnement",
    extrasLabel: "Suppléments",
    confirmAddBtn: "➕ Ajouter à la commande",
    minOrderWarn: (min, missing) => `Commande minimum : S/ ${min.toFixed(2)}. Ajoutez S/ ${missing.toFixed(2)} pour envoyer via WhatsApp.`,
    tableDetected: (tbl) => `🪑 Table ${tbl}`,
    flagLabels: {"recommended":"⭐ Recommandé","bestSeller":"🔥 Best-seller","isNew":"🆕 Nouveau","promo":"🏷️ Promo"},
    sauceLabel: "Choisissez votre sauce",
    sauceBoxTitle: "🥣 SAUCES DISPONIBLES POUR PÂTES",
    priceTbdLabel: "Prix à confirmer",
    priceTbdBtn: "⏳ À confirmer",
    proviInformaBtn: "🔥 La Provi Informe · Cuissons de la Viande ↗",
    backToCartaBtn: "← Retour à la Carte",
    proviBackCta: "🥩 Retour à la Carte & choisir ma coupe",
    proviInfoKicker: "LA PROVI INFORME",
    proviInfoTitle: "🔥 Connaître les Cuissons de la Viande",
    proviInfoSub: "Touchez pour voir notre guide visuel de cuisson · 5 Niveaux",
    proviInfoPosterTitle: "CONNAÎTRE LES CUISSONS DE LA VIANDE",
    proviInfoQuestion: "Quelle cuisson préférez-vous ?",
    proviInfoBadge: "5 Cuissons",
    proviTermsDesc: {
      blue: "Saisie à l'extérieur, crue au centre. Très tendre et souple.",
      jugoso: "Saisie à l'extérieur et légèrement cuite au cœur, très juteuse.",
      medio: "Le point parfait sans perdre ni jus ni tendreté.",
      tresC: "Centre légèrement rosé-brun et bords bien cuits.",
      bien: "Cuit à cœur avec une texture ferme et dorée."
    }
  },
  it: {
    summary: "🔥 DOVE IL FUOCO DIVENTA SAPORE · LA PROVINCIAL",
    quickBar: "SELEZIONA O ESPANDI OGNI SEZIONE:",
    openAll: "➕ Apri tutto",
    closeAll: "➖ Chiudi tutto",
    dishCount: "piatti",
    soles: "soles",
    zoomHint: "🔍 Vedi dettagli",
    cookLabel: "Come lo preferisci?",
    sizeLabel: "Scegli la dimensione",
    addBtn: "➕ Aggiungi",
    addedToast: "Aggiunto ✓",
    cartTitle: "🛒 Il tuo ordine",
    cartEmpty: "Il tuo ordine è vuoto. Tocca \"➕ Aggiungi\" per preparare il tuo pre-ordine.",
    cartTotal: "Totale",
    cartSend: "💬 Ordina su WhatsApp",
    cartClear: "🗑️ Svuota ordine",
    cartInHouseHint: "🍽️ Menu principale al tavolo. Mostra questa selezione al tuo cameriere.",
    viewCartBtn: "🛒 Vedi ordine",
    favSectionTitle: "❤️ I miei preferiti",
    favSectionSub: "I piatti che ti sono piaciuti (salvati qui)",
    favClearBtn: "Cancella preferiti",
    upsellTitle: "Hai scelto il taglio. Vuoi completare il piatto?",
    modalWeight: "Peso / Porzione",
    modalIngredients: "Ingredienti principali",
    modalAllergens: "Allergeni",
    modalPairing: "Abbinamento consigliato",
    footerMaps: "🗺️ Come arrivare",
    footerCall: "📞 Chiama",
    footerWA: "💬 WhatsApp",
    waGreeting: "Ciao, vorrei effettuare il seguente ordine:",
    navOrderTitle: "ORDINA ONLINE",
    navCarta: "Menu",
    navPromos: "Promozioni",
    navVisitTitle: "VISITACI",
    navLocation: "Posizione",
    navReserve: "Richiedi prenotazione",
    navContactTitle: "CONTATTACI",
    promosModalTitle: "🔥 Promozioni & Specialità",
    resModalTitle: "📅 Richiedi prenotazione",
    resName: "Il tuo nome",
    resPhone: "Telefono / WhatsApp",
    resPeople: "Persone",
    resDate: "Data",
    resTime: "Ora",
    resObs: "Note (opzionale)",
    resSendWA: "💬 Invia richiesta di prenotazione",
    resWaMsg: (n, ph, p, d, t, obs) => `Ciao La Provincial, invio una richiesta di prenotazione:\n• Nome: ${n}${ph ? '\n• Telefono: ' + ph : ''}\n• Persone: ${p}\n• Data: ${d}\n• Ora: ${t}${obs ? '\n• Note: ' + obs : ''}`,
    searchPlaceholder: "Cerca taglio, piatto o ingrediente...",
    filters: {"all":"🍽️ Tutti","grill":"🥩 Con cottura","value":"💰 Miglior prezzo","drinks":"🍷 Bevande"},
    noResults: "Nessun piatto corrisponde alla ricerca.",
    resetFilters: "🔄 Mostra tutto il menu",
    orderModes: {"mesa":"🍽️ Al Tavolo","llevar":"🛍️ Asporto","delivery":"🛵 Consegna"},
    refPlaceholders: {"mesa":"N° tavolo o il tuo nome","llevar":"Nome e ora di ritiro","delivery":"Indirizzo di consegna"},
    notePlaceholder: "Note (es. senza cipolla, chimichurri extra)",
    waModeLabel: "Modalità",
    waRefLabel: "Dettagli",
    waNoteLabel: "Note",
    waTableLabel: "TAVOLO",
    recommendedTitle: "⭐ Consigliati della Casa",
    recommendedSub: "I tagli speciali e i piatti più apprezzati",
    soldOutBadge: "❌ Esaurito temporaneamente",
    soldOutBtn: "Esaurito",
    customizeTitle: "Personalizza il piatto",
    sideLabel: "Scegli il contorno",
    extrasLabel: "Extra opzionali",
    confirmAddBtn: "➕ Aggiungi all'ordine",
    minOrderWarn: (min, missing) => `Ordine minimo: S/ ${min.toFixed(2)}. Aggiungi S/ ${missing.toFixed(2)} per inviare su WhatsApp.`,
    tableDetected: (tbl) => `🪑 Tavolo ${tbl}`,
    flagLabels: {"recommended":"⭐ Consigliato","bestSeller":"🔥 Più venduto","isNew":"🆕 Nuovo","promo":"🏷️ Promo"},
    sauceLabel: "Scegli il sugo per la pasta",
    sauceBoxTitle: "🥣 SUGHI DISPONIBILI PER LA PASTA",
    priceTbdLabel: "Prezzo da confermare",
    priceTbdBtn: "⏳ In arrivo",
    proviInformaBtn: "🔥 La Provi Informa · Punti di Cottura ↗",
    backToCartaBtn: "← Torna al Menu",
    proviBackCta: "🥩 Torna al Menu e scegli il taglio",
    proviInfoKicker: "LA PROVI INFORMA",
    proviInfoTitle: "🔥 Conosci i Punti di Cottura",
    proviInfoSub: "Tocca per vedere la guida visiva alla brace · 5 Cotture",
    proviInfoPosterTitle: "CONOSCI I PUNTI DI COTTURA DELLA CARNE",
    proviInfoQuestion: "Quale cottura preferisci?",
    proviInfoBadge: "5 Cotture",
    proviTermsDesc: {
      blue: "Scottata fuori e cruda al centro. Tenerissima e morbida.",
      jugoso: "Scottata fuori e leggermente cotta all'interno, succosa.",
      medio: "Punto perfetto senza perdere succosità né tenerezza.",
      tresC: "Centro leggermente rosato-bruno e bordi ben cotti.",
      bien: "Cotta completamente con interno sodo e dorato."
    }
  }
};

const PASTA_SAUCES = [
  {
    "id": "hongos",
    "icon": "🍄",
    "name": {
      "es": "Salsa de Hongos",
      "en": "Mushroom Sauce",
      "fr": "Sauce aux Champignons",
      "it": "Salsa ai Funghi"
    },
    "desc": {
      "es": "Champiñones, base de crema, hongo de pino con reducción de Oporto.",
      "en": "Button mushrooms, cream base, porcini mushroom with Port wine reduction.",
      "fr": "Champignons de Paris, base crème, cèpes avec réduction de Porto.",
      "it": "Champignon, base panna, funghi porcini con riduzione al Porto."
    }
  },
  {
    "id": "mar",
    "icon": "🦐",
    "name": {
      "es": "Salsa de Mar",
      "en": "Seafood Prawn Sauce",
      "fr": "Sauce de la Mer",
      "it": "Salsa di Mare"
    },
    "desc": {
      "es": "Base de crema y mixtura de langostinos.",
      "en": "Cream base with tiger prawn mix.",
      "fr": "Base crème et mélange de gambas.",
      "it": "Base panna con mix di gamberoni."
    }
  },
  {
    "id": "carbonara",
    "icon": "🥓",
    "name": {
      "es": "Carbonara",
      "en": "Carbonara",
      "fr": "Carbonara",
      "it": "Carbonara"
    },
    "desc": {
      "es": "Base de mantequilla y panceta, yema de huevo y queso parmesano.",
      "en": "Butter and crispy pancetta base, egg yolk and parmesan cheese.",
      "fr": "Base beurre et pancetta, jaune d’œuf et parmesan.",
      "it": "Base burro e pancetta, tuorlo d’uovo e parmigiano."
    }
  },
  {
    "id": "queso",
    "icon": "🧀",
    "name": {
      "es": "Salsa de Queso",
      "en": "Four Cheese Sauce",
      "fr": "Sauce aux 4 Fromages",
      "it": "Salsa ai 4 Formaggi"
    },
    "desc": {
      "es": "Base de crema, queso mozzarella, queso azul, queso parmesano y queso edam.",
      "en": "Cream base, mozzarella, blue cheese, parmesan and Edam cheese.",
      "fr": "Base crème, mozzarella, fromage bleu, parmesan et edam.",
      "it": "Base panna, mozzarella, gorgonzola, parmigiano ed edam."
    }
  }
];

const SMART_BADGES = {
  "Empanada de Carne": {
    "cls": "badge-rapido",
    "es": "⚡ Sale rápido",
    "en": "⚡ Quick serve",
    "fr": "⚡ Service rapide",
    "it": "⚡ Veloce"
  },
  "Empanada de Cebolla y Queso": {
    "cls": "badge-veg",
    "es": "🧀 Clásica",
    "en": "🧀 Classic",
    "fr": "🧀 Classique",
    "it": "🧀 Classica"
  },
  "Empanada de Matambre": {
    "cls": "",
    "es": "🇦🇷 Argentina",
    "en": "🇦🇷 Argentine",
    "fr": "🇦🇷 Argentine",
    "it": "🇦🇷 Argentina"
  },
  "Provoleta Argentina": {
    "cls": "badge-compartir",
    "es": "🥂 Ideal para acompañar",
    "en": "🥂 Great starter",
    "fr": "🥂 À partager",
    "it": "🥂 Ideale per iniziare"
  },
  "Carpaccio de Alpaca": {
    "cls": "badge-nuevo",
    "es": "🆕 Especial Andino",
    "en": "🆕 Andean Special",
    "fr": "🆕 Spécial Andin",
    "it": "🆕 Speciale Andino"
  },
  "Morcilla y Chorizo": {
    "cls": "badge-compartir",
    "es": "👨‍👩‍👧 Ideal para compartir",
    "en": "👨‍👩‍👧 Great to share",
    "fr": "👨‍👩‍👧 À partager",
    "it": "👨‍👩‍👧 Per condividere"
  },
  "Tuétanos": {
    "cls": "badge-rey",
    "es": "🏆 Gourmet",
    "en": "🏆 Gourmet",
    "fr": "🏆 Gourmet",
    "it": "🏆 Gourmet"
  },
  "Champiñones": {
    "cls": "badge-veg",
    "es": "🌱 Vegetariano",
    "en": "🌱 Vegetarian",
    "fr": "🌱 Végétarien",
    "it": "🌱 Vegetariano"
  },
  "Achuras": {
    "cls": "",
    "es": "🔥 Tradición",
    "en": "🔥 Tradition",
    "fr": "🔥 Tradition",
    "it": "🔥 Tradizione"
  },
  "Matambre a la Pizza": {
    "cls": "badge-compartir",
    "es": "🍕 Ideal para compartir",
    "en": "🍕 Great to share",
    "fr": "🍕 À partager",
    "it": "🍕 Per condividere"
  },
  "Lasaña de Cordero": {
    "cls": "badge-rey",
    "es": "👑 Especial del Che",
    "en": "👑 El Che Special",
    "fr": "👑 Spécial El Che",
    "it": "👑 Specialità El Che"
  },
  "Cappelletti Negros": {
    "cls": "badge-rey",
    "es": "✨ Mar & Tierra",
    "en": "✨ Surf & Turf",
    "fr": "✨ Terre & Mer",
    "it": "✨ Mare e Monti"
  },
  "Fettuccine de Beterraga": {
    "cls": "badge-salud",
    "es": "🦙 Fusión Andina",
    "en": "🦙 Andean Fusion",
    "fr": "🦙 Fusion Andine",
    "it": "🦙 Fusione Andina"
  },
  "Raviolón": {
    "cls": "badge-rey",
    "es": "🍷 Obra del Che",
    "en": "🍷 El Che Signature",
    "fr": "🍷 Signature El Che",
    "it": "🍷 Firma di El Che"
  },
  "Lomo / Lomo Fino": {
    "cls": "badge-rey",
    "es": "✨ Premium",
    "en": "✨ Premium",
    "fr": "✨ Premium",
    "it": "✨ Premium"
  },
  "Bife Chorizo": {
    "cls": "",
    "es": "🔥 Más vendido",
    "en": "🔥 Best seller",
    "fr": "🔥 Best-seller",
    "it": "🔥 Più venduto"
  },
  "T-Bone": {
    "cls": "badge-compartir",
    "es": "👨‍👩‍👧 Ideal para compartir",
    "en": "👨‍👩‍👧 Great to share",
    "fr": "👨‍👩‍👧 À partager",
    "it": "👨‍👩‍👧 Per condividere"
  },
  "Tomahawk": {
    "cls": "badge-rey",
    "es": "👑 El Rey",
    "en": "👑 The King",
    "fr": "👑 Le Roi",
    "it": "👑 Il Re"
  },
  "Entraña": {
    "cls": "",
    "es": "🔥 Más vendido",
    "en": "🔥 Best seller",
    "fr": "🔥 Best-seller",
    "it": "🔥 Più venduto"
  },
  "Picaña": {
    "cls": "badge-nuevo",
    "es": "🆕 Nuevo corte",
    "en": "🆕 New cut",
    "fr": "🆕 Nouveau",
    "it": "🆕 Nuovo taglio"
  },
  "Matambre de Cerdo": {
    "cls": "",
    "es": "🔥 Favorito",
    "en": "🔥 Favorite",
    "fr": "🔥 Favori",
    "it": "🔥 Preferito"
  },
  "Bondiola": {
    "cls": "",
    "es": "❤️ Recomendado",
    "en": "❤️ Recommended",
    "fr": "❤️ Recommandé",
    "it": "❤️ Consigliato"
  },
  "Ribs a la BBQ": {
    "cls": "badge-nuevo",
    "es": "🆕 Nuevo",
    "en": "🆕 New",
    "fr": "🆕 Nouveau",
    "it": "🆕 Nuovo"
  },
  "Lomo de Cerdo": {
    "cls": "badge-precio",
    "es": "💰 Mejor precio",
    "en": "💰 Best value",
    "fr": "💰 Meilleur prix",
    "it": "💰 Miglior prezzo"
  },
  "Chuletas Tomahawk de Cordero": {
    "cls": "badge-rey",
    "es": "👑 Especial",
    "en": "👑 Special",
    "fr": "👑 Spécial",
    "it": "👑 Speciale"
  },
  "Costillar de Cordero": {
    "cls": "badge-compartir",
    "es": "👨‍👩‍👧 Ideal para compartir",
    "en": "👨‍👩‍👧 Great to share",
    "fr": "👨‍👩‍👧 À partager",
    "it": "👨‍👩‍👧 Per condividere"
  },
  "Lomo de Alpaca": {
    "cls": "badge-salud",
    "es": "✨ Especial Andino",
    "en": "✨ Andean Special",
    "fr": "✨ Spécial Andin",
    "it": "✨ Speciale Andino"
  },
  "Pollo a la Parrilla (Pechuga)": {
    "cls": "badge-precio",
    "es": "💰 Mejor precio",
    "en": "💰 Best value",
    "fr": "💰 Meilleur prix",
    "it": "💰 Miglior prezzo"
  },
  "Roullete de Pollo": {
    "cls": "badge-nuevo",
    "es": "🧀 Relleno a la brasa",
    "en": "🧀 Stuffed Roast",
    "fr": "🧀 Farci au grill",
    "it": "🧀 Ripieno alla brace"
  },
  "Pierna de Pollo": {
    "cls": "badge-nuevo",
    "es": "🆕 Nuevo",
    "en": "🆕 New",
    "fr": "🆕 Nouveau",
    "it": "🆕 Nuovo"
  },
  "Trucha a la Parrilla": {
    "cls": "badge-salud",
    "es": "🐟 Fresco",
    "en": "🐟 Fresh",
    "fr": "🐟 Frais",
    "it": "🐟 Fresco"
  },
  "Trucha Rellena a la Parrilla": {
    "cls": "badge-rey",
    "es": "✨ Especialidad",
    "en": "✨ House Specialty",
    "fr": "✨ Spécialité",
    "it": "✨ Specialità"
  },
  "Pulpo a la Parrilla": {
    "cls": "badge-picante",
    "es": "🌶️ Picante suave",
    "en": "🌶️ Mildly spicy",
    "fr": "🌶️ Légèrement épicé",
    "it": "🌶️ Leggermente piccante"
  },
  "Pulpo al Ajillo a la Parrilla": {
    "cls": "",
    "es": "🧄 Al Ajillo",
    "en": "🧄 Garlic Olive Oil",
    "fr": "🧄 À l’ail",
    "it": "🧄 All’aglio"
  },
  "Mix de Brochetas": {
    "cls": "badge-compartir",
    "es": "👨‍👩‍👧 Ideal para compartir",
    "en": "👨‍👩‍👧 Great to share",
    "fr": "👨‍👩‍👧 À partager",
    "it": "👨‍👩‍👧 Per condividere"
  },
  "Anticucho de Corazón": {
    "cls": "",
    "es": "🔥 Más vendido",
    "en": "🔥 Best seller",
    "fr": "🔥 Best-seller",
    "it": "🔥 Più venduto"
  },
  "Anticucho de Pollo": {
    "cls": "badge-precio",
    "es": "💰 Mejor precio",
    "en": "💰 Best value",
    "fr": "💰 Meilleur prix",
    "it": "💰 Miglior prezzo"
  },
  "Anticucho Mix": {
    "cls": "badge-picante",
    "es": "🌶️ Con ají rocoto",
    "en": "🌶️ With rocoto",
    "fr": "🌶️ Avec rocoto",
    "it": "🌶️ Con rocoto"
  },
  "Milanesa Napolitana": {
    "cls": "",
    "es": "🔥 Más vendido",
    "en": "🔥 Best seller",
    "fr": "🔥 Best-seller",
    "it": "🔥 Più venduto"
  },
  "Milanesa Arúgula y Serrana": {
    "cls": "badge-nuevo",
    "es": "🆕 Gourmet",
    "en": "🆕 Gourmet",
    "fr": "🆕 Gourmet",
    "it": "🆕 Gourmet"
  },
  "Milanesa a los 4 Quesos": {
    "cls": "badge-nuevo",
    "es": "🧀 4 Quesos",
    "en": "🧀 4 Cheeses",
    "fr": "🧀 4 Fromages",
    "it": "🧀 4 Formaggi"
  },
  "Burger Clásica": {
    "cls": "badge-rapido",
    "es": "⚡ Sale rápido",
    "en": "⚡ Quick serve",
    "fr": "⚡ Service rapide",
    "it": "⚡ Veloce"
  },
  "Burger La Puneña": {
    "cls": "",
    "es": "❤️ Recomendado",
    "en": "❤️ Recommended",
    "fr": "❤️ Recommandé",
    "it": "❤️ Consigliato"
  },
  "Burger La Argenta": {
    "cls": "badge-picante",
    "es": "🌶️ Chimichurri",
    "en": "🌶️ Chimichurri",
    "fr": "🌶️ Chimichurri",
    "it": "🌶️ Chimichurri"
  },
  "Ravioles": {
    "cls": "badge-salud",
    "es": "🍝 Pasta Artesanal",
    "en": "🍝 Artisan Pasta",
    "fr": "🍝 Pâtes Fraîches",
    "it": "🍝 Pasta Fresca"
  },
  "Sorrentinos": {
    "cls": "badge-rey",
    "es": "🍷 Al Malbec",
    "en": "🍷 Malbec Braised",
    "fr": "🍷 Braisés Malbec",
    "it": "🍷 Al Malbec"
  },
  "Agnolotti": {
    "cls": "badge-veg",
    "es": "🌿 Pesto & Hongos",
    "en": "🌿 Pesto & Mushrooms",
    "fr": "🌿 Pesto & Champignons",
    "it": "🌿 Pesto e Funghi"
  },
  "Fettuccine Negro": {
    "cls": "badge-nuevo",
    "es": "🖤 Tinta de Calamar",
    "en": "🖤 Squid Ink",
    "fr": "🖤 Encre de Seiche",
    "it": "🖤 Nero di Seppia"
  },
  "Lasaña de Carne": {
    "cls": "",
    "es": "🔥 Gratinada",
    "en": "🔥 Baked Cheese",
    "fr": "🔥 Gratinée",
    "it": "🔥 Gratinata"
  }
};

const PAIRINGS = {
  "Lomo / Lomo Fino": {
    "wine": {
      "es": "Cabernet Sauvignon / Malbec",
      "en": "Cabernet Sauvignon / Malbec",
      "fr": "Cabernet Sauvignon / Malbec",
      "it": "Cabernet Sauvignon / Malbec"
    },
    "side": {
      "es": "Papas rústicas",
      "en": "Rustic potatoes",
      "fr": "Pommes rustiques",
      "it": "Patate rustiche"
    }
  },
  "Bife Chorizo": {
    "wine": {
      "es": "Fernet con Coca / Sangría Argentina",
      "en": "Fernet & Cola / Argentine Sangria",
      "fr": "Fernet & Cola / Sangria",
      "it": "Fernet & Cola / Sangria"
    },
    "side": {
      "es": "Provoleta & papas",
      "en": "Provoleta & potatoes",
      "fr": "Provoleta & pommes",
      "it": "Provoleta e patate"
    }
  },
  "T-Bone": {
    "wine": {
      "es": "Malbec de Mendoza",
      "en": "Mendoza Malbec",
      "fr": "Malbec de Mendoza",
      "it": "Malbec di Mendoza"
    },
    "side": {
      "es": "Papas rústicas",
      "en": "Rustic potatoes",
      "fr": "Pommes rustiques",
      "it": "Patate rustiche"
    }
  },
  "Tomahawk": {
    "wine": {
      "es": "Malbec Valle de Uco",
      "en": "Uco Valley Malbec",
      "fr": "Malbec Vallée d’Uco",
      "it": "Malbec Valle di Uco"
    },
    "side": {
      "es": "Provoleta & ensalada",
      "en": "Provoleta & salad",
      "fr": "Provoleta & salade",
      "it": "Provoleta e insalata"
    }
  },
  "Entraña": {
    "wine": {
      "es": "Malbec",
      "en": "Malbec",
      "fr": "Malbec",
      "it": "Malbec"
    },
    "side": {
      "es": "Ensalada fresca",
      "en": "Fresh salad",
      "fr": "Salade fraîche",
      "it": "Insalata fresca"
    }
  },
  "Vacío": {
    "wine": {
      "es": "Malbec o Fernet",
      "en": "Malbec or Fernet",
      "fr": "Malbec ou Fernet",
      "it": "Malbec o Fernet"
    },
    "side": {
      "es": "Provoleta",
      "en": "Provoleta",
      "fr": "Provoleta",
      "it": "Provoleta"
    }
  },
  "Provoleta": {
    "wine": {
      "es": "Malbec joven",
      "en": "Young Malbec",
      "fr": "Malbec jeune",
      "it": "Malbec giovane"
    },
    "side": {
      "es": "Empanada de carne",
      "en": "Beef empanada",
      "fr": "Empanada bœuf",
      "it": "Empanada di carne"
    }
  },
  "Trucha a la Parrilla": {
    "wine": {
      "es": "Vino blanco seco",
      "en": "Crisp white wine",
      "fr": "Vin blanc sec",
      "it": "Vino bianco secco"
    },
    "side": {
      "es": "Ensalada fresca",
      "en": "Fresh salad",
      "fr": "Salade fraîche",
      "it": "Insalata fresca"
    }
  },
  "Pulpo a la Parrilla": {
    "wine": {
      "es": "Vino blanco / Chicha",
      "en": "White wine / Chicha",
      "fr": "Vin blanc / Chicha",
      "it": "Vino bianco / Chicha"
    },
    "side": {
      "es": "Papas rústicas",
      "en": "Rustic potatoes",
      "fr": "Pommes rustiques",
      "it": "Patate rustiche"
    }
  },
  "Anticucho de Corazón": {
    "wine": {
      "es": "Cerveza Quilmes",
      "en": "Quilmes Beer",
      "fr": "Bière Quilmes",
      "it": "Birra Quilmes"
    },
    "side": {
      "es": "Choclo y papas doradas",
      "en": "Corn & golden potatoes",
      "fr": "Maïs & pommes dorées",
      "it": "Mais e patate dorate"
    }
  },
  "Provoleta Argentina": {
    "wine": {
      "es": "Malbec joven",
      "en": "Young Malbec",
      "fr": "Malbec jeune",
      "it": "Malbec giovane"
    },
    "side": {
      "es": "Empanada de carne",
      "en": "Beef empanada",
      "fr": "Empanada bœuf",
      "it": "Empanada di carne"
    }
  },
  "Lasaña de Cordero": {
    "wine": {
      "es": "Malbec o Syrah",
      "en": "Malbec or Syrah",
      "fr": "Malbec ou Syrah",
      "it": "Malbec o Syrah"
    },
    "side": {
      "es": "Pan artesanal",
      "en": "Artisan bread",
      "fr": "Pain artisanal",
      "it": "Pane artigianale"
    }
  },
  "Raviolón": {
    "wine": {
      "es": "Malbec Reserva",
      "en": "Malbec Reserve",
      "fr": "Malbec Réserve",
      "it": "Malbec Riserva"
    },
    "side": {
      "es": "Parmesano extra",
      "en": "Extra parmesan",
      "fr": "Parmesan en plus",
      "it": "Parmigiano extra"
    }
  },
  "Cappelletti Negros": {
    "wine": {
      "es": "Vino blanco seco",
      "en": "Crisp white wine",
      "fr": "Vin blanc sec",
      "it": "Vino bianco secco"
    },
    "side": {
      "es": "Limón sutil",
      "en": "Fresh lime",
      "fr": "Citron vert",
      "it": "Lime fresco"
    }
  }
};

function getSectionPairing(secIdx) {
  if (secIdx === 0) return { wine:{es:'Vino de la casa',en:'House wine',fr:'Vin maison',it:'Vino della casa'}, side:{es:'Chimichurri artesanal',en:'House chimichurri',fr:'Chimichurri maison',it:'Chimichurri della casa'} };
  if (secIdx === 1 || secIdx === 12) return { wine:{es:'Malbec Reserva / Vino blanco',en:'Malbec Reserve / White wine',fr:'Malbec Réserve / Vin blanc',it:'Malbec Riserva / Bianco'}, side:{es:'Pan tostado artesanal',en:'Toasted artisan bread',fr:'Pain grillé artisanal',it:'Pane tostato artigianale'} };
  if (secIdx >= 2 && secIdx <= 5) return { wine:{es:'Malbec argentino',en:'Argentine Malbec',fr:'Malbec argentin',it:'Malbec argentino'}, side:{es:'Papas rústicas o ensalada',en:'Rustic potatoes or salad',fr:'Pommes rustiques ou salade',it:'Patate rustiche o insalata'} };
  if (secIdx === 6 || secIdx === 7) return { wine:{es:'Limonada de arándanos',en:'Blueberry lemonade',fr:'Limonade myrtille',it:'Limonata ai mirtilli'}, side:{es:'Ensalada fresca',en:'Fresh salad',fr:'Salade fraîche',it:'Insalata fresca'} };
  if (secIdx >= 8 && secIdx <= 11) return { wine:{es:'Cerveza Quilmes / Fernet',en:'Quilmes Beer / Fernet',fr:'Bière Quilmes / Fernet',it:'Birra Quilmes / Fernet'}, side:{es:'Papas fritas crocantes',en:'Crispy fries',fr:'Frites croustillantes',it:'Patatine croccanti'} };
  if (secIdx === 15) return { wine:{es:'Taza caliente al instante',en:'Freshly steeped hot cup',fr:'Infusion chaude minute',it:'Tazza calda al momento'}, side:{es:'Empanada de cebolla y queso',en:'Onion & cheese empanada',fr:'Empanada oignon & fromage',it:'Empanada cipolla e formaggio'} };
  return null;
}

const UPSELL_OPTIONS = [
  {
    "id": "upsell-papas",
    "name": {
      "es": "Papas rústicas",
      "en": "Rustic potatoes",
      "fr": "Pommes rustiques",
      "it": "Patate rustiche"
    },
    "icon": "🥔",
    "price": "12.00",
    "weight": "250 g"
  },
  {
    "id": "upsell-ensalada",
    "name": {
      "es": "Ensalada fresca",
      "en": "Fresh salad",
      "fr": "Salade fraîche",
      "it": "Insalata fresca"
    },
    "icon": "🥗",
    "price": "10.00",
    "weight": "220 g"
  },
  {
    "id": "upsell-provoleta",
    "name": {
      "es": "Provoleta",
      "en": "Grilled Provoleta",
      "fr": "Provoleta grillée",
      "it": "Provoleta alla griglia"
    },
    "icon": "🧀",
    "price": "28.00",
    "weight": "200 g"
  },
  {
    "id": "upsell-vino",
    "name": {
      "es": "Copa de vino Malbec",
      "en": "Glass of Malbec wine",
      "fr": "Verre de Malbec",
      "it": "Calice di vino Malbec"
    },
    "icon": "🍷",
    "price": "15.00",
    "weight": "180 ml"
  }
];

function getDishMetaDetails(secIdx, item, lang) {
  const txt = `${item.name.es} ${(item.desc && item.desc.es) || ''}`.toLowerCase();
  const allergens = [];
  if (/provoleta|queso|pizza|milanesa|burger|roulade|lasaña|cappelletti|raviol|sorrentin|agnolotti|crema|mantequilla|parmesan/.test(txt)) {
    allergens.push({ es:'Lácteos', en:'Dairy', fr:'Produits laitiers', it:'Latticini' }[lang]);
  }
  if (/empanada|milanesa|burger|lasaña|cappelletti|raviol|sorrentin|agnolotti|fettuccine|apanad|pan crocante/.test(txt)) {
    allergens.push({ es:'Gluten / Trigo', en:'Gluten / Wheat', fr:'Gluten / Blé', it:'Glutine / Grano' }[lang]);
  }
  if (/burger|milanesa|empanada|huevo|carbonara|pasta|raviol|fettuccine|cappelletti|agnolotti|sorrentin/.test(txt)) {
    allergens.push({ es:'Huevo', en:'Egg', fr:'Œuf', it:'Uovo' }[lang]);
  }
  if (/nueces|nuez/.test(txt)) {
    allergens.push({ es:'Frutos secos (nueces)', en:'Tree nuts (walnuts)', fr:'Fruits à coque (noix)', it:'Frutta a guscio (noci)' }[lang]);
  }
  if (secIdx === 7 || /trucha|langostin|pulpo|calamar|mar/.test(txt)) {
    allergens.push({ es:'Pescados / Mariscos', en:'Fish / Shellfish', fr:'Poissons / Crustacés', it:'Pesce / Crostacei' }[lang]);
  }
  if (allergens.length === 0) {
    allergens.push({ es:'Libre de gluten (consultar contaminación cruzada)', en:'Gluten-free (ask about cross-contact)', fr:'Sans gluten (traces possibles)', it:'Senza glutine (chiedere per contaminazione)' }[lang]);
  }

  const ingDefaults = [
    { es:'Hierbas criollas, especias y brasas de leña', en:'Creole herbs, spices & wood embers', fr:'Herbes créoles, épices & braises', it:'Erbe creole, spezie e brace di legna' },
    { es:'Creación exclusiva de La Provi y el Che con técnica artesanal y brasas', en:'Signature El Che & La Provi creation crafted over wood embers', fr:'Création exclusive de La Provi & El Che au feu de bois', it:'Creazione esclusiva de La Provi & El Che cotta alla brace' },
    { es:'Corte de res madurado, sal parrillera y chimichurri de la casa', en:'Aged beef cut, grill salt & house chimichurri', fr:'Coupe de bœuf affinée, gros sel & chimichurri maison', it:'Taglio di manzo frollato, sale da griglia e chimichurri' },
    { es:'Corte de cerdo seleccionado, sal marina, limón y especias', en:'Selected pork cut, sea salt, lemon & spices', fr:'Porc sélectionné, sel marin, citron & épices', it:'Taglio di maiale scelto, sale marino, limone e spezie' },
    { es:'Cordero tierno, romero fresco, ajo y sal de maras', en:'Tender lamb, fresh rosemary, garlic & Maras salt', fr:'Agneau tendre, romarin frais, ail & sel', it:'Agnello tenero, rosmarino fresco, aglio e sale marino' },
    { es:'Carne andina de alpaca, muña, huacatay y aceite de oliva', en:'Andean alpaca meat, native herbs & olive oil', fr:'Viande d’alpaga andine, herbes & huile d’olive', it:'Carne andina di alpaca, erbe andine e olio d’oliva' },
    { es:'Pollo marinado con cerveza negra, ají panca y especias', en:'Chicken marinated with dark beer, ají panca & spices', fr:'Poulet mariné à la bière brune, piment panca & épices', it:'Pollo marinato con birra scura, ají panca e spezie' },
    { es:'Pesca fresca, mantequilla de ajo, aceite de oliva y limón', en:'Fresh seafood, garlic butter, olive oil & lemon', fr:'Pêche fraîche, beurre à l’ail, huile d’olive & citron', it:'Pescato fresco, burro all’aglio, olio d’oliva e limone' },
    { es:'Vegetales a la brasa (cebolla, pimiento, zucchini, champiñón y tomate)', en:'Charcoal-grilled vegetables & tender marinated meat', fr:'Légumes grillés au feu de bois et viande marinée', it:'Verdure alla brace e carne marinata tenera' },
    { es:'Adobo anticuchero de ají panca, vinagre, ajo y comino', en:'Ají panca marinade, vinegar, garlic & cumin', fr:'Marinade ají panca, vinaigre, ail & cumin', it:'Marinatura di ají panca, aceto, aglio e cumino' },
    { es:'Carne apanada artesanal acompañada de papas fritas y ensalada', en:'Hand-breaded beef cutlet served with fries & salad', fr:'Viande panée artisanale avec frites et salade', it:'Carne impanata artigianale con patatine e insalata' },
    { es:'Blend 140g a la parrilla en pan artesanal de papa + papas fritas', en:'140g grilled beef blend in potato bun + crispy fries', fr:'Steak grillé 140g, pain pomme de terre + frites', it:'Blend 140g alla griglia in pane di patate + patatine' },
    { es:'Pasta fresca hecha en casa con ingredientes seleccionados y salsa a elección', en:'House-made fresh pasta with your choice of artisan sauce', fr:'Pâtes fraîches maison avec sauce artisanale au choix', it:'Pasta fresca fatta in casa con sugo artigianale a scelta' },
    { es:'Tragos clásicos, cervezas y vinos servidos bien fríos', en:'Classic cocktails, cold beers and wines served chilled', fr:'Cocktails classiques, bières et vins servis frais', it:'Cocktail tradizionali, birre e vini serviti freschi' },
    { es:'Bebidas refrescantes, jugos naturales de fruta fresca y gaseosas', en:'Refreshing sodas and 1-liter fresh natural fruit pitchers', fr:'Sodas frais et pichets de jus de fruits naturels 1L', it:'Bibite fresche e caraffe di succhi di frutta naturali da 1 litro' },
    { es:'Infusiones calientes naturales de hierbas y frutas seleccionadas', en:'Freshly steeped herbal and fruit hot infusions', fr:'Infusions chaudes naturelles aux herbes et fruits', it:'Infusi caldi naturali di erbe e frutta selezionate' }
  ];

  const ingTxt = (item.desc && item.desc[lang]) ? item.desc[lang] : (ingDefaults[secIdx] || ingDefaults[0])[lang];
  return {
    ingredients: ingTxt,
    allergens: allergens.join(' · ')
  };
}

const AVAILABLE_LANGS = [
  {
    "code": "es",
    "flag": "🇵🇪",
    "label": "Español"
  },
  {
    "code": "en",
    "flag": "🇺🇸",
    "label": "English"
  },
  {
    "code": "fr",
    "flag": "🇫🇷",
    "label": "Français"
  },
  {
    "code": "it",
    "flag": "🇮🇹",
    "label": "Italiano"
  }
];

const SECTION_ICONS = ['🥟','👑','🥩','🐷','🐑','🦙','🍗','🐟','🍢','🔥','🇦🇷','🍔','🍝','🍺','🥤','🫖'];
const GRILL_SECTIONS = new Set([2, 3, 4, 5, 9]);
const CUSTOMIZABLE_SECTIONS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);

const SIDE_OPTIONS = [
  {
    "id": "papas",
    "icon": "🍟",
    "name": {
      "es": "Papas fritas",
      "en": "French fries",
      "fr": "Frites",
      "it": "Patatine fritte"
    }
  },
  {
    "id": "ensalada",
    "icon": "🥗",
    "name": {
      "es": "Ensalada fresca",
      "en": "Fresh salad",
      "fr": "Salade fraîche",
      "it": "Insalata fresca"
    }
  },
  {
    "id": "arroz",
    "icon": "🍚",
    "name": {
      "es": "Arroz blanco",
      "en": "Steamed rice",
      "fr": "Riz blanc",
      "it": "Riso bianco"
    }
  },
  {
    "id": "choclo",
    "icon": "🌽",
    "name": {
      "es": "Choclo a la parrilla",
      "en": "Grilled corn",
      "fr": "Maïs grillé",
      "it": "Mais grigliato"
    }
  },
  {
    "id": "ninguno",
    "icon": "➖",
    "name": {
      "es": "Sin acompañamiento",
      "en": "No side",
      "fr": "Sans accompagnement",
      "it": "Senza contorno"
    }
  }
];

const EXTRA_OPTIONS = [
  {
    "id": "queso",
    "icon": "🧀",
    "price": 3,
    "name": {
      "es": "Queso fundido",
      "en": "Melted cheese",
      "fr": "Fromage fondu",
      "it": "Formaggio fuso"
    }
  },
  {
    "id": "huevo",
    "icon": "🍳",
    "price": 2,
    "name": {
      "es": "Huevo a la parrilla",
      "en": "Grilled egg",
      "fr": "Œuf au plat",
      "it": "Uovo alla griglia"
    }
  },
  {
    "id": "salsa",
    "icon": "🥣",
    "price": 1,
    "name": {
      "es": "Salsa especial",
      "en": "Special sauce",
      "fr": "Sauce spéciale",
      "it": "Salsa speciale"
    }
  },
  {
    "id": "tocino",
    "icon": "🥓",
    "price": 4,
    "name": {
      "es": "Tocino ahumado",
      "en": "Smoked bacon",
      "fr": "Bacon fumé",
      "it": "Bacon affumicato"
    }
  }
];

const DEFAULT_FEATURED_KEYS = ['1-0', '1-3', '2-1', '2-6'];

  global.AppData = {
    WHATSAPP_PHONE,
    COOKING_LEVELS,
    DEFAULT_COOK_ID,
    COOK_HINTS,
    MENU,
    UI,
    PASTA_SAUCES,
    SMART_BADGES,
    PAIRINGS,
    UPSELL_OPTIONS,
    SIDE_OPTIONS,
    EXTRA_OPTIONS,
    DEFAULT_FEATURED_KEYS,
    AVAILABLE_LANGS,
    SECTION_ICONS,
    GRILL_SECTIONS,
    CUSTOMIZABLE_SECTIONS,
    getSectionPairing,
    getDishMetaDetails
  };
})(window);
