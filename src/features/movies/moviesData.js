import avatar from "../../assets/images/avatar.jpg";
import bommarillu from "../../assets/images/bommarillu.jpg";
import chalMohanRanga from "../../assets/images/chal-mohan-ranga.jpg";
import darling from "../../assets/images/darling.jpg";
import kothaBangaruLokam from "../../assets/images/kotha-bangaru-lokam.jpg";
import vikramarkudu from "../../assets/images/vikramarkudu.jpeg";
import avatar2 from "../../assets/images/avatar2.jpg";
import endukantePremanta from "../../assets/images/endukante-premanta.jpg";
import hello from "../../assets/images/hello.jpg";
import indian2 from "../../assets/images/indian2.jpg";
import obsession from "../../assets/images/obsession.jpg";
import orange from "../../assets/images/orange.jpg";
import peddi from "../../assets/images/peddi.jpg";
import pokiri from "../../assets/images/pokiri.jpg";
import pushpa2 from "../../assets/images/pushpa2.jpg";
import rangasthalam from "../../assets/images/rangasthalam.jpg";
import rrr from "../../assets/images/rrr.jpg";
import uppena from "../../assets/images/uppena.jpg";

import uppenaTeaser from "../../assets/videos/uppena-teaser.mp4";
import uppenaTrailer from "../../assets/videos/uppena-trailer.mp4";

