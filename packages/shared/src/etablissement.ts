export enum StatutEtablissement {
  EnAttente = "en_attente",
  Valide = "valide",
  Rejete = "rejete",
}

export interface Etablissement {
  id: string;
  raison_sociale: string;
  adresse: string;
  ville: string;
  latitude?: number;
  longitude?: number;
  statut: StatutEtablissement;
  motif_rejet?: string;
}

export interface Specialite {
  id: string;
  libelle: string;
  libelle_mg: string;
}

export enum StatutRattachement {
  Actif = "actif",
  Inactif = "inactif",
}

/** Porte les disponibilités (agenda.ts) : un médecin n'a pas d'agenda unique, il en a un par établissement (RG-01, RG-02). */
export interface MedecinEtablissement {
  id: string;
  medecin_id: string;
  etablissement_id: string;
  statut: StatutRattachement;
}
