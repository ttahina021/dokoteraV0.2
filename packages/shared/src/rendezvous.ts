export enum StatutRendezVous {
  EnAttente = "en_attente",
  Confirme = "confirme",
  Refuse = "refuse",
  Annule = "annule",
  Honore = "honore",
  Absent = "absent",
}

/**
 * Une réservation n'est jamais confirmée automatiquement : elle reste en_attente
 * jusqu'à validation par le médecin ou son assistant délégué (RG-05), ou expire
 * après le délai configuré si personne ne statue (RG-14).
 */
export interface RendezVous {
  id: string;
  disponibilite_id: string;
  patient_id: string;
  statut: StatutRendezVous;
  valide_par_utilisateur_id?: string;
  motif_refus?: string;
  expire_a: string;
  created_at: string;
}