const movies = [

  {
    id: 1,
    title: "Uppena",
    year: 2021,
    rating: 8.3,
    image: uppena,
    trailer: uppenaTeaser,
    download: uppenaTrailer,
    genre: "Romance / Drama",
    cast: [
      "Panja Vaisshnav Tej",
      "Krithi Shetty",
      "Vijay Sethupathi"
    ],
    director: "Buchi Babu Sana",
    music: "Devi Sri Prasad",
    synopsis:
      "A heartfelt romantic drama where two young lovers fight against social barriers, family pride, and fate to protect their love."
  },
  {
    id: 2,
    title: "Vikramarkudu",
    year: 2006,
    rating: 9.0,
    image: vikramarkudu,
    trailer: "",
    download: "",
    genre: "Action / Drama",

    cast: [
      "Ravi Teja",
      "Anushka Shetty",
      "Prakash Raj",
      "Brahmanandam",
      "Ajay"
    ],

    director: "S. S. Rajamouli",

    music: "M. M. Keeravani",

    synopsis:
      "Athili Satti Babu, a small-time thief, unexpectedly meets a little girl who believes he is her father. He later discovers that he is the look-alike of the fearless police officer Vikram Rathod, who sacrificed everything to protect justice. Satti Babu takes up Vikram Rathod's mission to defeat a ruthless criminal and save innocent lives."
  },
  {
    id: 3,
    title: "Bommarillu",
    year: 2006,
    rating: 8.3,
    image: bommarillu,
    trailer: "",
    download: "",
    genre: "Romance / Family",
    cast: [
      "Siddharth",
      "Genelia D'Souza",
      "Prakash Raj"
    ],
    director: "Bhaskar",
    music: "Devi Sri Prasad",
    synopsis:
      "A young man struggles to make his own life choices under his overprotective father."
  },

  {
    id: 4,
    title: "Chal Mohan Ranga",
    year: 2018,
    rating: 7.0,
    image: chalMohanRanga,
    trailer: "",
    download: "",
    genre: "Romance",
    cast: [
      "Nithiin",
      "Megha Akash"
    ],
    director: "Krishna Chaitanya",
    music: "S. Thaman",
    synopsis:
      "A fun-filled romantic journey between two youngsters living abroad."
  },

  {
    id: 5,
    title: "Darling",
    year: 2010,
    rating: 8.1,
    image: darling,
    trailer: "",
    download: "",
    genre: "Romance / Comedy",
    cast: [
      "Prabhas",
      "Kajal Aggarwal"
    ],
    director: "A. Karunakaran",
    music: "G. V. Prakash Kumar",
    synopsis:
      "A young man pretends to love a girl to escape trouble but ends up finding true love."
  },

  {
    id: 6,
    title: "Kotha Bangaru Lokam",
    year: 2008,
    rating: 8.4,
    image: kothaBangaruLokam,
    trailer: "",
    download: "",
    genre: "Romance / Drama",

    cast: [
      "Varun Sandesh",
      "Shweta Basu Prasad",
      "Prakash Raj",
      "Jayasudha",
      "Rao Ramesh"
    ],

    director: "Srikanth Addala",

    music: "Mickey J. Meyer",

    synopsis:
      "Balu and Swapna are two intermediate students whose innocent friendship blossoms into love. Faced with misunderstandings, family expectations, and the challenges of growing up, they strive to prove that true love is built on trust, respect, and responsibility."
  },

  {
    id: 7,
    title: "Endukante... Premanta!",
    year: 2012,
    rating: 7.6,
    image: endukantePremanta,
    trailer: "",
    download: "",
    genre: "Romance / Fantasy",
    cast: [
      "Ram Pothineni",
      "Tamannaah"
    ],
    director: "A. Karunakaran",
    music: "G. V. Prakash Kumar",
    synopsis:
      "A romantic fantasy where love connects two people beyond supernatural boundaries."
  },
  {
    id: 8,
    title: "Hello!",
    year: 2017,
    rating: 8.0,
    image: hello,
    trailer: "",
    download: "",
    genre: "Romance / Action",
    cast: [
      "Akhil Akkineni",
      "Kalyani Priyadarshan",
      "Jagapathi Babu"
    ],
    director: "Vikram K. Kumar",
    music: "Anup Rubens",
    synopsis:
      "An emotional love story of a young man searching for his childhood sweetheart while overcoming life's challenges."
  },
  {
    id: 9,
    title: "Avatar: The Way of Water",
    year: 2022,
    rating: 8.7,
    image: avatar2,
    trailer: "",
    download: "",
    genre: "Sci-Fi / Adventure",
    cast: [
      "Sam Worthington",
      "Zoe Saldaña",
      "Kate Winslet"
    ],
    director: "James Cameron",
    music: "Simon Franglen",
    synopsis:
      "Jake Sully and his family face a new threat while discovering the oceans of Pandora."
  },

  {
    id: 10,
    title: "Indian 2",
    year: 2024,
    rating: 7.3,
    image: indian2,
    trailer: "",
    download: "",
    genre: "Action / Drama",
    cast: [
      "Kamal Haasan",
      "Siddharth",
      "Rakul Preet Singh"
    ],
    director: "S. Shankar",
    music: "Anirudh Ravichander",
    synopsis:
      "The legendary freedom fighter Senapathy returns to eliminate corruption using his unique methods."
  },
  {
    id: 11,
    title: "Avatar",
    year: 2009,
    rating: 9.0,
    image: avatar,
    trailer: "",
    download: "",
    genre: "Sci-Fi / Adventure",
    cast: [
      "Sam Worthington",
      "Zoe Saldaña",
      "Sigourney Weaver"
    ],
    director: "James Cameron",
    music: "James Horner",
    synopsis:
      "A paraplegic Marine enters the world of Pandora and becomes part of the Na'vi tribe while protecting their homeland."
  },
  {
    id: 12,
    title: "Obsession",
    year: 2023,
    rating: 7.1,
    image: obsession,
    trailer: "",
    download: "",
    genre: "Crime Thriller",
    cast: [
      "Richard Armitage",
      "Charlie Murphy"
    ],
    director: "Lisa Barros D'Sa",
    music: "David Holmes",
    synopsis:
      "A psychological thriller revolving around an intense and dangerous relationship."
  },

  {
    id: 13,
    title: "Orange",
    year: 2010,
    rating: 8.2,
    image: orange,
    trailer: "",
    download: "",
    genre: "Romance",
    cast: [
      "Ram Charan",
      "Genelia D'Souza",
      "Shazahn Padamsee"
    ],
    director: "Bhaskar",
    music: "Harris Jayaraj",
    synopsis:
      "A young man who doesn't believe in lifelong love meets a woman who believes in eternal romance."
  },

  {
    id: 14,
    title: "Peddi",
    year: 2026,
    rating: 8.6,
    image: peddi,
    trailer: "",
    download: "",
    genre: "Sports / Drama",
    cast: [
      "Ram Charan",
      "Janhvi Kapoor",
      "Shiva Rajkumar"
    ],
    director: "Buchi Babu Sana",
    music: "A. R. Rahman",
    synopsis:
      "A rural sports drama featuring determination, emotion, and the journey of a talented athlete."
  },

  {
    id: 15,
    title: "Pokiri",
    year: 2006,
    rating: 9.1,
    image: pokiri,
    trailer: "",
    download: "",
    genre: "Action / Crime",
    cast: [
      "Mahesh Babu",
      "Ileana D'Cruz",
      "Prakash Raj"
    ],
    director: "Puri Jagannadh",
    music: "Mani Sharma",
    synopsis:
      "An undercover police officer infiltrates the criminal underworld to eliminate a powerful mafia syndicate."
  },

  {
    id: 16,
    title: "Pushpa 2: The Rule",
    year: 2024,
    rating: 8.8,
    image: pushpa2,
    trailer: "",
    download: "",
    genre: "Action / Drama",
    cast: [
      "Allu Arjun",
      "Rashmika Mandanna",
      "Fahadh Faasil"
    ],
    director: "Sukumar",
    music: "Devi Sri Prasad",
    synopsis:
      "Pushpa Raj rises to become a powerful smuggler while facing dangerous enemies and political challenges."
  },

  {
    id: 17,
    title: "Rangasthalam",
    year: 2018,
    rating: 8.9,
    image: rangasthalam,
    trailer: "",
    download: "",
    genre: "Action / Drama",
    cast: [
      "Ram Charan",
      "Samantha Ruth Prabhu",
      "Aadhi Pinisetty"
    ],
    director: "Sukumar",
    music: "Devi Sri Prasad",
    synopsis:
      "A hearing-impaired villager takes on a corrupt village president in a gripping rural political drama."
  },

  {
    id: 18,
    title: "RRR",
    year: 2022,
    rating: 9.3,
    image: rrr,
    trailer: "",
    download: "",
    genre: "Action / Historical",
    cast: [
      "N. T. Rama Rao Jr.",
      "Ram Charan",
      "Alia Bhatt",
      "Ajay Devgn"
    ],
    director: "S. S. Rajamouli",
    music: "M. M. Keeravani",
    synopsis:
      "A fictional tale of two legendary freedom fighters united against the British Empire in pre-independent India."
  },

];

export default movies;