export enum StatutDisponibilite {
  Libre = "libre",
  EnAttente = "en_attente",
  Reserve = "reserve",
  Bloque = "bloque",
}

/** Toujours rattachée à un couple médecin × établissement (medecin_etablissement_id), jamais au médecin seul (RG-02). */
export interface Disponibilite {
  id: string;
  medecin_etablissement_id: string;
  debut: string;
  fin: string;
  statut: StatutDisponibilite;
}
