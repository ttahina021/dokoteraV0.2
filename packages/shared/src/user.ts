import { Langue, Role } from "./roles";

export enum StatutCompte {
  Actif = "actif",
  Suspendu = "suspendu",
}

export interface Utilisateur {
  id: string;
  email: string;
  telephone: string;
  role: Role;
  statut: StatutCompte;
  langue_preferee: Langue;
  created_at: string;
}

export interface Patient {
  utilisateur_id: string;
  nom: string;
  prenom: string;
  date_naissance: string;
}

export interface Medecin {
  utilisateur_id: string;
  nom: string;
  prenom: string;
  n_ordre: string;
  bio?: string;
}

export interface Assistant {
  utilisateur_id: string;
  nom: string;
  prenom: string;
}

export interface AdminEtablissement {
  utilisateur_id: string;
  etablissement_id: string;
}

export interface AdminSite {
  utilisateur_id: string;
}

export enum DroitDelegation {
  Validation = "validation",
  GestionDisponibilites = "gestion_disponibilites",
  LesDeux = "les_deux",
}

/** Un assistant n'agit que sur les couples médecin × établissement qui lui sont explicitement délégués (RG-13). */
export interface AssistantDelegation {
  id: string;
  assistant_id: string;
  medecin_etablissement_id: string;
  droits: DroitDelegation;
}
