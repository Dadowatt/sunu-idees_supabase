const supabaseUrl = "https://dwzsbzfwguqmdqexvnas.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3enNiemZ3Z3VxbWRxZXh2bmFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0OTYyNDQsImV4cCI6MjA5NjA3MjI0NH0.5Tr7OirbmYzZMPAjWok7ygJxSIntqnRGbBe8YSxVASA";

const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

/*************************************************
 * 1. CONFIG + DOM
 *************************************************/

const formIdees = document.getElementById("form-idee");
const murDesIdees = document.getElementById("mur-idees");

const titreInput = document.getElementById("titre");
const categorieInput = document.getElementById("categorie");
const descriptionInput = document.getElementById("description");
const btnSubmit = document.getElementById("btn");
const filtreCategorie = document.getElementById("filtre-categorie");

/*************************************************
 * 2. ETAT GLOBAL
 *************************************************/

let listeDesIdees = [];
let modeEdition = false;
let idEnCoursEdition = null;
let categorieActive = "toutes";

/*************************************************
 * HELPERS
 *************************************************/

function couleurCategorie(categorie) {
  const couleurs = {
    pedagogie: "bg-blue-100 text-blue-700",
    campus: "bg-green-100 text-green-700",
    technique: "bg-purple-100 text-purple-700",
    evenement: "bg-pink-100 text-pink-700",
  };
  return couleurs[categorie] || "bg-slate-100 text-slate-700";
}

function nomCategorie(categorie) {
  const noms = {
    pedagogie: "Pédagogie",
    campus: "Vie de campus",
    technique: "Amélioration technique",
    evenement: "Événement",
  };
  return noms[categorie] || categorie;
}

function formaterDate(date) {
  const now = new Date();
  const d = new Date(date);
  const diff = now - d;

  const sec = Math.floor(diff / 1000);
  const min = Math.floor(sec / 60);
  const h = Math.floor(min / 60);
  const j = Math.floor(h / 24);

  if (sec < 60) return "À l'instant";
  if (min < 60) return `${min} min`;
  if (h < 24) return `${h} h`;
  if (j < 7) return `${j} j`;

  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

function sanitizer(t) {
  return t
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/*************************************************
 * SUPABASE
 *************************************************/

async function chargerIdeesSupabase() {
  const { data, error } = await supabaseClient
    .from("idees")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

async function ajouterIdeeSupabase(idee) {
  const { data, error } = await supabaseClient
    .from("idees")
    .insert([idee])
    .select();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}

async function supprimerIdee(id) {
  await supabaseClient.from("idees").delete().eq("id", id);
  listeDesIdees = await chargerIdeesSupabase();
  afficherLeMur();
}

/*************************************************
 * UI
 *************************************************/

function afficherLeMur() {
  murDesIdees.innerHTML = "";

  const ideesFiltrees =
    categorieActive === "toutes"
      ? listeDesIdees
      : listeDesIdees.filter((i) => i.categorie === categorieActive);

  ideesFiltrees.forEach((idee) => {
    murDesIdees.insertAdjacentHTML("beforeend", creerCarteHTML(idee));
  });
}

function creerCarteHTML(idee) {
  return `
  <div class="p-5 border rounded-xl" data-id="${idee.id}">
    <span class="${couleurCategorie(idee.categorie)} px-2 py-1 rounded">
      ${nomCategorie(idee.categorie)}
    </span>

    <h3>${sanitizer(idee.titre)}</h3>
    <p>${sanitizer(idee.description)}</p>

    <small>${formaterDate(idee.date)}</small>
  </div>
  `;
}

/*************************************************
 * IA VIA VERCEL API
 *************************************************/

async function detecterCategorieIA(titre, description) {
  const prompt = `
  Tu es un système de classification.

  Tu dois choisir UNE seule catégorie parmi :

  pedagogie
  campus
  technique
  evenement

  Règles :
  - cours, enseignants, examens => pedagogie
  - vie étudiante, bibliothèque => campus
  - application, site web => technique
  - conférence, atelier => evenement

  Réponds uniquement par un mot.

  Titre: ${titre}
  Description: ${description}
  `;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const data = await response.json();

    let categorie = data?.choices?.[0]?.message?.content;

    if (!categorie) {
      console.error("Réponse IA vide");
      return "technique";
    }

    console.log("IA BRUTE =", categorie);

    categorie = categorie
      .trim()
      .toLowerCase()
      .replace(/\n/g, "")
      .replace(/[^a-z]/g, "");

    console.log("IA RESPONSE CLEAN =", categorie);

    const categoriesValides = [
      "pedagogie",
      "campus",
      "technique",
      "evenement"
    ];

    return categoriesValides.includes(categorie)
      ? categorie
      : "technique";

  } catch (error) {
    console.error("Erreur IA :", error);
    return "technique";
  }
};


async function init() {
  listeDesIdees = await chargerIdeesSupabase();
  listeDesIdees.sort((a, b) => new Date(b.date) - new Date(a.date));
  afficherLeMur();
}

init();